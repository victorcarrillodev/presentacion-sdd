/* ==========================================================================
   Spec-Driven Development (SDD) — Reveal.js Initialization & Slide Controls
   ========================================================================== */

(function () {
  'use strict';

  function updateHud(slide) {
    var hudBar = document.getElementById('hud-bar');
    var hudModule = document.getElementById('hud-module');
    var hudTime = document.getElementById('hud-time');

    if (!hudBar || !slide) return;

    var hideHud = slide.getAttribute('data-hide-hud') === 'true';
    if (hideHud) {
      hudBar.classList.add('is-hidden');
      return;
    }

    hudBar.classList.remove('is-hidden');

    var moduleName = slide.getAttribute('data-module') || 'Spec-Driven Development';
    var timeLabel = slide.getAttribute('data-time') || '';

    if (hudModule) {
      hudModule.textContent = moduleName;
    }
    if (hudTime) {
      hudTime.textContent = timeLabel;
      hudTime.style.display = timeLabel ? 'inline' : 'none';
    }
  }

  function formatSeconds(totalSeconds) {
    var mins = Math.floor(totalSeconds / 60);
    var secs = totalSeconds % 60;
    return String(mins).padStart(2, '0') + ':' + String(secs).padStart(2, '0');
  }

  function initTimers() {
    var widgets = document.querySelectorAll('.timer-widget');

    widgets.forEach(function (widget) {
      var minutes = parseInt(widget.getAttribute('data-minutes') || '10', 10);
      var initialSeconds = minutes * 60;
      var remaining = initialSeconds;
      var intervalId = null;

      var display = widget.querySelector('.timer-display');
      var toggleBtn = widget.querySelector('[data-action="toggle"]');
      var resetBtn = widget.querySelector('[data-action="reset"]');

      function render() {
        if (display) {
          display.textContent = formatSeconds(remaining);
        }
        if (remaining === 0) {
          widget.classList.add('is-done');
          if (toggleBtn) toggleBtn.textContent = 'Finalizado';
        } else {
          widget.classList.remove('is-done');
        }
      }

      function pause() {
        if (intervalId !== null) {
          clearInterval(intervalId);
          intervalId = null;
        }
        if (toggleBtn && remaining > 0) {
          toggleBtn.textContent = 'Iniciar';
        }
      }

      function start() {
        if (intervalId !== null || remaining <= 0) return;
        if (toggleBtn) toggleBtn.textContent = 'Pausar';

        intervalId = setInterval(function () {
          remaining = Math.max(0, remaining - 1);
          render();
          if (remaining === 0) {
            pause();
          }
        }, 1000);
      }

      if (toggleBtn) {
        toggleBtn.addEventListener('click', function (event) {
          event.stopPropagation();
          if (remaining === 0) return;
          if (intervalId !== null) {
            pause();
          } else {
            start();
          }
        });
      }

      if (resetBtn) {
        resetBtn.addEventListener('click', function (event) {
          event.stopPropagation();
          pause();
          remaining = initialSeconds;
          render();
          if (toggleBtn) toggleBtn.textContent = 'Iniciar';
        });
      }

      render();
    });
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
      transition: 'slide',
      backgroundTransition: 'fade',
      plugins: plugins
    });

    Reveal.on('ready', function (event) {
      updateHud(event.currentSlide);
    });

    Reveal.on('slidechanged', function (event) {
      updateHud(event.currentSlide);
    });

    initTimers();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initPresentation);
  } else {
    initPresentation();
  }
})();
