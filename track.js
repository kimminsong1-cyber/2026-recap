/* 익명 이용 통계 (개인정보 없음): 방문자 수 · 체류 시간 · 기능별 이용 */
(function () {
  'use strict';
  var URL = 'https://qeqgdsgxebvwpezprtrp.supabase.co/rest/v1/events';
  var KEY = 'sb_publishable_OAh5n_xBL1OPcObcgmJ29w_8h4SsVpB';
  var rnd = function () { return Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-3); };

  var vid = null;
  try { vid = localStorage.getItem('r26_vid'); if (!vid) { vid = 'v' + rnd(); localStorage.setItem('r26_vid', vid); } } catch (e) { vid = 'v' + rnd(); }
  var sid = null;
  try { sid = sessionStorage.getItem('r26_sid'); if (!sid) { sid = 's' + rnd(); sessionStorage.setItem('r26_sid', sid); } } catch (e) { sid = 's' + rnd(); }

  var page = location.pathname.replace(/index\.html$/, '').replace(/\/+$/, '') || '/';
  var isLocal = /^(localhost|127\.|0\.0\.0\.0|\[::1\])/.test(location.hostname) || location.protocol === 'file:';

  function send(name, val) {
    if (isLocal) return;                 // 로컬 테스트는 집계에서 제외
    try {
      fetch(URL, {
        method: 'POST',
        headers: { apikey: KEY, Authorization: 'Bearer ' + KEY, 'Content-Type': 'application/json', Prefer: 'return=minimal' },
        body: JSON.stringify({ vid: vid, sid: sid, name: name, page: page, val: val == null ? null : val }),
        keepalive: true
      }).catch(function () {});
    } catch (e) {}
  }
  window.track = function (name, val) { send(String(name).slice(0, 40), val); };

  send('pv');

  // 체류 시간: 화면이 보이는 동안만 합산해서, 숨겨질 때(탭 전환/종료) 한 번 전송
  var active = 0, last = Date.now(), vis = document.visibilityState !== 'hidden';
  function flush() {
    if (vis) active += Date.now() - last;
    last = Date.now();
    var sec = Math.min(Math.round(active / 1000), 3600);
    if (sec >= 1) send('dwell', sec);
    active = 0;
  }
  document.addEventListener('visibilitychange', function () {
    if (document.visibilityState === 'hidden') { if (vis) flush(); vis = false; }
    else { vis = true; last = Date.now(); }
  });
  window.addEventListener('pagehide', function () { if (vis) flush(); vis = false; });
})();
