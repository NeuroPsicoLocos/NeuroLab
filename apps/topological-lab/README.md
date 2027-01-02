# Topological Lab / Laboratorio de topología lacaniana

Autor: Héctor Romo-Parra / NeuroPsicoLocos. Historical identity NL-005 (provisional).
Teaching beta in NEUROLAB-MASTER-001; upstream remains intact.

## Provenance / Procedencia

- Upstream: https://github.com/Hromo-parra/nudo-borromeo
- Recovered revision: `1a2c887c6798f5d84725513c570e7b86d87ff625` (v2.6); byte-verified upstream Git blob of index.html: `a8a95ce6a36e268eea8fbc22a76759c506f67214`.
- All original simulations retained: RSI rings, cut/restore, fourth Sinthome, desire and trail/chart, big Other, Geist, 7-step student tour and conceptual guide. Previous v2.2 and placeholder modules stay in upstream: the independently named Möbius, torus, Klein bottle, etc. are **planned**, not independent implementations; Möbius and torus are guide topics.
- Native integration changes navigation, presentation-only ES/EN localization (changing language resets the exercise), accessible cut buttons calling existing cutRing, and WebGL error handling. Original geometry, trajectories, particle animation and reset behavior are retained. Selected legacy phrases are clarified as metaphors in the translation; no biological interpretation is inferred.
- Three.js 0.128.0, OrbitControls and CSS2DRenderer were the original pinned dependencies; locally vendored byte copies from unpkg with their MIT LICENSE, not an engine upgrade or replacement. Other NeuroLab applications use independent versions and are not modified. SHA-256: three.module.js af527c374b56b8688737a42d7fcea7cb8aaeb57a4e3c6da98b4dffd55bcc3514; OrbitControls.js 41e4a12f6dbdd54b1693322343899f5007bbc7b50768dc0da8800237ea112317; CSS2DRenderer.js 465ae66889f6365ef51a31de6b2712d876882c30e8d891b00a9f11ea2652b700.
- Original repo contains no explicit LICENSE file. Author Héctor Romo-Parra authorized publication in NeuroLab as a teaching beta on 2027-01-01. The original educational material retains its original rights; no new reuse or redistribution license is granted by this integration or by the root MIT license. MIT license applies to vendored Three.js. Broader licensing terms remain to be confirmed. No external data collection.

## Scientific scope / Alcance

This is a visual teaching model of psychoanalytic concepts, not a mathematical certification that the rendered curves have a particular link invariant. Cut and Sinthome effects are illustrative programmed transformations; the desire chart is a synthetic sinusoidal depiction without measured units. Hegel's Geist is a comparative metaphor, not equivalent to Lacan's big Other. No diagnostic, psychometric or neurophysiological validity. The guide's questions are educational paraphrases, not verified quotations. Independent domain review and physical WebGL/browser QA remain necessary. Do not present software tests as topological or clinical validation.

References (publisher records, not full-text verification): Lacan, Seminar XI, *The Four Fundamental Concepts of Psychoanalysis*, https://wwnorton.co.uk/books/9780393317756-the-seminar-of-jacques-lacan-60e41b1b-7115-41dd-97ab-23bfd29d53b2 ; Seminar XXIII, *The Sinthome* (1975–1976; English edition 2016), https://www.wiley.com/en-us/the-sinthome-the-seminar-of-jacques-lacan-book-xxiii-p-9781509510009 . No DOI claimed.

Run via NeuroLab's HTTP server. WebGL required; no device/browser pass is claimed before actual rendering is observed. Teaching beta; physical browser and WebGL validation pending.

## Freud · Las dos tópicas / Freud's two models — local teaching beta v0.1.0

