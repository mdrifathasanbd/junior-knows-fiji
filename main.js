/* Junior Knows Fiji — site interactions (no dependencies) */
(function () {
  'use strict';
  document.documentElement.classList.add('js');
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Mobile menu ---------- */
  var toggle = document.querySelector('.nav__toggle');
  var menu = document.getElementById('mobile-menu');
  if (toggle && menu) {
    toggle.addEventListener('click', function () {
      var open = menu.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    menu.addEventListener('click', function (e) {
      if (e.target.closest('a')) { menu.classList.remove('is-open'); toggle.setAttribute('aria-expanded', 'false'); }
    });
  }

  /* ---------- Hero: rotating words with letter reveal ---------- */
  var rotator = document.querySelector('[data-rotator]');
  if (rotator) {
    var words = rotator.getAttribute('data-rotator').split('|');
    var wi = 0;
    var render = function (word) {
      rotator.textContent = '';
      Array.from(word).forEach(function (ch, j) {
        var s = document.createElement('span');
        s.className = 'ch';
        s.style.animationDelay = (j * 0.045).toFixed(3) + 's';
        s.textContent = ch;
        rotator.appendChild(s);
      });
      var sweep = document.createElement('span');
      sweep.className = 'rotator__sweep';
      sweep.setAttribute('aria-hidden', 'true');
      rotator.appendChild(sweep);
    };
    render(words[0]);
    if (!reduceMotion) {
      setInterval(function () { wi = (wi + 1) % words.length; render(words[wi]); }, 3600);
    }
  }

  /* ---------- Hero: YouTube background (muted loop, 1.25x) ---------- */
  var ytHost = document.getElementById('hero-yt');
  if (ytHost) {
    var media = ytHost.parentElement;
    var sizeCover = function (el) {
      var w = media.clientWidth, h = media.clientHeight, ratio = 16 / 9;
      var vw = w, vh = w / ratio;
      if (vh < h) { vh = h; vw = h * ratio; }
      el.style.width = Math.ceil(vw * 1.12) + 'px';   /* slight over-scale hides YouTube edge UI */
      el.style.height = Math.ceil(vh * 1.12) + 'px';
    };
    var shown = false;
    window.onYouTubeIframeAPIReady = function () {
      var id = ytHost.getAttribute('data-video');
      var rate = parseFloat(ytHost.getAttribute('data-rate') || '1');
      var player = new YT.Player('hero-yt', {
        host: 'https://www.youtube-nocookie.com',
        videoId: id,
        playerVars: { autoplay: 1, mute: 1, controls: 0, loop: 1, playlist: id, playsinline: 1, rel: 0, modestbranding: 1, iv_load_policy: 3, disablekb: 1, fs: 0 },
        events: {
          onReady: function (e) {
            var f = e.target.getIframe();
            f.classList.add('hero__yt');
            f.setAttribute('tabindex', '-1');
            f.setAttribute('aria-hidden', 'true');
            sizeCover(f);
            window.addEventListener('resize', function () { sizeCover(f); });
            e.target.mute();
            e.target.setPlaybackRate(rate);
            e.target.playVideo();
          },
          onStateChange: function (e) {
            var f = player.getIframe();
            if (e.data === YT.PlayerState.PLAYING) {
              player.setPlaybackRate(rate);
              /* wait until YouTube's title overlay has gone before revealing the film */
              if (!f.classList.contains('is-playing') && !shown) { shown = true; setTimeout(function () { f.classList.add('is-playing'); }, 2600); }
            }
            if (e.data === YT.PlayerState.ENDED) { player.seekTo(0); player.playVideo(); }
          }
        }
      });
    };
    var tag = document.createElement('script');
    tag.src = 'https://www.youtube.com/iframe_api';
    document.head.appendChild(tag);
  }

  /* ---------- Sliders ---------- */
  function stepTrack(track, dir) {
    var first = track.firstElementChild;
    if (!first) return;
    var gap = parseFloat(getComputedStyle(track).columnGap || getComputedStyle(track).gap) || 24;
    var w = first.getBoundingClientRect().width + gap;
    var atEnd = track.scrollLeft + track.clientWidth >= track.scrollWidth - 8;
    if (dir > 0 && atEnd) { track.scrollTo({ left: 0, behavior: 'smooth' }); return; }
    if (dir < 0 && track.scrollLeft <= 4) { track.scrollTo({ left: track.scrollWidth, behavior: 'smooth' }); return; }
    track.scrollBy({ left: dir * w, behavior: 'smooth' });
  }
  document.querySelectorAll('[data-slider]').forEach(function (slider) {
    var track = slider.querySelector('.track');
    var prev = slider.querySelector('[data-prev]');
    var next = slider.querySelector('[data-next]');
    var count = slider.querySelector('[data-count]');
    var bar = slider.querySelector('[data-bar]');
    var total = track.children.length;
    if (prev) prev.addEventListener('click', function () { stepTrack(track, -1); });
    if (next) next.addEventListener('click', function () { stepTrack(track, 1); });
    var update = function () {
      var first = track.firstElementChild;
      var gap = parseFloat(getComputedStyle(track).columnGap || getComputedStyle(track).gap) || 24;
      var step = first ? first.getBoundingClientRect().width + gap : 1;
      var atEnd = track.scrollLeft + track.clientWidth >= track.scrollWidth - 8;
      var n = atEnd && track.scrollLeft > 4 ? total : Math.min(total, Math.round(track.scrollLeft / step) + 1);
      if (count) count.textContent = ('0' + n).slice(-2);
      if (bar) bar.style.width = (n / total * 100) + '%';
    };
    track.addEventListener('scroll', function () { window.requestAnimationFrame(update); }, { passive: true });
    update();
    if (slider.hasAttribute('data-autoplay') && !reduceMotion) {
      var paused = false;
      ['mouseenter', 'focusin', 'touchstart'].forEach(function (ev) { slider.addEventListener(ev, function () { paused = true; }, { passive: true }); });
      ['mouseleave', 'focusout'].forEach(function (ev) { slider.addEventListener(ev, function () { paused = false; }); });
      setInterval(function () { if (!paused && !document.hidden) stepTrack(track, 1); }, parseInt(slider.getAttribute('data-autoplay'), 10) || 4200);
    }
  });

  /* ---------- Scroll reveal ---------- */
  var reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !reduceMotion) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('is-visible'); io.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('is-visible'); });
  }

  /* ---------- Booking: hero quick form -> main form ---------- */
  var quick = document.getElementById('quick-book');
  var main = document.getElementById('booking-form');
  if (quick && main) {
    quick.addEventListener('submit', function (e) {
      e.preventDefault();
      ['service', 'pickup', 'date', 'guests'].forEach(function (k) {
        var from = quick.elements[k], to = main.elements[k];
        if (from && to && from.value) { to.value = from.value; to.dispatchEvent(new Event('change')); }
      });
      document.getElementById('book').scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });
      setTimeout(function () { main.elements.name.focus({ preventScroll: true }); }, 700);
    });
  }

  /* ---------- Booking form -> pre-filled email (works on static hosting) ---------- */
  document.querySelectorAll('form[data-mailto]').forEach(function (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!form.reportValidity()) return;
      var v = function (k) { return form.elements[k] ? form.elements[k].value.trim() : ''; };
      var subject = 'Booking request: ' + (v('service') || 'Tour / transfer') + (v('date') ? ' on ' + v('date') : '');
      var lines = [
        'Bula Junior,', '',
        'I would like to book: ' + v('service'),
        'Date: ' + v('date') + (v('time') ? ' at ' + v('time') : ''),
        'Pickup: ' + v('pickup'),
        'Guests: ' + v('guests'),
        v('flight') ? 'Flight: ' + v('flight') : '',
        '', 'Name: ' + v('name'), 'Phone / WhatsApp: ' + v('phone'), 'Email: ' + v('email'),
        '', v('message')
      ].filter(function (l, i, a) { return !(l === '' && a[i - 1] === ''); });
      window.location.href = 'mailto:' + form.getAttribute('data-mailto') +
        '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(lines.join('\n'));
      var note = form.querySelector('.form__note');
      if (note) note.textContent = 'Your email app should open with the booking details. If it doesn’t, call +679 847 6987.';
    });
  });

  /* ---------- Date fields: consistent empty state (iPhone shows blank dates) ---------- */
  document.querySelectorAll('input[type="date"]').forEach(function (el) {
    var sync = function () { el.classList.toggle('is-empty', !el.value); };
    ['input', 'change', 'blur'].forEach(function (ev) { el.addEventListener(ev, sync); });
    sync();
  });

  /* ---------- Footer year ---------- */
  document.querySelectorAll('[data-year]').forEach(function (el) { el.textContent = new Date().getFullYear(); });
})();
