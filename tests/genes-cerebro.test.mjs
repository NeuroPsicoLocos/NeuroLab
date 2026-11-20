import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";

function simulator() {
  const html = readFileSync(new URL("../apps/genes-cerebro/index.html", import.meta.url), "utf8");
  const source = html.match(/<script>([\s\S]*?)<\/script>/)[1]
    .replace("newQ();\n})();", "newQ();\nglobalThis.sim = { translate, classify, load, buildEvents, render, answer, newQ, setIndex: n => { idx = n; }, events: () => events };\n})();");
  const elements = new Map();
  function element(id) {
    if (!elements.has(id)) elements.set(id, {
      value: id === "seq" ? "ATGTATGGTGGCTTTATGTAA" : id === "speed" ? "3" : "",
      style: {}, dataset: {}, textContent: "", innerHTML: "", clientWidth: 300,
      classList: { toggle() {}, remove() {} },
      setAttribute() {}, addEventListener() {}, querySelectorAll() { return []; }, scrollTo() {},
    });
    return elements.get(id);
  }
  const context = {
    document: { getElementById: element, querySelectorAll: () => [] },
    window: { scrollTo() {} }, setInterval, clearInterval,
  };
  vm.runInNewContext(source, context);
  return { sim: context.sim, element };
}

test("translation starts at the first AUG and stops at an in-frame stop", () => {
  const { sim } = simulator();
  const translated = sim.translate("CCATGTTTGGCAAATGATAA");
  assert.equal(translated.s, 2);
  assert.equal(Array.from(translated.aa).join(""), "MFGK");
  assert.equal(translated.stop, true);
  assert.equal(sim.translate("CCCTAA").s, -1);
  assert.equal(sim.translate("ATGTT").stop, false);
});

test("invalid or oversized DNA is rejected without replacing the loaded sequence", () => {
  const { sim, element } = simulator();
  assert.equal(sim.load("ATG N TAA"), false);
  assert.match(element("seqmsg").textContent, /No se cargó/);
  assert.equal(sim.load("ATG" + "C".repeat(208)), false);
  assert.equal(sim.load(" atg taa "), true);
  assert.equal(element("seq").value, "ATGTAA");
});

test("mutation comparison handles lost stops, upstream changes and frameshifts", () => {
  const { sim } = simulator();
  const compare = (a, b) => sim.classify(sim.translate(a), sim.translate(b), a, b);
  assert.match(compare("ATGAAATAA", "ATGAAACAA"), /Terminación modificada/);
  assert.match(compare("CCATGAAATAA", "ACATGAAATAA"), /sin cambios/);
  assert.match(compare("ATGAAATAA", "ATGAATAA"), /corrimiento/i);
  assert.match(compare("ATGAAATAA", "ATGTAATAA"), /Alto prematuro/);
  assert.match(compare("ATGAAATAA", "ACGAAATAA"), /perdió el codón de inicio/);
});

test("stop codons do not draw a tRNA anticodon", () => {
  const { sim, element } = simulator();
  sim.load("ATGTAA");
  const stopIndex = sim.events().findIndex(event => event.t === "tl" && event.aa === "*");
  sim.setIndex(stopIndex);
  sim.render();
  assert.doesNotMatch(element("track").innerHTML, /top:156px/);
  assert.match(element("explain").innerHTML, /Ningún ARNt/);
});

test("practice counts a solved question only once and revealing it resets the streak", () => {
  const { sim, element } = simulator();
  const a = sim.answer();
  element("qrna").value = a.rna;
  element("qprot").value = Array.from(a.prot).join("-");
  element("qcheck").onclick();
  assert.match(element("qscore").textContent, /Racha: 1/);
  element("qcheck").onclick();
  assert.match(element("qscore").textContent, /Racha: 1/);
  element("qshow").onclick();
  assert.equal(element("qscore").textContent, "");
  element("qcheck").onclick();
  assert.equal(element("qscore").textContent, "");
});

test("portal links to the Spanish simulator", () => {
  const portal = readFileSync(new URL("../index.html", import.meta.url), "utf8");
  assert.match(portal, /href="apps\/genes-cerebro\/"/);
});