**Scope and provenance / Alcance y procedencia.** Extension authorized in NEUROLAB-MASTER-001 (RM-000037), within Topological Lab (historical NL-005, provisional). Scientific author: Héctor Romo-Parra, NeuroPsicoLocos. Date: 2027-01-02. Native page `freud.html`, `freud.css` and `freud-topoi.mjs`; no separate application/repository/mission. The existing Borromean Knot 2.6 remains the entry point, with bilingual navigation to Freud and back. Source recovered at NeuroPsicoLocos/NeuroLab commit `6300b02e21318dd662f1f79aaf83dc5112d81be0` (current remote original index and app README blob matched at recovery). Original `index.html` Git blob `575b66c7144ea17a41c551309e4384c354351d0a` is reconstructed byte for byte in the test by reversing only the new bilingual anchor, nav flex-wrap and link localization. Three.js, OrbitControls, CSS2DRenderer, upstream control/geometry/animation code and shared psychoanalysis language bridge are unchanged. The missing native source and pinned vendored files were recovered into their exact canonical paths from the published revision, not by resetting the dirty Mac worktree or merging unrelated updates. Original local Consciousness Lab/Free Will and unrelated edits remain intact. No commit, push, external deployment or public publication.

### Scientific and educational basis / Fundamentos científicos y docentes

The Freudian *Topik* is a metapsychological theory of psychical systems and agencies, **not a mathematical topology or anatomical brain atlas**. Mathematical topology investigates properties preserved under continuous transformations; Lacanian topology is a distinct theoretical use of mathematical objects. There is no one-to-one identification of Freud's systems/instances with Lacan's RSI, no claimed link invariant or measured geometry in the Freudian diagrams, and no inference of clinical validity or neurophysiological correspondence.

- **First model / Primera tópica (1900–1915):** conscious Cs, preconscious Pcs, systematic unconscious Ucs. A qualitatively latent, accessible representation need not be repressed; the descriptive quality of being nonconscious is distinct from the systematic Ucs formulation. Repression restricts access without erasing the representation in Freud's theory. The conceptual boundary is not a brain gate. Three fictional scenarios show ordinary recall, conflict/repression with a restricted representation and **distinct indirect derivative** rather than direct transfer, and dream work (day residues, unconscious contributions, condensation/displacement and manifest report, without fixed meaning or universal single cause). The bands and paths are original explanatory conventions, not a reproduction of a Freud diagram or iceberg metaphor.
- **Second model / Segunda tópica (1923):** id/ello, ego/yo, superego/superyó, interacting with demands and external reality. The id is unconscious but does not exhaust the unconscious; ego and superego also have unconscious aspects. The ego is not identical to consciousness or a fully rational executor, nor the superego to conscious morality. Fictional scenarios illustrate possible everyday conflict and mediation, nonconscious defense and ideal/self-criticism; the order is pedagogical, neither a causal model nor a necessary temporal sequence. No automatic behavior interpretation or diagnosis.
- **Comparison / Comparación:** optional overlay of conceptual access bands and agency contours, switching either layer or both, opacity purely visual, four explicit comparisons. Id displayed within the unconscious band in the overlay to avoid implying conscious id; outlines/areas do not assign calibrated proportions or locations. Ego and superego extend across access categories. Separate questions about access and organization/conflict, not replacement by equivalences. Reset restores the schematic; no numerical activation, score or psychometric estimation.

