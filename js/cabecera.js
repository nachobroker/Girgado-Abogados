// Cabecera fija: guarda su altura para dejar sitio en la portada y la oscurece al bajar.
(function () {
  var h = document.querySelector('.site-header');
  if (!h) return;
  function measure() {
    var scrolled = h.classList.contains('is-scrolled');
    h.classList.remove('is-scrolled');
    document.documentElement.style.setProperty('--header-h', h.offsetHeight + 'px');
    if (scrolled) h.classList.add('is-scrolled');
  }
  function onScroll() { h.classList.toggle('is-scrolled', window.scrollY > 10); }
  measure();
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', measure);
  window.addEventListener('load', measure);
  if (document.fonts) document.fonts.ready.then(measure);
})();
