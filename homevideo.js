/* ============================================================
   HOME VIDEOS · muted looping video inside the 3 home tickets.
   Tap a ticket with a video = sound on / off. The "see more" link still goes to its section.
   Videos are set in config.js > homeVideos. Empty = the ticket keeps its photo.
   Safe by design: the photo stays until the video really plays.
   ============================================================ */
(function () {
  'use strict';
  var C = window.ZANDU_CONFIG || {};
  var HV = C.homeVideos || {};
  var ORDER = ['ambassador', 'sessions', 'cabana'];
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce) return;

  var css = ''
    + '.ticket .ph .hv{position:absolute;inset:0;overflow:hidden;opacity:0;transition:opacity .9s ease;pointer-events:none;container-type:size;background:#10140d}'
    + '.ticket.hv-on .ph .hv{opacity:1}'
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
    return v.id ? v : null;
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
    var p = it.p;
    if (!p || !it.ready) return;
    try {
      if (on) {
        items.forEach(function (o) { if (o !== it && o.sound) setSound(o, false); });
        if (!it.sound) p.seekTo(it.start || 0, true);
        p.unMute();
        p.setVolume(100);
        p.playVideo();
      } else {
        p.mute();
      }
    } catch (e) {}
    it.sound = !!on;
    it.t.classList.toggle('hv-sound', !!on);
  }

  function play(it, yes) {
    if (!it.ready) return;
    try {
      if (yes) { it.p.playVideo(); }
      else { if (it.sound) setSound(it, false); it.p.pauseVideo(); }
    } catch (e) {}
  }

  function build(t, cfg, i) {
    var ph = t.querySelector('.ph');
    var ti = t.querySelector('.ti');
    if (!ph || !ti) return;
    var wrap = document.createElement('div');
    wrap.className = 'hv';
    var slot = document.createElement('div');
    wrap.appendChild(slot);
    ph.appendChild(wrap);
    var badge = document.createElement('div');
    badge.className = 'hv-snd';
    badge.setAttribute('aria-hidden', 'true');
    badge.innerHTML = ICON_OFF + ICON_ON + LABEL;
    ti.appendChild(badge);

    var it = { t: t, cfg: cfg, start: +cfg.start || 0, end: +cfg.end || 0, ready: false, sound: false, visible: false, p: null };
    items.push(it);
    t._hv = it;

    var vars = {
      autoplay: 1, mute: 1, controls: 0, disablekb: 1, fs: 0, iv_load_policy: 3, loop: 1,
      playlist: cfg.id, modestbranding: 1, playsinline: 1, rel: 0, cc_load_policy: 0,
      origin: location.origin
    };
    if (it.start) vars.start = it.start;
    if (it.end) vars.end = it.end;

    loadAPI(function () {
      it.p = new YT.Player(slot, {
        videoId: cfg.id,
        playerVars: vars,
        events: {
          onReady: function () {
            it.ready = true;
            try { it.p.mute(); if (it.visible) it.p.playVideo(); } catch (e) {}
          },
          onStateChange: function (e) {
            if (e.data === 1) { t.classList.add('hv-on'); }
            if (e.data === 0) { try { it.p.seekTo(it.start || 0, true); it.p.playVideo(); } catch (x) {} }
          }
        }
      });
    });

    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (es) {
        es.forEach(function (en) {
          it.visible = en.isIntersecting && en.intersectionRatio > 0.3;
          play(it, it.visible && !document.hidden);
        });
      }, { threshold: [0, 0.3, 0.6] }).observe(t);
    } else {
      it.visible = true;
    }
  }

  function run() {
    var tickets = document.querySelectorAll('.paths-grid .ticket');
    ORDER.forEach(function (k, i) {
      var cfg = norm(HV[k]);
      if (cfg && tickets[i]) build(tickets[i], cfg, i);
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
    }, true);
    grid.addEventListener('keydown', function (e) {
      var t = e.target.closest && e.target.closest('.ticket');
      if (!t || !t._hv || !t.classList.contains('hv-on')) return;
      if (e.key === 'Enter' && !e.target.closest('a.go')) { e.stopPropagation(); e.preventDefault(); setSound(t._hv, !t._hv.sound); }
    }, true);

    document.addEventListener('visibilitychange', function () {
      items.forEach(function (it) { play(it, it.visible && !document.hidden); });
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run);
  else run();
})();
