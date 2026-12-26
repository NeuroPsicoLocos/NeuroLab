"""Server-side draws: one committed observation per UTC hour, no backfill."""
import json, secrets, sys
from itertools import combinations
from functools import lru_cache
from datetime import datetime, timezone
from pathlib import Path

BITS = 16
SCHEMA = "snowflake-v2"
def empty():
    return {"schema": SCHEMA, "bits": BITS, "draws": []}

@lru_cache(maxsize=None)
def masks(distance):
    return tuple(sum(1 << bit for bit in group) for group in combinations(range(BITS), distance))

def index_of(draws):
    first = {}
    for d in draws:
        first.setdefault(d["value"], d["n"])
    return first

def closest(draws, value, first=None):
    if first is None:
        first = index_of(draws)
    if not first:
        return None, None
    if value in first:
        return first[value], 0
    if len(first) < 128:
        sig = min(first, key=lambda v: (bin(v ^ value).count("1"), first[v]))
        return first[sig], bin(sig ^ value).count("1")
    for distance in range(1, BITS+1):
        indices = [first[value ^ mask] for mask in masks(distance) if value ^ mask in first]
        if indices:
            return min(indices), distance
    raise AssertionError("no nearest signature")

def advance(state, now, randbits=secrets.randbits):
    assert state["schema"] == SCHEMA and state["bits"] == BITS
    draws = state["draws"]
    stamp = now.astimezone(timezone.utc)
    slot = stamp.strftime("%Y-%m-%dT%H:00:00Z")
    if draws and slot <= draws[-1]["slot"]:
        return False
    value = randbits(BITS)
    if not 0 <= value < 1 << BITS:
        raise ValueError("signature out of range")
    nearest, distance = closest(draws, value)
    draws.append({"n": len(draws)+1, "slot": slot, "at": stamp.isoformat().replace("+00:00","Z"),
                  "value": value, "nearest": nearest, "distance": distance})
    return True

def validate(state):
    assert state["schema"] == SCHEMA and state["bits"] == BITS
    prior=[]
    first={}
    for k,d in enumerate(state["draws"]):
        assert d["n"] == k+1 and type(d["value"]) is int and 0 <= d["value"] < (1<<BITS)
        assert not prior or d["slot"] > prior[-1]["slot"]
        assert datetime.fromisoformat(d["at"].replace("Z","+00:00")).strftime("%Y-%m-%dT%H:00:00Z") == d["slot"]
        assert (d["nearest"],d["distance"]) == closest(prior,d["value"],first)
        prior.append(d)
        first.setdefault(d["value"],d["n"])

if __name__ == "__main__":
    path = Path(sys.argv[1])
    state = json.loads(path.read_text())
    validate(state)
    changed = advance(state, datetime.now(timezone.utc))
    validate(state)
    if changed:
        temp=path.with_suffix(".tmp")
        temp.write_text(json.dumps(state, indent=2)+"\n")
        temp.replace(path)
    print("DRAW" if changed else "NOOP")
