(function () {
  var d = document.documentElement, KEY = 'theme';
  function stored() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function pick() {
    var s = stored(); if (s === 'light' || s === 'dark') return s;
    var def = d.getAttribute('data-default') || 'dark';
    if (def === 'system') return matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
    return def;
  }
  d.setAttribute('data-theme', pick()); d.classList.add('js');
  document.addEventListener('DOMContentLoaded', function () {
    var b = document.getElementById('theme-toggle');
    if (b) { b.hidden = false; b.addEventListener('click', function () {
      var n = d.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
      d.setAttribute('data-theme', n); try { localStorage.setItem(KEY, n); } catch (e) {}
    }); }
    document.querySelectorAll('.gallery img').forEach(function (im) {
      function mark() { if (im.naturalHeight > im.naturalWidth * 1.1) im.classList.add('tall'); }
      if (im.complete) mark(); else im.addEventListener('load', mark);
    });
    document.addEventListener('click', function (e) {
      var a = e.target.closest && e.target.closest('a.vplay[data-yt]');
      if (!a || e.metaKey || e.ctrlKey || e.shiftKey) return;
      e.preventDefault();
      var f = document.createElement('iframe');
      f.src = 'https://www.youtube-nocookie.com/embed/' + a.getAttribute('data-yt') + '?autoplay=1&rel=0';
      f.title = a.getAttribute('data-title') || 'Video';
      f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen'; f.allowFullscreen = true;
      f.referrerPolicy = 'strict-origin-when-cross-origin';
      var w = document.createElement('div'); w.className = 'vframe'; w.appendChild(f);
      a.replaceWith(w); f.focus();
    });
    var els = document.querySelectorAll('[data-reveal]');
    if (!('IntersectionObserver' in window)) { els.forEach(function (e) { e.classList.add('in'); }); return; }
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }); }, { threshold: .12 });
    els.forEach(function (e) { io.observe(e); });
  });
})();

/* Visitor stats: count CV downloads, film plays, email and LinkedIn clicks (GoatCounter, no cookies). */
document.addEventListener('click', function (e) {
  var a = e.target.closest && e.target.closest('a');
  if (!a || !window.goatcounter || !window.goatcounter.count) return;
  var h = a.getAttribute('href') || '', name = '';
  if (/\.pdf$/i.test(h)) name = 'cv-download';
  else if (a.classList.contains('vplay')) name = 'film: ' + (a.getAttribute('aria-label') || h).replace(/^Play:\s*/, '') + ' (' + location.pathname + ')';
  else if (/^mailto:/i.test(h)) name = 'email-click';
  else if (/linkedin\.com/i.test(h)) name = 'linkedin-click';
  if (name) window.goatcounter.count({ path: name, title: name, event: true });
});
