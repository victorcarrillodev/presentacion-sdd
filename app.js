/* ==========================================================================
   Spec-Driven Development (SDD) — Reveal.js Initialization & Keynote HUD
   ========================================================================== */

(function () {
  'use strict';

  function updateHud(slide) {
    var hudBar = document.getElementById('hud-bar');
    var hudModule = document.getElementById('hud-module');

    if (!hudBar || !slide) return;

    var hideHud = slide.getAttribute('data-hide-hud') === 'true';
    if (hideHud) {
      hudBar.classList.add('is-hidden');
      return;
    }

    hudBar.classList.remove('is-hidden');

    var moduleName = slide.getAttribute('data-module') || 'Spec-Driven Development';
    if (hudModule) {
      hudModule.textContent = moduleName;
    }
  }

  function initPresentation() {
    if (typeof Reveal === 'undefined') {
      console.error('Reveal.js no se cargó correctamente.');
      return;
    }

    var plugins = [];
    if (typeof RevealHighlight !== 'undefined') plugins.push(RevealHighlight);
    if (typeof RevealNotes !== 'undefined') plugins.push(RevealNotes);
    if (typeof RevealZoom !== 'undefined') plugins.push(RevealZoom);

    Reveal.initialize({
      width: 1280,
      height: 720,
      margin: 0.04,
      minScale: 0.2,
      maxScale: 2.0,
      hash: true,
      slideNumber: 'c / t',
      progress: true,
      controls: true,
      center: true,
      transition: 'fade',
      backgroundTransition: 'fade',
      plugins: plugins
    });

    Reveal.on('ready', function (event) {
      updateHud(event.currentSlide);
    });

    Reveal.on('slidechanged', function (event) {
      updateHud(event.currentSlide);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initPresentation);
  } else {
    initPresentation();
  }
})();
