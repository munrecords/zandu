/* ============================================================
   HOME VIDEOS · muted looping video inside the 3 home tickets.
   Tap a ticket with a video = sound on / off. The "see more" link still goes to its section.
   Set in config.js > homeVideos. Each entry is one of:
     { src: 'assets/video/home-x.mp4' }   own file (best: starts instantly, no player interface)
     'YOUTUBE_ID' or { id: 'YOUTUBE_ID' } temporary fallback while the file is not ready
   Empty = the ticket keeps its photo.
   ============================================================ */
(function () {
  'use strict';
  var C = window.ZANDU_CONFIG || {};
  var HV = C.homeVideos || {};
  var ORDER = ['ambassador', 'sessions', 'cabana'];
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce) return;

  var css = ''
    + '.ticket.hv-has .ph img{opacity:0}'
    + '.ticket .ph .hv{position:absolute;inset:0;overflow:hidden;opacity:0;transition:opacity .6s ease;pointer-events:none;container-type:size;background:#10140d}'
    + '.ticket.hv-on .ph .hv{opacity:1}'
    + '.ticket .ph .hv video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;pointer-events:none}'
    + '.ticket .ph .hv iframe{position:absolute;left:50%;top:50%;border:0;pointer-events:none;width:100%;height:100%;'
    + 'width:max(100%,calc(100cqh * 16 / 9));height:max(100%,calc(100cqw * 9 / 16));transform:translate(-50%,-50%) scale(1.16)}'
    + '.ticket .hv-snd{position:absolute;top:14px;right:16px;z-index:3;display:none;align-items:center;gap:8px;padding:7px 12px 7px 10px;border-radius:999px;'
    + 'background:rgba(10,14,8,.62);color:#f1ecdc;font:700 11px/1 var(--mono,monospace);letter-spacing:.1em;text-transform:uppercase;pointer-events:none;'
    + 'backdrop-filter:blur(4px);-webkit-backdrop-filter:blur(4px)}'
    + '.ticket.hv-on .hv-snd{display:inline-flex}'
    + '.ticket .hv-snd svg{width:16px;height:16px;flex:none}'
    + '.ticket .hv-snd .on{display:none}'
    + '.ticket.hv-sound .hv-snd .on{display:inline}'
    + '.ticket.hv-sound .hv-snd .off{display:none}'
    + '.ticket .hv-snd .t-off,.ticket .hv-snd .t-on{display:inline}'
    + '.ticket.hv-sound .hv-snd .t-off{display:none}'
    + '.ticket:not(.hv-sound) .hv-snd .t-on{display:none}'
    + '@media (max-width:720px){.ticket .hv-snd{top:10px;right:12px;font-size:10px;padding:6px 10px 6px 8px}}';
  var st = document.createElement('style');
  st.textContent = css;
  document.head.appendChild(st);

  var ICON_OFF = '<svg class="off" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5 6 9H2v6h4l5 4V5z"/><path d="M22 9l-6 6M16 9l6 6"/></svg>';
  var ICON_ON = '<svg class="on" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5 6 9H2v6h4l5 4V5z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/></svg>';
  var LABEL = '<span class="t-off"><span class="en">Tap for sound</span><span class="es">Toca para el sonido</span></span>'
    + '<span class="t-on"><span class="en">Sound on</span><span class="es">Con sonido</span></span>';

  var items = [];
  var apiState = 0, apiWait = [];

  function norm(v) {
    if (!v) return null;
    if (typeof v === 'string') return { id: v };
    return (v.src || v.id) ? v : null;
  }

  function loadAPI(cb) {
    if (window.YT && window.YT.Player) return cb();
    apiWait.push(cb);
    if (apiState) return;
    apiState = 1;
    var prev = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = function () {
      try { if (typeof prev === 'function') prev(); } catch (e) {}
      apiWait.splice(0).forEach(function (f) { try { f(); } catch (e) {} });
    };
    var s = document.createElement('script');
    s.src = 'https://www.youtube.com/iframe_api';
    s.async = true;
    document.head.appendChild(s);
  }

  function setSound(it, on) {
    if (on) items.forEach(function (o) { if (o !== it && o.sound) setSound(o, false); });
    if (on && !it.sound && it.restart) it.restart();
    if (it.setMuted) it.setMuted(!on);
    it.sound = !!on;
    it.t.classList.toggle('hv-sound', !!on);
  }

  /* ---- own mp4 file: instant, no player interface ---- */
  function buildFile(it, wrap, cfg) {
    var v = document.createElement('video');
    v.className = 'hv-v';
    v.muted = true; v.defaultMuted = true; v.loop = true; v.autoplay = true; v.playsInline = true;
    v.setAttribute('muted', ''); v.setAttribute('playsinline', ''); v.setAttribute('webkit-playsinline', '');
    v.setAttribute('disablepictureinpicture', ''); v.setAttribute('disableremoteplayback', '');
    v.preload = 'auto';
    if (cfg.poster) v.poster = cfg.poster;
    v.src = cfg.src;
    wrap.appendChild(v);
    var shown = false;
    function show() { if (!shown) { shown = true; it.t.classList.add('hv-on'); } }
    v.addEventListener('playing', show);
    v.addEventListener('timeupdate', function () { if (v.currentTime > 0.05) show(); });
    v.addEventListener('error', function () { it.t.classList.remove('hv-has'); });
    it.ready = true;
    it.setMuted = function (m) {
      v.muted = m;
      if (!m) { v.volume = 1; var pr = v.play(); if (pr && pr.catch) pr.catch(function () { v.muted = true; it.sound = false; it.t.classList.remove('hv-sound'); }); }
    };
    it.restart = function () { try { v.currentTime = 0; } catch (e) {} };
    it.play = function (yes) {
      if (yes) { var pr = v.play(); if (pr && pr.catch) pr.catch(function () {}); }
      else { if (it.sound) setSound(it, false); v.pause(); }
    };
    var tryPlay = function () { var pr = v.play(); if (pr && pr.catch) pr.catch(function () {}); };
    v.addEventListener('canplay', tryPlay);
    tryPlay();
  }

  /* ---- YouTube (temporary fallback): the video appears only after YouTube hides its own title bar ---- */
  function buildYT(it, wrap, cfg) {
    var slot = document.createElement('div');
    wrap.appendChild(slot);
    var start = +cfg.start || 0, end = +cfg.end || 0, revealT = 0;
    var vars = {
      autoplay: 1, mute: 1, controls: 0, disablekb: 1, fs: 0, iv_load_policy: 3, loop: 1,
      playlist: cfg.id, modestbranding: 1, playsinline: 1, rel: 0, cc_load_policy: 0, origin: location.origin
    };
    if (start) vars.start = start;
    if (end) vars.end = end;
    var p = null;
    loadAPI(function () {
      p = new YT.Player(slot, {
        videoId: cfg.id,
        playerVars: vars,
        events: {
          onReady: function () { it.ready = true; try { p.mute(); p.playVideo(); } catch (e) {} },
          onStateChange: function (e) {
            if (e.data === 1 && !it.t.classList.contains('hv-on') && !revealT) {
              revealT = setTimeout(function () { revealT = 0; it.t.classList.add('hv-on'); }, 3400);
            }
            if (e.data === 0) { try { p.seekTo(start, true); p.playVideo(); } catch (x) {} }
          }
        }
      });
    });
    it.setMuted = function (m) {
      try { if (m) { p.mute(); } else { p.unMute(); p.setVolume(100); p.playVideo(); } } catch (e) {}
    };
    /* YouTube keeps playing while off screen (pausing would bring its title bar back) */
    it.play = function (yes) { if (!yes && it.sound) setSound(it, false); };
  }

  function build(t, cfg) {
    var ph = t.querySelector('.ph');
    var ti = t.querySelector('.ti');
    if (!ph || !ti) return;
    t.classList.add('hv-has');
    var wrap = document.createElement('div');
    wrap.className = 'hv';
    ph.appendChild(wrap);
    var badge = document.createElement('div');
    badge.className = 'hv-snd';
    badge.setAttribute('aria-hidden', 'true');
    badge.innerHTML = ICON_OFF + ICON_ON + LABEL;
    ti.appendChild(badge);

    var it = { t: t, ready: false, sound: false, visible: false };
    items.push(it);
    t._hv = it;
    if (cfg.src) buildFile(it, wrap, cfg); else buildYT(it, wrap, cfg);

    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (es) {
        es.forEach(function (en) {
          it.visible = en.isIntersecting && en.intersectionRatio > 0.3;
          if (it.play) it.play(it.visible && !document.hidden);
        });
      }, { threshold: [0, 0.3, 0.6] }).observe(t);
    }
  }

  var started = false;
  function run() {
    if (started) return;
    var tickets = document.querySelectorAll('.paths-grid .ticket');
    if (!tickets.length) return;
    started = true;
    ORDER.forEach(function (k, i) {
      var cfg = norm(HV[k]);
      if (cfg && tickets[i]) build(tickets[i], cfg);
    });
    if (!items.length) return;

    /* tap on a ticket whose video is playing = sound on/off (the "see more" link still navigates) */
    var grid = document.querySelector('.paths-grid');
    grid.addEventListener('click', function (e) {
      var t = e.target.closest('.ticket');
      if (!t || !t._hv || !t.classList.contains('hv-on')) return;
      if (e.target.closest('a.go')) return;
      e.stopPropagation();
      e.preventDefault();
      setSound(t._hv, !t._hv.sound);
      /* a mouse/touch click must not leave the ticket "focused" (CSS :focus keeps it lifted and open) */
      if (e.detail > 0) { try { t.blur(); if (document.activeElement && document.activeElement !== document.body) document.activeElement.blur(); } catch (x) {} }
    }, true);
    grid.addEventListener('keydown', function (e) {
      var t = e.target.closest && e.target.closest('.ticket');
      if (!t || !t._hv || !t.classList.contains('hv-on')) return;
      if (e.key === 'Enter' && !e.target.closest('a.go')) { e.stopPropagation(); e.preventDefault(); setSound(t._hv, !t._hv.sound); }
    }, true);

    document.addEventListener('visibilitychange', function () {
      items.forEach(function (it) { if (it.play && it.t._hv && it.t.querySelector('video')) it.play(it.visible && !document.hidden); });
    });
  }

  run();
  if (!started) document.addEventListener('DOMContentLoaded', run);
})();

/* Logo "Zandú writes itself": restart the animation once the logo image is decoded and the first video is playing,
   so heavy video loading on slow connections can't make it finish before it is seen. */
(function () {
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  function go() {
    var img = document.querySelector('.hero h1 .zl img');
    if (!img) return;
    img.style.animation = 'none';
    var done = false;
    function play() {
      if (done) return;
      done = true;
      void img.offsetWidth;
      img.style.animation = '';
    }
    var ready = img.decode ? img.decode().catch(function () {}) : new Promise(function (r) {
      if (img.complete) r(); else img.addEventListener('load', r);
    });
    var vid = new Promise(function (r) {
      var vs = document.querySelectorAll('video.hv-v');
      if (!vs.length) return r();
      for (var i = 0; i < vs.length; i++) {
        if (!vs[i].paused && vs[i].currentTime > 0) return r();
        vs[i].addEventListener('playing', function () { r(); }, { once: true });
      }
    });
    var cap = new Promise(function (r) { setTimeout(r, 3000); });
    Promise.all([ready, Promise.race([vid, cap])]).then(function () { setTimeout(play, 250); });
    setTimeout(play, 7000);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go();
})();
