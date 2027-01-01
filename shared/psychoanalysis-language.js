(function () {
  'use strict';
  const i18n = window.SimuLabI18n.createI18n();
  const lang = i18n.language;
  document.documentElement.lang = lang;
  window.psyLang = lang;
  window.psyText = (es, en) => lang === 'en' ? en : es;
  window.psyStatic = (selector, english) => {
    const elements = [...document.querySelectorAll(selector)];
    if (elements.length !== english.length) throw new Error('Psychoanalysis translation mismatch: ' + elements.length + ' / ' + english.length);
    if (lang === 'en') elements.forEach((el, i) => { el.innerHTML = english[i]; });
  };
  const home = document.getElementById('psyHome');
  home.href = '../../?lang=' + lang + '#thought-title';
  home.textContent = window.psyText('← NeuroLab', '← NeuroLab');
  document.getElementById('psyLanguage').setAttribute('aria-label', window.psyText('Idioma; cambiar reinicia el ejercicio', 'Language; changing resets the activity'));
  for (const el of document.querySelectorAll('[data-psy-lang]')) {
    el.setAttribute('aria-pressed', String(el.dataset.psyLang === lang));
    el.addEventListener('click', () => {
      if (el.dataset.psyLang === lang) return;
      const url = new URL(location.href);
      url.searchParams.set('lang', el.dataset.psyLang);
      i18n.setLanguage(el.dataset.psyLang, {updateUrl: false});
      location.assign(url.href);
    });
  }
})();
