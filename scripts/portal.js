const portalI18n = window.SimuLabI18n.createI18n();
portalI18n.apply();
portalI18n.bindLanguageControls();

// Preserve the explicit language when opening a bilingual module.
const bilingualRoutes = new Set(["apps/electrophysiology-lab/","apps/psp-lab/","apps/neurocountdown-2027/","apps/copo-gemelo/","apps/laboratorio-atencion/","apps/nt-simulator/laboratorio-potenciales/","apps/ganglios-basales/","apps/talamo/","apps/hipotalamo/","apps/mundo-interno/","apps/topological-lab/","apps/vygotsky-lacan/","apps/bion/","apps/winnicott/"]);
function updateBilingualLinks() {
  document.querySelectorAll("a[href]").forEach((link) => {
    const href = link.getAttribute("href");
    const route = href.split(/[?#]/)[0];
    if (!bilingualRoutes.has(route)) return;
    const url = new URL(href, location.href);
    url.searchParams.set("lang", portalI18n.language);
    link.setAttribute("href", route + url.search + url.hash);
  });
}
updateBilingualLinks();
window.addEventListener("simulab:languagechange", updateBilingualLinks);
