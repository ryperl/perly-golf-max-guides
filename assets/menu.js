// On narrow screens the top links fold behind a Menu button. Without this
// script the links always show, so the button stays out of the way.
(function () {
  var nav = document.querySelector('nav.top');
  var btn = nav && nav.querySelector('.menu');
  if (!btn) return;
  nav.classList.add('has-menu');
  function set(open) { btn.setAttribute('aria-expanded', String(open)); }
  btn.addEventListener('click', function () {
    set(btn.getAttribute('aria-expanded') !== 'true');
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && btn.getAttribute('aria-expanded') === 'true') {
      set(false);
      btn.focus();
    }
  });
})();
