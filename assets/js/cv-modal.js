/*!
 * CV modal viewer
 * Opens the curriculum vitae inside an in-page overlay instead of navigating
 * to a separate page. The preview image is loaded lazily on first open and can
 * be clicked to toggle between fit-to-width and full-size.
 */
(function () {
  'use strict';

  var modal = document.getElementById('cv-modal');
  if (!modal) return;

  var image = modal.querySelector('.cv-page-img');
  var openTriggers = document.querySelectorAll('[data-cv-open], a[href="#cv"]');
  var closeTriggers = modal.querySelectorAll('[data-cv-close]');
  var closeTimer = null;
  var loaded = false;

  function loadPreview() {
    if (loaded || !image) return;
    loaded = true;
    image.src = image.getAttribute('data-src');
  }

  function open(event) {
    if (event) event.preventDefault();
    window.clearTimeout(closeTimer);

    loadPreview();

    modal.hidden = false;
    void modal.offsetWidth; /* force reflow so the open transition runs */
    modal.classList.add('is-open');
    document.documentElement.classList.add('cv-modal-open');
    document.body.classList.add('cv-modal-open');

    var dialog = modal.querySelector('.cv-modal__dialog');
    if (dialog) dialog.focus({ preventScroll: true });

    if (window.location.hash !== '#cv') {
      history.replaceState(null, '', '#cv');
    }
  }

  function close() {
    modal.classList.remove('is-open');
    document.documentElement.classList.remove('cv-modal-open');
    document.body.classList.remove('cv-modal-open');

    window.clearTimeout(closeTimer);
    closeTimer = window.setTimeout(function () {
      modal.hidden = true;
    }, 220);

    if (window.location.hash === '#cv') {
      history.replaceState(
        null,
        '',
        window.location.pathname + window.location.search
      );
    }
  }

  Array.prototype.forEach.call(openTriggers, function (el) {
    el.addEventListener('click', open);
  });

  Array.prototype.forEach.call(closeTriggers, function (el) {
    el.addEventListener('click', close);
  });

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && !modal.hidden) close();
  });

  if (image) {
    image.addEventListener('click', function () {
      var zoomed = image.classList.toggle('is-zoomed');
      image.setAttribute('aria-pressed', zoomed ? 'true' : 'false');
    });
  }

  /* Deep link support: /#cv opens the viewer straight away */
  if (window.location.hash === '#cv') {
    if (document.readyState === 'complete') {
      open();
    } else {
      window.addEventListener('load', function () {
        open();
      });
    }
  }
})();
