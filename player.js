/* 🎬 리캡 영상 플레이어 — 풀스크린 스토리형(자동 재생 · 탭 이동 · 길게 누르면 일시정지)
   작성한 항목만 슬라이드가 되고, 카드형 슬라이드는 이미지로 저장할 수 있어요. */
(function () {
  'use strict';

  var CSS = '\
.rp{position:fixed;inset:0;z-index:70;overflow:hidden;font-family:"Pretendard Variable",Pretendard,-apple-system,"Apple SD Gothic Neo",sans-serif;user-select:none;-webkit-user-select:none;touch-action:manipulation;--fg:#161616;--acc:#FF4D8D;color:var(--fg)}\
.rp *{box-sizing:border-box}\
.rp-bg{position:absolute;inset:0;transition:background .45s}\
.rp-bg::after{content:"";position:absolute;inset:0;background-image:linear-gradient(to right,rgba(22,22,22,.07) 1px,transparent 1px),linear-gradient(to bottom,rgba(22,22,22,.07) 1px,transparent 1px);background-size:22px 22px}\
.rp-bg.t-paper{background:#F7F5EE}.rp-bg.t-pink{background:#FF4D8D}.rp-bg.t-lime{background:#D9F950}.rp-bg.t-sky{background:#9BE7F0}.rp-bg.t-ink{background:#161616}\
.rp-bg.t-ink::after,.rp-bg.t-pink::after{background-image:linear-gradient(to right,rgba(255,255,255,.08) 1px,transparent 1px),linear-gradient(to bottom,rgba(255,255,255,.08) 1px,transparent 1px)}\
.rp.fg-light{--fg:#fff}.rp.fg-dark{--fg:#161616}\
.rp.acc-pink{--acc:#FF4D8D}.rp.acc-lime{--acc:#D9F950}.rp.acc-ink{--acc:#161616}\
.rp-sticker{position:absolute;border:2.5px solid #161616;border-radius:50%;box-shadow:4px 4px 0 #161616;animation:rpFloat 6s ease-in-out infinite}\
.rp-sticker.s2{animation-duration:8s;animation-delay:-2s}.rp-sticker.s3{animation-duration:7s;animation-delay:-4s;border-radius:18px;--r:12deg}\
.rp-star{position:absolute;font-size:24px;animation:rpTw 2.4s ease-in-out infinite;color:#161616}\
.rp.fg-light .rp-star{color:#D9F950}\
@keyframes rpFloat{0%,100%{transform:translateY(0) rotate(var(--r,0deg))}50%{transform:translateY(-14px) rotate(var(--r,0deg))}}\
@keyframes rpTw{0%,100%{opacity:.3;transform:scale(.8) rotate(0)}50%{opacity:1;transform:scale(1.2) rotate(25deg)}}\
.rp-bars{position:absolute;top:12px;left:12px;right:12px;display:flex;gap:4px;z-index:5}\
.rp-bar{flex:1;height:5px;border-radius:100px;background:rgba(22,22,22,.16);border:1.5px solid #161616;overflow:hidden}\
.rp-bar>i{display:block;height:100%;width:0;background:#161616}\
.rp.fg-light .rp-bar{background:rgba(255,255,255,.2);border-color:#fff}.rp.fg-light .rp-bar>i{background:#fff}\
.rp-top{position:absolute;top:26px;left:0;right:0;display:flex;align-items:center;justify-content:center;z-index:5;pointer-events:none}\
.rp-top b{font-weight:800;font-size:12px;letter-spacing:.06em;padding:5px 12px;border-radius:100px;background:#161616;color:#D9F950;font-family:"IBM Plex Mono",monospace}\
.rp-x{position:absolute;right:12px;top:-4px;width:40px;height:40px;border:0;background:none;color:var(--fg);font-size:26px;line-height:1;cursor:pointer;pointer-events:auto}\
.rp-stage{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:92px 24px 120px;text-align:center;z-index:2}\
.rp-stage.has-doodle{padding-bottom:300px}\
.rp-doodle{position:absolute;left:50%;bottom:100px;transform:translateX(-50%) rotate(-3deg);pointer-events:none;opacity:0;animation:rpPopC .7s cubic-bezier(.2,1.3,.4,1) .7s forwards}\
@keyframes rpPopC{0%{opacity:0;transform:translateX(-50%) scale(.5) rotate(-3deg)}100%{opacity:1;transform:translateX(-50%) scale(1) rotate(-3deg)}}\
.rp-tap{position:absolute;top:70px;bottom:110px;z-index:3}.rp-tap.l{left:0;width:32%}.rp-tap.r{right:0;width:68%}\
.rp-h{font-size:34px;line-height:1.3;font-weight:800;margin:0;letter-spacing:-.01em}\
.rp-line{display:block;opacity:0;transform:translateY(18px);animation:rpUp .7s ease forwards}\
.rp-mk{background:linear-gradient(180deg,transparent 52%,var(--hl,#FFB8D2) 52%);padding:0 4px;color:#161616}\
.rp-sub{font-size:16px;font-weight:500;opacity:0;margin-top:14px;line-height:1.6;animation:rpUp .7s ease .5s forwards}\
.rp,.rp *{word-break:keep-all;overflow-wrap:break-word;line-break:strict}\n.rp-big{font-size:104px;line-height:1;font-weight:800;color:var(--acc);margin:20px 0 6px;opacity:0;animation:rpPop .8s cubic-bezier(.2,1.4,.4,1) .45s forwards;-webkit-text-stroke:3px #161616;paint-order:stroke fill;text-shadow:5px 5px 0 #161616}\
.rp-big small{font-size:26px;font-weight:800;color:var(--fg);margin-left:8px;-webkit-text-stroke:0;text-shadow:none}\
@keyframes rpUp{to{opacity:1;transform:none}}\
@keyframes rpPop{0%{opacity:0;transform:scale(.5)}100%{opacity:1;transform:scale(1)}}\
.rp-card{width:100%;max-width:340px;border-radius:20px;padding:20px 18px 16px;text-align:left;background:#fff;color:#161616;border:2.5px solid #161616;box-shadow:6px 6px 0 #161616;opacity:0;animation:rpPop .7s cubic-bezier(.2,1.2,.4,1) .15s forwards;position:relative}\
.rp-card .tape{position:absolute;top:-11px;left:50%;margin-left:-37px;width:74px;height:20px;background:rgba(217,249,80,.85);border:1.5px solid rgba(22,22,22,.45);transform:rotate(-2deg)}\
.rp-card .hd{display:flex;align-items:flex-end;justify-content:space-between;gap:8px;margin-bottom:8px}\
.rp-card .ct{font-size:30px;line-height:1.08;font-weight:800;letter-spacing:-.01em}\
.rp-card .ct span{background:linear-gradient(180deg,transparent 56%,var(--hl,#FFB8D2) 56%);padding:0 3px}\
.rp-card .cs{display:inline-block;font-size:11px;font-weight:700;padding:3px 10px;border-radius:100px;border:1.5px solid #161616;background:#fff;margin:2px 0 10px}\
.rp-card .dd{flex:none;margin:-30px -2px -4px 0;transform:rotate(3deg)}\
.rp-card .ph{width:100%;aspect-ratio:16/10;border-radius:12px;overflow:hidden;background:#161616;margin:6px 0 12px;border:2px solid #161616}\
.rp-card .ph img{width:100%;height:100%;display:block}\
.rp-card .qa{margin-top:10px;opacity:0;transform:translateY(10px);animation:rpUp .6s ease forwards}\
.rp-card .ql{font-size:11px;font-weight:700;color:#777;margin-bottom:2px}\
.rp-card .qv{font-size:15px;font-weight:700;line-height:1.45;word-break:keep-all;display:-webkit-box;-webkit-line-clamp:6;-webkit-box-orient:vertical;overflow:hidden;white-space:pre-line}\
.rp-card .brand{margin-top:14px;padding-top:10px;border-top:1.5px dashed rgba(22,22,22,.35);font-size:10px;font-weight:800;display:flex;justify-content:space-between;font-family:"IBM Plex Mono",monospace}\
.rp-chips{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin-top:20px}\
.rp-chip{padding:8px 14px;border-radius:100px;background:#fff;color:#161616;border:2px solid #161616;box-shadow:3px 3px 0 #161616;font-weight:800;font-size:14px;opacity:0;animation:rpUp .5s ease forwards}\
.rp-quote{max-width:320px;margin:10px auto 0;padding:10px 14px;border-radius:16px;background:#fff;color:#161616;border:2px solid #161616;box-shadow:3px 3px 0 #161616;font-size:14px;font-weight:600;text-align:left;opacity:0;animation:rpUp .6s ease forwards}\
.rp-actions{position:absolute;left:0;right:0;bottom:26px;display:flex;gap:10px;justify-content:center;z-index:6;padding:0 20px;flex-wrap:wrap}\
.rp-btn{border:2px solid #161616;background:#D9F950;color:#161616;font:inherit;font-weight:800;font-size:14px;padding:11px 18px;border-radius:100px;box-shadow:3px 3px 0 #161616;cursor:pointer}\
.rp-btn:active{transform:translate(2px,2px);box-shadow:1px 1px 0 #161616}\
.rp-btn.w{background:#fff}.rp-btn.p{background:#FF4D8D;color:#fff}\
.rp-btn:disabled{opacity:.6}\
.rp-static .rp-line,.rp-static .rp-card,.rp-static .rp-card *{animation:none!important;opacity:1!important;transform:none!important}\
.rp-hint{position:absolute;bottom:6px;left:0;right:0;text-align:center;font-size:11px;font-weight:700;opacity:.55;z-index:5;pointer-events:none}\
';

  var $css = null;
  function injectCss() {
    if ($css) return;
    $css = document.createElement('style'); $css.textContent = CSS; document.head.appendChild($css);
  }

  // 화면 배경 테마 (웹페이지의 종이·핑크·라임 톤을 그대로 사용)
  var THEMES = {
    paper: { fg: 'dark', acc: 'pink' }, pink: { fg: 'light', acc: 'lime' }, lime: { fg: 'dark', acc: 'pink' },
    sky: { fg: 'dark', acc: 'pink' }, ink: { fg: 'light', acc: 'lime' }
  };
  var ORDER = ['paper', 'sky', 'lime', 'pink'];
  var CARDS = [
    { bg: '#FFFFFF', hl: '#FFB8D2' }, { bg: '#FFF1F6', hl: '#D9F950' }, { bg: '#F4FCD6', hl: '#FFB8D2' },
    { bg: '#E8F8FB', hl: '#FFE16B' }, { bg: '#FFF8DC', hl: '#FFB8D2' }, { bg: '#FFFFFF', hl: '#9BE7F0' }
  ];
  var esc = function (v) { return (typeof escapeHtml === 'function') ? escapeHtml(String(v == null ? '' : v)) : String(v == null ? '' : v).replace(/[&<>"']/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]; }); };

  function lines(arr) {
    return '<h2 class="rp-h">' + arr.map(function (t, i) { return '<span class="rp-line" style="animation-delay:' + (0.1 + i * 0.35) + 's">' + t + '</span>'; }).join('') + '</h2>';
  }
  function imgTag(photo) {
    return '<div class="ph"><img crossorigin="anonymous" src="' + photo.dataUrl + '" style="' + (typeof getPhotoStyle === 'function' ? getPhotoStyle(photo) : '') + '" /></div>';
  }

  var D = function () { return ''; }; // 떠다니는 캐릭터 스티커는 사용하지 않음 (인물은 예시 사진 안에서만)
  var mk = function (t, hl) { return '<mark class="rp-mk" style="--hl:' + (hl || '#FFB8D2') + '">' + t + '</mark>'; };
  var LAST = null;
  function cardHtml(o) {
    LAST = o.m || null;
    return '<div class="rp-card" ' + (o.cap ? 'id="rp-cap" ' : '') + 'style="background:' + o.bg + ';--hl:' + o.hl + '"><i class="tape"></i>'
      + '<div class="hd"><div class="ct">' + o.title + '</div><div class="dd">' + D(o.kind, o.dh || 98) + '</div></div>'
      + '<div class="cs">' + o.sub + '</div>' + o.body
      + '<div class="brand"><span>2026 RECAP WITH FRIENDS</span><span>' + o.tag + '</span></div></div>';
  }

  /* ---------- 슬라이드 만들기 (작성된 것만) ---------- */
  function buildSlides() {
    var S = [];
    var nick = esc(state.nickname || '익명의 갓생러');
    var rated = state.months.filter(function (m) { return m.score !== null && m.score !== undefined; });
    var avg = rated.length ? (rated.reduce(function (a, m) { return a + m.score; }, 0) / rated.length) : null;

    S.push({ key: 'intro', theme: 'paper', doodle: 'wave', dur: 4200,
      html: lines([mk(nick) + '님의', '2026년 이야기'])
        + '<div class="rp-sub">지금부터 한 해를 돌아볼게요<br>(화면을 톡 누르면 넘어가요)</div>' });

    if (rated.length) {
      S.push({ key: 'avg', theme: 'lime', doodle: 'star', dur: 4200,
        html: lines(['올해 나의 평균 텐션은'])
          + '<div class="rp-big" data-count="' + avg.toFixed(1) + '">0<small>/ 10점</small></div>'
          + '<div class="rp-sub">' + rated.length + '개월의 기록으로 계산했어요</div>' });
      var max = Math.max.apply(null, rated.map(function (m) { return m.score; }));
      var min = Math.min.apply(null, rated.map(function (m) { return m.score; }));
      var peak = rated.filter(function (m) { return m.score === max; })[0];
      S.push({ key: 'peak', theme: 'pink', doodle: 'fan', dur: 4600,
        html: lines(['올해 가장 빛났던 달은'])
          + '<div class="rp-big">' + peak.month + '<small>월</small></div>'
          + '<div class="rp-sub">' + max + '점' + (peak.memo ? '<br>“' + esc(peak.memo) + '”' : '') + '</div>' });
      if (max !== min) {
        var low = rated.filter(function (m) { return m.score === min; })[0];
        S.push({ key: 'low', theme: 'ink', doodle: 'reading', dur: 4600,
          html: lines(['가장 힘들었던 달은'])
            + '<div class="rp-big">' + low.month + '<small>월</small></div>'
            + '<div class="rp-sub">' + min + '점' + (low.memo ? '<br>“' + esc(low.memo) + '”' : '') + '<br>그래도 잘 지나왔어요</div>' });
      }
      // 텐션 곡선 카드
      var W = 300, H = 120, pad = 14, pts = [];
      state.months.forEach(function (m, i) {
        if (m.score === null || m.score === undefined) return;
        pts.push([pad + (W - pad * 2) * (i / 11), H - pad - (H - pad * 2) * ((m.score - 1) / 9)]);
      });
      var rawNick = state.nickname || '익명의 갓생러';
      var cn = pts.map(function (q) { return [(q[0] - pad) / (W - pad * 2), (q[1] - pad) / (H - pad * 2)]; });
      var path = pts.map(function (p, i) { return (i ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1); }).join(' ');
      var dots = pts.map(function (p) { return '<circle cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" r="4.5" fill="#FF4D8D" stroke="#161616" stroke-width="2"/>'; }).join('');
      S.push({
        key: 'curve', save: 'tension', theme: 'sky', dur: 6000,
        html: cardHtml({
          cap: true, bg: '#FFFFFF', hl: '#D9F950', kind: 'music', tag: nick,
          m: { bg: '#FFFFFF', hl: '#D9F950', t2: 'MY TENSION', sub: rawNick + '님의 월별 텐션 곡선', tag: rawNick, curve: cn, items: [{ l: '평균 텐션', v: avg.toFixed(1) + ' / 10점' }] },
          title: '2026<br><span>MY TENSION</span>', sub: nick + '님의 월별 텐션 곡선',
          body: '<div style="background:#FAF8F2;border:2px solid #161616;border-radius:14px;padding:10px"><svg viewBox="0 0 ' + W + ' ' + H + '" width="100%"><path d="' + path + '" fill="none" stroke="#161616" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>' + dots + '</svg>'
            + '<div style="display:flex;justify-content:space-between;font-size:10px;font-weight:800;color:#777;margin-top:2px"><span>JAN</span><span>JUN</span><span>DEC</span></div></div>'
            + '<div class="qa" style="animation-delay:.5s"><div class="ql">평균 텐션</div><div class="qv">' + avg.toFixed(1) + ' / 10점</div></div>'
        }), card: LAST
      });
    }

    // 월별 기억: 사진이 있는 달은 한 장씩, 메모만 있는 달은 한 슬라이드에 모아서
    var memoOnly = [], mi = 0;
    state.months.forEach(function (m) {
      var memo = (m.memo || '').trim();
      if (!m.photo) { if (memo) memoOnly.push(m); return; }
      mi++;
      S.push({ key: 'month' + m.month, theme: mi % 2 ? 'paper' : 'sky', dur: 4800,
        html: lines([mk(m.month + '월') + '의 기억'])
          + '<div style="width:100%;max-width:320px;margin-top:18px;position:relative">'
          + '<div class="rp-card" style="padding:10px;max-width:320px;animation-delay:.5s"><i class="tape"></i><div style="position:relative">' + imgTag(m.photo)
          + '<div style="position:absolute;left:-12px;bottom:-26px;transform:rotate(-4deg)">' + D(window.Doodle ? Doodle.cycle(mi) : 'wave', 92) + '</div></div>'
          + (m.photo.caption ? '<div style="font-size:12px;font-weight:700;color:#555;margin:0 2px 4px 80px;min-height:26px">“' + esc(m.photo.caption) + '”</div>' : '<div style="height:22px"></div>') + '</div>'
          + (memo ? '<div class="rp-sub" style="opacity:1;animation:none;font-size:18px;font-weight:700">' + esc(memo) + '</div>' : '')
          + '</div>' });
    });
    if (memoOnly.length) {
      var shown = memoOnly.slice(0, 6);
      S.push({ key: 'memos', theme: 'lime', dur: 3000 + shown.length * 900, html: lines(['달마다 남긴 ' + mk('한 줄', '#fff')])
        + shown.map(function (m, i) { return '<div class="rp-quote" style="animation-delay:' + (0.6 + i * 0.45) + 's"><b>' + m.month + '월</b> ' + esc(m.memo) + '</div>'; }).join('') });
    }

    // 챕터 카드 (작성한 챕터만, 카드는 이미지 저장 가능)
    var ci = 0;
    SECTIONS_SCHEMA.forEach(function (sec) {
      if (typeof isSectionFilled === 'function' && !isSectionFilled(sec)) return;
      var st = state.sections[sec.id], meta = getSectionDisplayMeta(sec, st);
      var th = CARDS[ci % CARDS.length];
      var theme = ORDER[ci % ORDER.length]; ci++;
      var items = meta.items.filter(function (it) { return (it.answer || '').trim(); }).slice(0, 4);
      var chars = items.reduce(function (a, it) { return a + it.answer.length; }, 0);
      var photo = (st.photos || [])[0];
      S.push({
        key: 'sec_' + sec.id, save: sec.shortTitle, dur: Math.min(9500, 5200 + chars * 35), theme: theme,
        html: cardHtml({
          cap: true, bg: th.bg, hl: th.hl, kind: window.Doodle ? Doodle.kindFor(sec.id) : 'wave', tag: 'CHAPTER ' + esc(sec.num),
          m: { bg: th.bg, hl: th.hl, t2: sec.isCustom ? meta.title : 'MY ' + (sec.shortTitle || '').toUpperCase(), sub: (sec.isCustom ? '' : meta.title + ' · ') + (state.nickname || '익명의 갓생러'), tag: 'CHAPTER ' + sec.num, photo: photo || null,
            items: items.map(function (it) { return { l: it.label.replace(/^Q[0-9]+[.][ ]*/, ''), v: it.answer }; }) },
          title: sec.isCustom ? '2026<br><span>' + esc(meta.title) + '</span>' : '2026<br><span>MY ' + esc((sec.shortTitle || '').toUpperCase()) + '</span>', sub: (sec.isCustom ? '' : esc(meta.title) + ' · ') + nick,
          body: (photo ? imgTag(photo) : '') + items.map(function (it, i) {
            return '<div class="qa" style="animation-delay:' + (0.5 + i * 0.4) + 's"><div class="ql">' + esc(it.label.replace(/^Q\d+\.\s*/, '')) + '</div><div class="qv">' + esc(it.answer) + '</div></div>';
          }).join('')
        }), card: LAST
      });
    });

    // 친구 댓글
    var allC = [];
    state.months.forEach(function (m) { (m.comments || []).forEach(function (c) { allC.push(c); }); });
    Object.keys(state.sections).forEach(function (k) { ((state.sections[k] || {}).comments || []).forEach(function (c) { allC.push(c); }); });
    if (allC.length) {
      var recent = allC.slice(-3);
      S.push({ key: 'comments', theme: 'pink', doodle: 'wave', dur: 5200, html: lines(['친구들이 남긴 말', mk(allC.length + '개', '#D9F950') + '가 도착했어요'])
        + recent.map(function (c, i) { return '<div class="rp-quote" style="animation-delay:' + (0.9 + i * 0.4) + 's"><b>@' + esc(c.author) + '</b> ' + esc(c.text) + '</div>'; }).join('') });
    }
    var stampKeys = Object.keys(state.stamps || {}).filter(function (k) { return state.stamps[k] > 0; });
    if (stampKeys.length) {
      S.push({ key: 'stamps', theme: 'sky', doodle: 'fan', dur: 4600, html: lines(['받은 ' + mk('도장', '#fff')])
        + '<div class="rp-chips">' + stampKeys.map(function (k, i) { return '<span class="rp-chip" style="animation-delay:' + (0.6 + i * 0.25) + 's">' + esc(k) + ' × ' + state.stamps[k] + '</span>'; }).join('') + '</div>' });
    }

    // 마지막 요약 카드
    var secList = SECTIONS_SCHEMA.filter(function (sec) { return typeof isSectionFilled === 'function' ? isSectionFilled(sec) : false; });
    S.push({
      key: 'final', save: 'recap', final: true, dur: 0, theme: 'lime',
      html: cardHtml({
        cap: true, bg: '#FFFFFF', hl: '#FFB8D2', kind: 'star', tag: String((new Date()).getFullYear()), dh: 110,
        m: { bg: '#FFFFFF', hl: '#FFB8D2', t2: 'MY RECAP', sub: (state.nickname || '익명의 갓생러') + '님의 한 해', tag: String((new Date()).getFullYear()),
          items: (avg !== null ? [{ l: '평균 텐션', v: avg.toFixed(1) + ' / 10점' }] : []).concat([{ l: '기록한 챕터', v: secList.length ? secList.map(function (x) { return x.shortTitle; }).join(' · ') : '아직 없어요' }]) },
        title: '2026<br><span>MY RECAP</span>', sub: nick + '님의 한 해',
        body: (avg !== null ? '<div class="qa" style="animation-delay:.4s"><div class="ql">평균 텐션</div><div class="qv">' + avg.toFixed(1) + ' / 10점</div></div>' : '')
          + '<div class="qa" style="animation-delay:.8s"><div class="ql">기록한 챕터</div><div class="qv">' + (secList.length ? secList.map(function (x) { return esc(x.shortTitle); }).join(' · ') : '아직 없어요') + '</div></div>'
      }), card: LAST
    });
    return S;
  }

  /* ---------- 플레이어 ---------- */
  var root, slides, idx, raf, t0, paused, holdTimer, held, pausedAt;

  var PALETTE = { paper: '#F7F5EE', pink: '#FF4D8D', lime: '#D9F950', sky: '#9BE7F0', ink: '#161616' };
  function shapesFor(i, theme) {
    var cols = ['#FF4D8D', '#D9F950', '#9BE7F0', '#FFF4C2'].filter(function (c) { return c !== PALETTE[theme]; });
    var sets = [
      ['top:96px;right:-34px;width:120px;height:120px', 'bottom:150px;left:-40px;width:110px;height:110px', 'top:38%;left:14px;width:38px;height:38px'],
      ['top:110px;left:-30px;width:100px;height:100px', 'top:44%;right:-24px;width:84px;height:84px', 'bottom:170px;right:22px;width:44px;height:44px'],
      ['bottom:160px;right:-36px;width:124px;height:124px', 'top:100px;left:20px;width:46px;height:46px', 'top:46%;left:-30px;width:90px;height:90px']
    ];
    var set = sets[i % sets.length];
    var html = set.map(function (st, k) { return '<div class="rp-sticker s' + (k + 1) + '" style="' + st + ';background:' + cols[k % cols.length] + '"></div>'; }).join('');
    html += '<span class="rp-star" style="top:19%;left:12%">✦</span><span class="rp-star" style="top:64%;right:10%;animation-delay:-1s">✦</span><span class="rp-star" style="top:34%;right:16%;animation-delay:-1.7s;font-size:16px">✦</span>';
    return html;
  }

  function render() {
    var s = slides[idx];
    var theme = s.theme || ORDER[idx % ORDER.length];
    var th = THEMES[theme];
    root.className = 'rp fg-' + th.fg + ' acc-' + th.acc;
    root.querySelector('.rp-bg').className = 'rp-bg t-' + theme;
    root.querySelector('.rp-deco').innerHTML = shapesFor(idx, theme);
    var stage = root.querySelector('.rp-stage');
    stage.className = 'rp-stage' + '';
    stage.innerHTML = s.html;
    // 진행 바
    root.querySelectorAll('.rp-bar > i').forEach(function (el, i) { el.style.width = i < idx ? '100%' : '0'; });
    // 액션 버튼
    var act = root.querySelector('.rp-actions'); act.innerHTML = '';
    if (s.save) {
      var b = document.createElement('button'); b.className = 'rp-btn'; b.textContent = '⬇️ 이 카드 이미지로 저장';
      b.onclick = function (e) { e.stopPropagation(); saveCard(b, s); };
      act.appendChild(b);
    }
    if (s.final) {
      var share = document.createElement('button'); share.className = 'rp-btn p'; share.textContent = '🔗 링크 공유';
      share.onclick = function (e) { e.stopPropagation(); if (typeof saveAndShareRecap === 'function') saveAndShareRecap(); };
      var again = document.createElement('button'); again.className = 'rp-btn w'; again.textContent = '↻ 다시 보기';
      again.onclick = function (e) { e.stopPropagation(); go(0); };
      var close = document.createElement('button'); close.className = 'rp-btn w'; close.textContent = '닫기';
      close.onclick = function (e) { e.stopPropagation(); closePlayer(); };
      act.appendChild(share); act.appendChild(again); act.appendChild(close);
      window.track && track('player_finish');
    }
    // 숫자 카운트업
    var big = root.querySelector('[data-count]');
    if (big) {
      var target = parseFloat(big.getAttribute('data-count')), small = big.querySelector('small'), t = performance.now();
      var step = function (now) {
        var p = Math.min(1, (now - t - 450) / 900); if (p < 0) { requestAnimationFrame(step); return; }
        var v = target * (1 - Math.pow(1 - p, 3));
        big.firstChild.nodeValue = v.toFixed(1);
        if (p < 1 && root && root.contains(big)) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    }
    // 타이머 시작
    cancelAnimationFrame(raf);
    t0 = performance.now(); pausedAt = 0;
    if (s.dur) raf = requestAnimationFrame(tick);
  }

  function tick(now) {
    var s = slides[idx];
    if (!s || !s.dur) return;
    if (!paused) {
      var p = Math.min(1, (now - t0) / s.dur);
      var bar = root.querySelectorAll('.rp-bar > i')[idx];
      if (bar) bar.style.width = (p * 100) + '%';
      if (p >= 1) { next(); return; }
    } else {
      t0 += (now - (tick.last || now));   // 일시정지 시간만큼 보정
    }
    tick.last = now;
    raf = requestAnimationFrame(tick);
  }

  function go(i) { idx = Math.max(0, Math.min(slides.length - 1, i)); render(); }
  function next() { if (idx < slides.length - 1) go(idx + 1); }
  function prev() { go(idx > 0 ? idx - 1 : 0); }

  /* ---------- 카드 이미지 저장: 1080×1920 캔버스에 직접 그림 (폰트·정렬이 기기마다 흔들리지 않게) ---------- */
  var FF = '"Pretendard Variable",Pretendard,-apple-system,"Apple SD Gothic Neo",sans-serif';
  var MONO = '"IBM Plex Mono",ui-monospace,"Pretendard Variable",Pretendard,sans-serif';
  var CW = 1080, CH = 1920, KX = CW / 390, KY = CH / 844;
  var INKC = '#161616';

  function rr(c, x, y, w, h, r) {
    c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath();
  }
  // 단어 단위 줄바꿈(한글은 어절 단위). 한 단어가 너무 길 때만 글자 단위로 자름
  function wrapText(c, text, maxW) {
    var out = [], NL = String.fromCharCode(10);
    String(text || '').split(NL).forEach(function (para) {
      var words = para.split(' '), line = '';
      words.forEach(function (w) {
        var t = line ? line + ' ' + w : w;
        if (c.measureText(t).width <= maxW) { line = t; return; }
        if (line) { out.push(line); line = ''; }
        if (c.measureText(w).width <= maxW) { line = w; return; }
        var cur = '';
        for (var i = 0; i < w.length; i++) {
          var t2 = cur + w.charAt(i);
          if (c.measureText(t2).width > maxW && cur) { out.push(cur); cur = w.charAt(i); } else cur = t2;
        }
        line = cur;
      });
      out.push(line);
    });
    return out;
  }
  function loadImg(src) {
    return new Promise(function (res) { var i = new Image(); i.onload = function () { res(i); }; i.onerror = function () { res(null); }; i.src = src; });
  }
  function star4(c, x, y, r) {
    c.beginPath(); c.moveTo(x, y - r); c.quadraticCurveTo(x, y, x + r, y); c.quadraticCurveTo(x, y, x, y + r); c.quadraticCurveTo(x, y, x - r, y); c.quadraticCurveTo(x, y, x, y - r); c.closePath(); c.fill();
  }

  function drawBg(c, theme, i) {
    c.fillStyle = PALETTE[theme] || '#F7F5EE'; c.fillRect(0, 0, CW, CH);
    var dark = theme === 'ink' || theme === 'pink';
    c.strokeStyle = dark ? 'rgba(255,255,255,.09)' : 'rgba(22,22,22,.07)'; c.lineWidth = 2;
    var g = 22 * KX * 0.8, x, y;
    for (x = 0; x <= CW; x += g) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, CH); c.stroke(); }
    for (y = 0; y <= CH; y += g) { c.beginPath(); c.moveTo(0, y); c.lineTo(CW, y); c.stroke(); }
    var cols = ['#FF4D8D', '#D9F950', '#9BE7F0', '#FFF4C2'].filter(function (cc) { return cc !== PALETTE[theme]; });
    // shapesFor 와 같은 배치 (top/left/right/bottom: px, 크기: px)
    var sets = [
      [{ t: 96, r: -34, w: 120 }, { b: 150, l: -40, w: 110 }, { tp: .38, l: 14, w: 38 }],
      [{ t: 110, l: -30, w: 100 }, { tp: .44, r: -24, w: 84 }, { b: 170, r: 22, w: 44 }],
      [{ b: 160, r: -36, w: 124 }, { t: 100, l: 20, w: 46 }, { tp: .46, l: -30, w: 90 }]
    ][i % 3];
    sets.forEach(function (s, k) {
      var w = s.w * KX, px = s.l !== undefined ? s.l * KX : CW - s.r * KX - w;
      var py = s.t !== undefined ? s.t * KY : (s.tp !== undefined ? s.tp * CH : CH - s.b * KY - w);
      c.save();
      c.translate(px + w / 2, py + w / 2);
      if (k === 2) c.rotate(12 * Math.PI / 180);
      c.fillStyle = INKC;
      if (k === 2) { rr(c, -w / 2 + 11, -w / 2 + 11, w, w, 18 * KX); c.fill(); } else { c.beginPath(); c.arc(11, 11, w / 2, 0, 7); c.fill(); }
      c.fillStyle = cols[k % cols.length]; c.strokeStyle = INKC; c.lineWidth = 7;
      if (k === 2) { rr(c, -w / 2, -w / 2, w, w, 18 * KX); } else { c.beginPath(); c.arc(0, 0, w / 2, 0, 7); }
      c.fill(); c.stroke(); c.restore();
    });
    c.fillStyle = dark && theme === 'ink' ? '#D9F950' : INKC;
    star4(c, CW * .12 + 30, CH * .19, 30); star4(c, CW * .9 - 30, CH * .64, 30); star4(c, CW * .84, CH * .34, 20);
  }

  // 카드 레이아웃: draw=false 면 높이만 계산
  function layoutCard(c, m, f, X, Y, draw, imgs) {
    var W = 900, pad = 58 * f, ix = X + pad, iw = W - pad * 2, y = Y + pad;
    c.textBaseline = 'middle'; c.textAlign = 'left';
    function text(t, x, yy, font, color) { if (!draw) return; c.font = font; c.fillStyle = color; c.fillText(t, x, yy); }
    // 제목
    var ts = 92 * f, lh = ts * 1.08;
    text('2026', ix, y + lh / 2, '800 ' + ts + 'px ' + FF, INKC);
    y += lh;
    c.font = '800 ' + ts + 'px ' + FF;
    var t2w = c.measureText(m.t2).width;
    if (draw) { c.fillStyle = m.hl; c.fillRect(ix - 8 * f, y + lh * .56, Math.min(t2w, iw) + 16 * f, lh * .44); }
    var t2lines = [m.t2];
    if (t2w > iw) { c.font = '800 ' + ts + 'px ' + FF; t2lines = wrapText(c, m.t2, iw); }
    t2lines.forEach(function (l) { text(l, ix, y + lh / 2, '800 ' + ts + 'px ' + FF, INKC); y += lh; });
    y += 14 * f;
    // 서브 알약
    var ss = 30 * f; c.font = '700 ' + ss + 'px ' + FF;
    var sw = Math.min(iw, c.measureText(m.sub).width + 70 * f), sh = ss * 2.2;
    if (draw) { rr(c, ix, y, sw, sh, sh / 2); c.fillStyle = '#fff'; c.fill(); c.strokeStyle = INKC; c.lineWidth = 4.5; c.stroke(); }
    text(m.sub, ix + 35 * f, y + sh / 2, '700 ' + ss + 'px ' + FF, INKC);
    y += sh + 34 * f;
    // 사진
    if (imgs.photo) {
      var ph = iw * 10 / 16;
      if (draw) {
        var im = imgs.photo, p = m.photo || {};
        c.save(); rr(c, ix, y, iw, ph, 34 * f); c.clip(); c.fillStyle = INKC; c.fillRect(ix, y, iw, ph);
        var fx = (p.x == null ? 50 : p.x) / 100, fy = (p.y == null ? 50 : p.y) / 100, z = (p.scale || 100) / 100;
        c.translate(ix + fx * iw, y + fy * ph); c.scale(z, z); c.translate(-(ix + fx * iw), -(y + fy * ph));
        var r = p.fit === 'contain' ? Math.min(iw / im.width, ph / im.height) : Math.max(iw / im.width, ph / im.height);
        var dw = im.width * r, dh = im.height * r;
        c.drawImage(im, ix + (iw - dw) * fx, y + (ph - dh) * fy, dw, dh);
        c.restore();
        c.strokeStyle = INKC; c.lineWidth = 5.5; rr(c, ix, y, iw, ph, 34 * f); c.stroke();
      }
      y += ph + 18 * f;
    }
    // 텐션 곡선
    if (m.curve) {
      var bh = 330 * f;
      if (draw) {
        rr(c, ix, y, iw, bh, 34 * f); c.fillStyle = '#FAF8F2'; c.fill(); c.strokeStyle = INKC; c.lineWidth = 5.5; c.stroke();
        var gx = ix + 40 * f, gy = y + 36 * f, gw = iw - 80 * f, gh = bh - 110 * f;
        c.beginPath();
        m.curve.forEach(function (q, k) { var px = gx + gw * q[0], py = gy + gh * q[1]; if (k) c.lineTo(px, py); else c.moveTo(px, py); });
        c.strokeStyle = INKC; c.lineWidth = 10; c.lineCap = 'round'; c.lineJoin = 'round'; c.stroke();
        m.curve.forEach(function (q) { c.beginPath(); c.arc(gx + gw * q[0], gy + gh * q[1], 13 * f, 0, 7); c.fillStyle = '#FF4D8D'; c.fill(); c.lineWidth = 5; c.stroke(); });
        c.font = '800 ' + 26 * f + 'px ' + FF; c.fillStyle = '#777'; c.textAlign = 'left'; c.fillText('JAN', ix + 40 * f, y + bh - 36 * f);
        c.textAlign = 'center'; c.fillText('JUN', ix + iw / 2, y + bh - 36 * f); c.textAlign = 'right'; c.fillText('DEC', ix + iw - 40 * f, y + bh - 36 * f); c.textAlign = 'left';
      }
      y += bh + 6 * f;
    }
    // 질문/답
    var ls = 30 * f, vs = 44 * f, vlh = vs * 1.45;
    m.items.forEach(function (it) {
      y += 30 * f;
      text(it.l, ix, y + ls * .7, '700 ' + ls + 'px ' + FF, '#777');
      y += ls * 1.6;
      c.font = '700 ' + vs + 'px ' + FF;
      wrapText(c, it.v, iw).forEach(function (ln) { text(ln, ix, y + vlh / 2, '700 ' + vs + 'px ' + FF, INKC); y += vlh; });
    });
    // 하단 브랜드
    y += 46 * f;
    if (draw) { c.strokeStyle = 'rgba(22,22,22,.4)'; c.lineWidth = 4; c.setLineDash([16 * f, 12 * f]); c.beginPath(); c.moveTo(ix, y); c.lineTo(ix + iw, y); c.stroke(); c.setLineDash([]); }
    y += 56 * f;
    if (draw) {
      c.font = '800 ' + 28 * f + 'px ' + MONO; c.fillStyle = INKC; c.textAlign = 'left'; c.fillText('2026 RECAP WITH FRIENDS', ix, y);
      c.textAlign = 'right'; c.fillText(m.tag, ix + iw, y); c.textAlign = 'left';
    }
    y += 40 * f + pad - 20 * f;
    return y - Y;
  }

  async function renderCardCanvas(s, idx) {
    var m = s.card;
    try { if (document.fonts && document.fonts.load) { await Promise.all([document.fonts.load('800 40px "Pretendard Variable"'), document.fonts.load('700 30px "Pretendard Variable"'), document.fonts.load('800 28px "IBM Plex Mono"')]); await document.fonts.ready; } } catch (e) {}
    var canvas = document.createElement('canvas'); canvas.width = CW; canvas.height = CH;
    var c = canvas.getContext('2d');
    var imgs = { photo: m.photo && m.photo.dataUrl ? await loadImg(m.photo.dataUrl) : null };
    drawBg(c, s.theme || 'paper', idx);
    var f = 1, H = layoutCard(c, m, f, 90, 0, false, imgs);
    while (H > 1500 && f > 0.6) { f -= 0.05; H = layoutCard(c, m, f, 90, 0, false, imgs); }
    var Y = Math.max(150, (CH - H) / 2 - 20), X = 90, W = 900;
    // 그림자 + 카드
    rr(c, X + 16, Y + 16, W, H, 56); c.fillStyle = INKC; c.fill();
    rr(c, X, Y, W, H, 56); c.fillStyle = m.bg || '#fff'; c.fill(); c.strokeStyle = INKC; c.lineWidth = 7; c.stroke();
    c.save(); c.translate(X + W / 2, Y); c.rotate(-2 * Math.PI / 180); c.fillStyle = 'rgba(217,249,80,.9)'; c.fillRect(-100, -30, 200, 54); c.strokeStyle = 'rgba(22,22,22,.5)'; c.lineWidth = 3; c.strokeRect(-100, -30, 200, 54); c.restore();
    layoutCard(c, m, f, X, Y, true, imgs);
    // 상단 라벨
    c.font = '800 34px ' + MONO; c.textBaseline = 'middle'; c.textAlign = 'center';
    var lw = c.measureText('2026 RECAP').width + 56; rr(c, CW / 2 - lw / 2, 80, lw, 62, 31); c.fillStyle = INKC; c.fill();
    c.fillStyle = '#D9F950'; c.fillText('2026 RECAP', CW / 2, 112);
    return canvas;
  }

  async function saveCard(btn, s) {
    var old = btn.textContent; btn.disabled = true; btn.textContent = '⏳ 만드는 중...'; paused = true;
    try {
      var canvas = await renderCardCanvas(s, idx);
      var blob = await new Promise(function (r) { canvas.toBlob(r, 'image/png'); });
      if (!blob) throw new Error('blob');
      var name = '2026-recap-' + s.save + '.png';
      var file = new File([blob], name, { type: 'image/png' });
      window.track && track('card_save');
      try {
        if (navigator.canShare && navigator.canShare({ files: [file] })) { await navigator.share({ files: [file], title: '2026 RECAP' }); btn.disabled = false; btn.textContent = old; paused = false; return; }
      } catch (e) { if (e && e.name === 'AbortError') { btn.disabled = false; btn.textContent = old; paused = false; return; } }
      var url = URL.createObjectURL(blob), a = document.createElement('a');
      a.href = url; a.download = name; document.body.appendChild(a); a.click(); a.remove();
      setTimeout(function () { URL.revokeObjectURL(url); }, 4000);
      if (typeof showToast === 'function') showToast('이미지가 저장됐어요! (1080×1920)');
    } catch (e) {
      if (typeof showToast === 'function') showToast('이미지 저장에 실패했어요. 화면 캡처로 저장해 주세요 🙏');
    }
    btn.disabled = false; btn.textContent = old; paused = false;
  }

  function closePlayer() {
    cancelAnimationFrame(raf);
    document.removeEventListener('keydown', onKey);
    if (root) { root.remove(); root = null; }
    document.body.style.overflow = '';
  }
  function onKey(e) { if (e.key === 'Escape') closePlayer(); else if (e.key === 'ArrowRight') next(); else if (e.key === 'ArrowLeft') prev(); }

  window.playRecapMovie = function () {
    injectCss();
    if (root) closePlayer();
    slides = buildSlides(); idx = 0; paused = false;
    root = document.createElement('div'); root.className = 'rp';
    root.innerHTML = '<div class="rp-bg"></div><div class="rp-deco"></div>'
      + '<div class="rp-bars">' + slides.map(function () { return '<span class="rp-bar"><i></i></span>'; }).join('') + '</div>'
      + '<div class="rp-top"><b>2026 RECAP</b><button class="rp-x" aria-label="닫기">✕</button></div>'
      + '<div class="rp-stage"></div><div class="rp-tap l"></div><div class="rp-tap r"></div><div class="rp-actions"></div>'
      + '<div class="rp-hint">탭: 다음/이전 · 길게 누르면 일시정지</div>';
    document.body.appendChild(root); document.body.style.overflow = 'hidden';
    root.querySelector('.rp-x').onclick = closePlayer;
    var down = function (e) { held = false; clearTimeout(holdTimer); holdTimer = setTimeout(function () { held = true; paused = true; }, 220); };
    var up = function (dir) { return function (e) { clearTimeout(holdTimer); if (held) { paused = false; held = false; return; } dir(); }; };
    var l = root.querySelector('.rp-tap.l'), r = root.querySelector('.rp-tap.r');
    l.addEventListener('pointerdown', down); r.addEventListener('pointerdown', down);
    l.addEventListener('pointerup', up(prev)); r.addEventListener('pointerup', up(next));
    l.addEventListener('pointerleave', function () { clearTimeout(holdTimer); if (held) { paused = false; held = false; } });
    r.addEventListener('pointerleave', function () { clearTimeout(holdTimer); if (held) { paused = false; held = false; } });
    document.addEventListener('keydown', onKey);
    window.track && track('player_open');
    render();
  };
})();
