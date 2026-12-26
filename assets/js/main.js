(function () {
  'use strict';

  // Menu
  var apri = document.querySelector('.menu-apri');
  var menu = document.getElementById('menu');
  var cori = document.querySelector('.menu-cori');
  function mostraMenu(si) {
    menu.classList.toggle('aperto', si);
    apri.setAttribute('aria-expanded', String(si));
  }
  apri.addEventListener('click', function () { mostraMenu(!menu.classList.contains('aperto')); });
  menu.addEventListener('click', function (e) {
    if (e.target.closest('a')) { mostraMenu(false); cori.open = false; }
  });
  document.addEventListener('click', function (e) {
    if (!cori.contains(e.target)) cori.open = false;
  });
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    if (cori.open) { cori.open = false; cori.querySelector('summary').focus(); }
    else if (menu.classList.contains('aperto')) { mostraMenu(false); apri.focus(); }
  });

  // Galleria a schermo intero
  var visore = document.querySelector('.visore');
  if (visore && visore.showModal) {
    var foto = Array.prototype.slice.call(document.querySelectorAll('.galleria a'));
    var grande = visore.querySelector('img');
    var testo = visore.querySelector('.visore-testo');
    var attuale = 0;
    var mostra = function (i) {
      attuale = (i + foto.length) % foto.length;
      var didascalia = foto[attuale].dataset.didascalia;
      grande.src = foto[attuale].href;
      grande.alt = didascalia;
      testo.textContent = didascalia + ' (' + (attuale + 1) + ' di ' + foto.length + ')';
    };
    foto.forEach(function (a, i) {
      a.addEventListener('click', function (e) {
        if (e.metaKey || e.ctrlKey || e.shiftKey) return;
        e.preventDefault();
        mostra(i);
        visore.showModal();
      });
    });
    visore.querySelector('.visore-prec').addEventListener('click', function () { mostra(attuale - 1); });
    visore.querySelector('.visore-succ').addEventListener('click', function () { mostra(attuale + 1); });
    visore.querySelector('.visore-chiudi').addEventListener('click', function () { visore.close(); });
    visore.addEventListener('close', function () { foto[attuale].focus(); });
    visore.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') mostra(attuale - 1);
      if (e.key === 'ArrowRight') mostra(attuale + 1);
    });
    var x0 = null;
    visore.addEventListener('touchstart', function (e) { x0 = e.touches.length === 1 ? e.touches[0].clientX : null; }, { passive: true });
    visore.addEventListener('touchend', function (e) {
      if (x0 === null) return;
      var dx = e.changedTouches[0].clientX - x0;
      if (Math.abs(dx) > 50) mostra(attuale + (dx < 0 ? 1 : -1));
      x0 = null;
    });
  }

  // Lettore audio
  var lettore = document.querySelector('.lettore');
  if (lettore) {
    var audio = lettore.querySelector('audio');
    var titolo = lettore.querySelector('.lettore-titolo');
    var prec = lettore.querySelector('.lettore-prec');
    var succ = lettore.querySelector('.lettore-succ');
    var brani = Array.prototype.slice.call(document.querySelectorAll('.brano'));
    var corrente = -1;
    var suona = function () {
      audio.play().catch(function (err) {
        if (err.name !== 'AbortError') titolo.textContent = 'Non riesco a riprodurre questo brano.';
      });
    };
    var scegli = function (i) {
      if (corrente >= 0) { brani[corrente].removeAttribute('aria-current'); brani[corrente].classList.remove('suona'); }
      corrente = i;
      brani[i].setAttribute('aria-current', 'true');
      titolo.textContent = brani[i].querySelector('.brano-nome').textContent;
      prec.disabled = i === 0;
      succ.disabled = i === brani.length - 1;
      lettore.hidden = false;
      audio.src = brani[i].href;
      suona();
    };
    brani.forEach(function (b, i) {
      b.addEventListener('click', function (e) {
        if (e.metaKey || e.ctrlKey || e.shiftKey) return;
        e.preventDefault();
        if (i !== corrente) scegli(i);
        else if (audio.paused) suona();
        else audio.pause();
      });
    });
    prec.addEventListener('click', function () { if (corrente > 0) scegli(corrente - 1); });
    succ.addEventListener('click', function () { if (corrente < brani.length - 1) scegli(corrente + 1); });
    audio.addEventListener('play', function () { brani[corrente].classList.add('suona'); });
    audio.addEventListener('pause', function () { brani[corrente].classList.remove('suona'); });
    audio.addEventListener('ended', function () { if (corrente < brani.length - 1) scegli(corrente + 1); });
  }
})();