**Primary references / Referencias primarias** (historical primary text and bibliography verified 2027-01-02; modern translations not reproduced; original bilingual paraphrases, no asserted DOI):
1. Freud, S. (1900). *Die Traumdeutung / La interpretación de los sueños / The Interpretation of Dreams*, chapter VII, discussion of systems, censorship and regression. [Freud Edition, historical edition](https://www.freudedition.net/en/werke/vii-zur-psychologie-der-traumvorgange/druckschrift-5).
2. Freud, S. (1915). *Das Unbewusste / Lo inconsciente / The Unconscious*, especially I–II and V–VII (1915 work, historical 1924 edition, pp.480–519). [Freud Edition primary text](https://www.freudedition.net/werke/das-unbewusste/druckschrift-0). Distinction of descriptive and systematic meanings, repression not identical to unconscious.
3. Freud, S. (1923). *Das Ich und das Es / El yo y el ello / The Ego and the Id*, especially I–III and V. [Freud Edition original printed edition](https://www.freudedition.net/en/werke/das-ich-und-das-es/druckschrift). Conscious/nonconscious status does not map one-to-one onto agencies.

Historical conceptual dialogue only: Klein (object relations and positions), Bion (container–contained and alpha function), Winnicott (facilitating environment, holding and transitional experience); none is equated with Freud's agencies or presented as empirical validation. Related already-published official NeuroLab URLs verified HTTP 200 on 2027-01-02 and linked with ES/EN parameter; their code and engines are not modified: `/apps/mundo-interno/`, `/apps/bion/`, `/apps/winnicott/`. No clinical data, personal data collection, dependency installation or numeric model. The extension uses original inline vector drawings and shared `SimuLabI18n`; scenarios and interaction state are shared ES/EN, translations are qualitative, language switch retains current scenario and step. Keyboard tab arrows/Home/End, native buttons, visible focus, progress, reduced motion, stop on hidden tab, and touch-sized controls; not a full accessibility audit.

### Preview / Vista local

On the existing Mac worktree, reuse the temporary loopback-only preview server previously introduced in the same NeuroLab project. It closes after 30 minutes or Ctrl-C:

```sh
cd "$HOME/Documents/Laboratorio Freudiano/neurolab"
/opt/miniconda3/bin/python scripts/preview-free-will.py --port 8769 --minutes 30
```

- ES: `http://127.0.0.1:8769/apps/topological-lab/freud.html?lang=es`
- EN: `http://127.0.0.1:8769/apps/topological-lab/freud.html?lang=en`
- Comparative view / Superposición: append `&view=compare`
- Lacanian original entry: `http://127.0.0.1:8769/apps/topological-lab/?lang=es`

The local root catalog remains a stale worktree relative to the public site; this extension is reached through the recovered native app's own navigation. No catalog duplication or reset was performed. On the current remote integrated catalog, Topological Lab already appears under the psychoanalysis pathway; do not create a second card.

### Tests and remaining gates / Pruebas y gates

`node --test tests/freud-topoi.test.mjs`: 6/6 focused tests (bilingual references and scenario data, bounded transitions/restart, repression/derivative and unconscious ego, byte-reconstruction of existing Lacan code, pinned vendor/shared bridge hashes, accessible controls and semantic constraints). `node --test tests/*.test.mjs`: 141/141 local regression (135 existing + 6 new). The newer remote whole-psychoanalysis integration suite was not substituted for an incompatible stale local catalog; the original Lacan source reconstruction and actual browser controls were tested independently. No other apps were recovered to force unrelated tests.

Actual Mac Chrome isolated headless, using software SwiftShader WebGL: ES first topographical module (ordinary recall, repression/restricted access, indirect derivative and dream work, step boundaries, autoplay/pause/reset), second model (keyboard tab navigation, nonconscious ego defense and superego self-criticism), comparison (layer toggles, opacity, reset, non-equivalence descriptions, EN parity and primary references); emulated widths 390 and 768 px, all three modules without document overflow, desktop visual inspection. Original Lacanian WebGL canvas loaded and cut/reset, Sinthome, desire, Other, Geist, guide and student tour controls executed; reciprocal navigation retained language; zero runtime exceptions. Software WebGL on a Mac is a functional check, **not** physical Safari/WebGL validation or mathematical proof. Physical Safari, iPad and iPhone and independent psychoanalytic expert review remain pending. No public URL declared for this new beta; all public related modules remain unchanged.

**Decision:** GO technical local and P2 (code recovered / functional behavior observed in Chrome); GO conditioned teaching, historical-theoretical coherence supported by sources but independent expert review outstanding. NO-GO for clinical/diagnostic, psychometric or neurobiological validation, mathematical equivalence or publication before explicit researcher authorization. No change to the global NeuroLab acceptance or other scientific gates.
