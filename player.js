/* 🎬 리캡 영상 플레이어 — 풀스크린 스토리형(자동 재생 · 탭 이동 · 길게 누르면 일시정지)
   두 가지 스타일: 📔 다이어리(종이 질감 + 압정·테이프·스티커) / 🃏 카드(단색 배경 + 깔끔한 카드)
   작성한 항목만 슬라이드가 되고, 카드형 슬라이드는 1080×1920 이미지로 저장할 수 있어요. */
(function () {
  'use strict';

  var FF = '"Pretendard Variable",Pretendard,-apple-system,"Apple SD Gothic Neo",sans-serif';
  var MONO = '"IBM Plex Mono",ui-monospace,"Pretendard Variable",Pretendard,sans-serif';
  var HAND = '"MemomentKkukkukk","Pretendard Variable",Pretendard,cursive';
  var INKC = '#161616';
  var PALETTE = { paper: '#F1ECDF', pink: '#FF5C97', lime: '#D8EE6B', sky: '#A8DDE6', ink: '#1E1E1E' };
  var THEMES = {
    paper: { fg: 'dark', acc: 'pink' }, pink: { fg: 'light', acc: 'lime' }, lime: { fg: 'dark', acc: 'pink' },
    sky: { fg: 'dark', acc: 'pink' }, ink: { fg: 'light', acc: 'lime' }
  };
  var MONTH_THEMES = ['paper', 'sky', 'lime', 'pink'];
  var CARD_THEMES = ['sky', 'pink', 'lime', 'ink'];
  var HLS = ['#FFB8D2', '#D9F950', '#9BE7F0', '#FFE16B'];

  /* ---------- 스타일 선택 (다이어리 / 카드) ---------- */
  function getStyle() { try { return localStorage.getItem('r26_rstyle') === 'diary' ? 'diary' : 'card'; } catch (e) { return 'card'; } }
  function setStyle(v) { try { localStorage.setItem('r26_rstyle', v); } catch (e) {} if (typeof window.updateStyleBtns === 'function') window.updateStyleBtns(); }
  var STY = getStyle();
  window.getRecapStyle = getStyle;
  window.setRecapStyle = function (v) { STY = v === 'card' ? 'card' : 'diary'; setStyle(STY); };

  /* ---------- 손그림 스티커 (SVG) ---------- */
  var NS = ' xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"';
  var SK = ' stroke="#fff" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"';   // 스티커 느낌의 흰 테두리
  var STK = {
    star: '<svg' + NS + '><path d="M50 7 L62 36 L93 38 L69 58 L78 90 L50 72 L22 91 L31 58 L7 38 L38 36 Z" fill="#FFD84D"' + SK + '/></svg>',
    heart: '<svg' + NS + '><path d="M50 86 C20 62 8 44 14 28 C20 12 42 12 50 30 C58 12 80 12 86 28 C92 44 80 62 50 86 Z" fill="#FF7AA8"' + SK + '/><path d="M26 30 C30 24 36 22 40 24" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/></svg>',
    sparkle: '<svg' + NS + '><path d="M50 6 C52 34 66 48 94 50 C66 52 52 66 50 94 C48 66 34 52 6 50 C34 48 48 34 50 6 Z" fill="#9BE7F0"' + SK + '/></svg>',
    smile: '<svg' + NS + '><circle cx="50" cy="50" r="40" fill="#FFE66B"' + SK + '/><circle cx="36" cy="42" r="4.5" fill="#3a2f20"/><circle cx="64" cy="42" r="4.5" fill="#3a2f20"/><path d="M33 58 Q50 76 67 58" fill="none" stroke="#3a2f20" stroke-width="4.5" stroke-linecap="round"/><ellipse cx="27" cy="56" rx="6" ry="4" fill="#FF9DB8"/><ellipse cx="73" cy="56" rx="6" ry="4" fill="#FF9DB8"/></svg>',
    flower: '<svg' + NS + '><g fill="#FFB8D2"' + SK + '><circle cx="50" cy="24" r="16"/><circle cx="76" cy="43" r="16"/><circle cx="66" cy="74" r="16"/><circle cx="34" cy="74" r="16"/><circle cx="24" cy="43" r="16"/></g><circle cx="50" cy="52" r="13" fill="#FFE66B"' + SK + '/></svg>',
    cloud: '<svg' + NS + '><path d="M26 74 C8 74 6 48 26 46 C26 26 52 20 63 37 C82 31 96 50 84 67 C82 74 78 74 74 74 Z" fill="#BFE6FF"' + SK + '/></svg>',
    sun: '<svg' + NS + '><g stroke="#FFB84D" stroke-width="8" stroke-linecap="round"><path d="M50 6V18M50 82V94M6 50H18M82 50H94M19 19L27 27M73 73L81 81M81 19L73 27M19 81L27 73"/></g><circle cx="50" cy="50" r="24" fill="#FFC857"' + SK + '/></svg>',
    moon: '<svg' + NS + '><path d="M62 10 C34 14 20 40 30 64 C40 88 72 92 90 72 C66 74 50 54 62 10 Z" fill="#FFE27A"' + SK + '/></svg>',
    note: '<svg' + NS + '><path d="M38 74 V22 L78 14 V62" fill="none" stroke="#8E7CFF" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="29" cy="76" rx="14" ry="11" fill="#8E7CFF"/><ellipse cx="69" cy="64" rx="14" ry="11" fill="#8E7CFF"/></svg>',
    leaf: '<svg' + NS + '><path d="M14 84 C10 40 40 12 88 14 C90 60 60 90 14 84 Z" fill="#7ED6A0"' + SK + '/><path d="M20 80 C36 58 52 42 74 28" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/></svg>',
    bolt: '<svg' + NS + '><path d="M58 6 L20 56 H46 L38 94 L80 40 H54 Z" fill="#FFD84D"' + SK + '/></svg>',
    squiggle: '<svg' + NS + '><path d="M6 52 Q18 22 30 52 T54 52 T78 52 T94 44" fill="none" stroke="#FF5C97" stroke-width="8" stroke-linecap="round"/></svg>',
    scribble: '<svg' + NS + '><path d="M18 58 C8 30 48 8 80 24 C98 38 92 70 54 80 C28 86 12 72 18 48" fill="none" stroke="#8E7CFF" stroke-width="7" stroke-linecap="round"/></svg>'
  };
  // 다이어리 스티커 배치 (390×844 화면 기준 px, 가장자리 쪽으로 — 슬라이드마다 다른 조합)
  window.RECAP_STK = STK;
  var DECO = [
    [{ k: 'star', l: -8, t: 96, w: 58, rot: -14 }, { k: 'heart', r: -6, t: 130, w: 50, rot: 12 }, { k: 'smile', l: -6, b: 142, w: 56, rot: -8 }, { k: 'sparkle', r: 8, b: 170, w: 38, rot: 0 }],
    [{ k: 'flower', r: -10, t: 94, w: 62, rot: 10 }, { k: 'cloud', l: -10, t: 140, w: 66, rot: -6 }, { k: 'scribble', l: -4, b: 146, w: 70, rot: -6 }, { k: 'star', r: -4, b: 150, w: 46, rot: 16 }],
    [{ k: 'sun', l: -10, t: 92, w: 62, rot: -8 }, { k: 'leaf', r: -8, t: 124, w: 54, rot: 14 }, { k: 'squiggle', l: 10, b: 138, w: 70, rot: -4 }, { k: 'heart', r: -4, b: 162, w: 48, rot: 10 }],
    [{ k: 'moon', r: -6, t: 92, w: 56, rot: 12 }, { k: 'sparkle', l: 4, t: 130, w: 40, rot: 0 }, { k: 'note', l: -4, b: 150, w: 56, rot: -10 }, { k: 'smile', r: -8, b: 146, w: 56, rot: 8 }],
    [{ k: 'bolt', l: -2, t: 96, w: 48, rot: -12 }, { k: 'cloud', r: -12, t: 118, w: 70, rot: 8 }, { k: 'flower', l: -10, b: 140, w: 58, rot: 6 }, { k: 'moon', r: 2, b: 166, w: 46, rot: -10 }],
    [{ k: 'note', r: -2, t: 96, w: 54, rot: 10 }, { k: 'leaf', l: -8, t: 126, w: 52, rot: -16 }, { k: 'sun', r: -10, b: 142, w: 60, rot: 6 }, { k: 'star', l: 2, b: 166, w: 44, rot: -8 }]
  ];
  // 카드 스타일의 도형 (멜론처럼 큼직하고 반투명, 카드 뒤/가장자리에만)
  var SHP = {
    circle: '<svg' + NS + '><circle cx="50" cy="50" r="48" fill="#FF8FB8" fill-opacity=".6"/></svg>',
    ring: '<svg' + NS + '><circle cx="50" cy="50" r="40" fill="none" stroke="#D9F950" stroke-opacity=".85" stroke-width="14"/></svg>',
    blob: '<svg' + NS + '><path d="M50 4 C78 2 98 26 94 54 C90 80 66 98 40 92 C14 86 2 62 10 38 C16 18 30 6 50 4 Z" fill="#7FD0DE" fill-opacity=".6"/></svg>',
    sparkle: '<svg' + NS + '><path d="M50 4 C52 34 66 48 96 50 C66 52 52 66 50 96 C48 66 34 52 4 50 C34 48 48 34 50 4 Z" fill="#FFD84D" fill-opacity=".8"/></svg>',
    plus: '<svg' + NS + '><path d="M38 6 H62 V38 H94 V62 H62 V94 H38 V62 H6 V38 H38 Z" fill="#FF7AA8" fill-opacity=".6"/></svg>',
    half: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 24 100 46"><path d="M4 70 A46 46 0 0 1 96 70 Z" fill="#D9F950" fill-opacity=".8"/></svg>'
  };
  // 카드 스타일 도형: 서로 겹치지 않게 가장자리에 하나씩, 카드 위에 반투명으로
  var CDECO = [
    [{ k: 'circle', l: 10, t: 54, w: 60, rot: 0 }, { k: 'sparkle', r: 14, t: 60, w: 44, rot: 0 }, { k: 'blob', l: 6, b: 96, w: 70, rot: 20 }, { k: 'ring', r: 8, b: 100, w: 64, rot: 0 }],
    [{ k: 'plus', l: 14, t: 58, w: 44, rot: 14 }, { k: 'half', r: 6, t: 60, w: 76, rot: 0 }, { k: 'circle', l: 10, b: 98, w: 56, rot: 0 }, { k: 'sparkle', r: 16, b: 100, w: 46, rot: 0 }],
    [{ k: 'blob', l: 8, t: 56, w: 64, rot: -20 }, { k: 'ring', r: 6, t: 58, w: 56, rot: 0 }, { k: 'sparkle', l: 16, b: 102, w: 44, rot: 0 }, { k: 'circle', r: 10, b: 96, w: 60, rot: 0 }]
  ];
  function decoSet(sty) { return sty === 'card' ? CDECO : DECO; }
  function decoLib(sty) { return sty === 'card' ? SHP : STK; }
  function decoHtml(i) {
    return decoSet(STY)[i % decoSet(STY).length].map(function (d, n) {
      var pos = (d.l !== undefined ? 'left:' + d.l + 'px;' : 'right:' + d.r + 'px;') + (d.t !== undefined ? 'top:' + d.t + 'px;' : 'bottom:' + d.b + 'px;');
      return '<div class="stk" style="' + pos + 'width:' + d.w + 'px;height:' + d.w + 'px;--r:' + (d.rot || 0) + 'deg;animation-delay:' + (0.15 + n * 0.12) + 's">' + decoLib(STY)[d.k] + '</div>';
    }).join('');
  }

  /* ---------- 종이 질감 (CSS 와 캔버스 저장이 같은 SVG 를 사용) ---------- */
  function grainSvg(px) {
    return "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 300 300' width='" + px + "' height='" + px + "'><filter id='g' x='0' y='0' width='100%' height='100%'><feTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='3' seed='5' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 .32  0 0 0 0 .27  0 0 0 0 .2  0 0 0 .5 0'/></filter><rect width='300' height='300' filter='url(#g)'/></svg>";
  }
  function fiberSvg(px) {
    return "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 600 600' width='" + px + "' height='" + px + "'><filter id='p' x='0' y='0' width='100%' height='100%'><feTurbulence type='fractalNoise' baseFrequency='.012 .018' numOctaves='4' seed='8' stitchTiles='stitch' result='n'/><feDiffuseLighting in='n' lighting-color='#fff' surfaceScale='2.4'><feDistantLight azimuth='225' elevation='56'/></feDiffuseLighting></filter><rect width='600' height='600' filter='url(#p)'/></svg>";
  }
  function svgUri(s) { return 'data:image/svg+xml,' + encodeURIComponent(s); }

  function buildCss() {
    var U_FIBER = 'url("' + svgUri(fiberSvg(600)) + '")', U_GRAIN = 'url("' + svgUri(grainSvg(300)) + '")';
    var c = [];
    c.push('@font-face{font-family:"MemomentKkukkukk";src:url("fonts/MemomentKkukkukk.woff2") format("woff2");font-display:swap}');
    c.push('.rp{position:fixed;inset:0;z-index:70;overflow:hidden;font-family:' + FF + ';user-select:none;-webkit-user-select:none;touch-action:manipulation;--fg:#161616;--acc:#FF4D8D;color:var(--fg)}');
    c.push('.rp *{box-sizing:border-box}');
    c.push('.rp,.rp *{word-break:keep-all;overflow-wrap:break-word;line-break:strict}');
    c.push('.rp-bg{position:absolute;inset:0;transition:background .45s;box-shadow:inset 0 0 140px rgba(0,0,0,.14)}');
    c.push('.rp-bg::before{content:"";position:absolute;inset:0;background-image:' + U_FIBER + ';background-size:600px 600px;mix-blend-mode:multiply;opacity:.5}');
    c.push('.rp-bg::after{content:"";position:absolute;inset:0;background-image:' + U_GRAIN + ';background-size:300px 300px;opacity:.55}');
    Object.keys(PALETTE).forEach(function (k) { c.push('.rp-bg.t-' + k + '{background-color:' + PALETTE[k] + '}'); });
    c.push('.rp.fg-light{--fg:#fff}.rp.fg-dark{--fg:#161616}');
    c.push('.rp.acc-pink{--acc:#FF4D8D}.rp.acc-lime{--acc:#D9F950}.rp.acc-ink{--acc:#161616}');
    // 스티커 레이어
    c.push('.rp-deco{position:absolute;inset:0;z-index:1;pointer-events:none;overflow:hidden}');
    c.push('.stk{position:absolute;opacity:0;filter:drop-shadow(2px 3px 2px rgba(0,0,0,.16));animation:rpStk .6s cubic-bezier(.2,1.3,.4,1) forwards}');
    c.push('.stk svg{width:100%;height:100%;display:block}');
    c.push('@keyframes rpStk{0%{opacity:0;transform:scale(.4) rotate(var(--r,0deg))}100%{opacity:1;transform:scale(1) rotate(var(--r,0deg))}}');
    // 진행바 / 상단
    c.push('.rp-bars{position:absolute;top:12px;left:12px;right:12px;display:flex;gap:4px;z-index:5}');
    c.push('.rp-bar{flex:1;height:4px;border-radius:100px;background:rgba(22,22,22,.18);overflow:hidden}.rp-bar>i{display:block;height:100%;width:0;background:#161616}');
    c.push('.rp.fg-light .rp-bar{background:rgba(255,255,255,.25)}.rp.fg-light .rp-bar>i{background:#fff}');
    c.push('.rp-top{position:absolute;top:26px;left:0;right:0;display:flex;align-items:center;justify-content:center;z-index:5;pointer-events:none}');
    c.push('.rp-top b{font-weight:700;font-size:12px;letter-spacing:.08em;padding:5px 12px;border-radius:100px;background:#161616;color:#D9F950;font-family:"IBM Plex Mono",monospace}');
    c.push('.rp-x{position:absolute;right:12px;top:-4px;width:40px;height:40px;border:0;background:none;color:var(--fg);font-size:26px;line-height:1;cursor:pointer;pointer-events:auto}');
    c.push('.rp-sty{position:absolute;left:12px;top:1px;pointer-events:auto;border:1.5px solid #161616;background:rgba(255,255,255,.88);color:#161616;border-radius:100px;font:inherit;font-weight:800;font-size:11px;padding:4px 10px;cursor:pointer}');
    c.push('.rp-stage{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:92px 24px 124px;text-align:center;z-index:2}');
    c.push('.st-diary .rp-stage{padding:92px 30px 124px}');
    c.push('.rp-tap{position:absolute;top:70px;bottom:110px;z-index:3}.rp-tap.l{left:0;width:32%}.rp-tap.r{right:0;width:68%}');
    // 텍스트 (기본 = 카드 스타일)
    c.push('.rp-h{font-size:34px;line-height:1.3;font-weight:800;margin:0;letter-spacing:-.01em}');
    c.push('.rp-line{display:block;opacity:0;transform:translateY(18px);animation:rpUp .7s ease forwards}');
    c.push('.rp-mk{background:linear-gradient(180deg,transparent 54%,var(--hl,#FFB8D2) 54%);padding:0 4px;color:#161616}');
    c.push('.rp-sub{font-size:16px;font-weight:500;opacity:0;margin-top:14px;line-height:1.6;animation:rpUp .7s ease .5s forwards}');
    c.push('.rp-big{font-size:104px;line-height:1;font-weight:800;color:var(--acc);margin:20px 0 6px;opacity:0;animation:rpPop .8s cubic-bezier(.2,1.4,.4,1) .45s forwards}');
    c.push('.rp-big small{font-size:26px;font-weight:800;color:var(--fg);margin-left:8px}');
    // 다이어리 스타일 글꼴
    c.push('.st-diary .rp-h{font-family:' + HAND + ';font-weight:400;font-size:44px;line-height:1.2;letter-spacing:0}');
    c.push('.st-diary .rp-sub{font-family:' + HAND + ';font-weight:400;font-size:22px}');
    c.push('.st-diary .rp-big{font-family:' + HAND + ';font-weight:400;font-size:128px}');
    c.push('.st-diary .rp-big small{font-family:' + HAND + ';font-weight:400;font-size:34px}');
    c.push('@keyframes rpUp{to{opacity:1;transform:none}}');
    c.push('@keyframes rpPop{0%{opacity:0;transform:scale(.5)}100%{opacity:1;transform:scale(1)}}');
    c.push('@keyframes rpPol{0%{opacity:0;transform:translateY(22px) rotate(var(--r,0deg)) scale(.94)}100%{opacity:1;transform:rotate(var(--r,0deg))}}');
    c.push('@keyframes rpSheet{0%{opacity:0;transform:translateY(24px) scale(.94)}100%{opacity:1;transform:scale(var(--k,1))}}');
    c.push('@keyframes rpScrap{0%{opacity:0;transform:translateY(14px) rotate(var(--r,0deg))}100%{opacity:1;transform:rotate(var(--r,0deg))}}');
    // 폴라로이드
    c.push('.pols{width:100%;margin:10px 0 2px;position:relative}');
    c.push('.pol{position:relative;background:#fff;padding:8px 8px 0;box-shadow:0 8px 18px rgba(0,0,0,.24),0 1px 2px rgba(0,0,0,.18);transform:rotate(var(--r,0deg));opacity:0;animation:rpPol .7s cubic-bezier(.2,1.2,.4,1) .35s forwards}');
    c.push('.pol .ph{width:100%;aspect-ratio:4/3;overflow:hidden;background:#222}');
    c.push('.pol .ph img{width:100%;height:100%;display:block}');
    c.push('.pol .cap{min-height:42px;padding:6px 6px 9px;font-family:' + HAND + ';font-size:19px;line-height:1.25;text-align:center;color:#3a362f;display:flex;align-items:center;justify-content:center}');
    c.push('.pol .cap.empty{min-height:16px;padding:0}');
    c.push('.pol .pin{position:absolute;top:-8px;left:50%;margin-left:-9px;width:18px;height:18px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#ff8f80,#d62b1f 60%,#8f1710);box-shadow:0 3px 4px rgba(0,0,0,.35);z-index:3}');
    c.push('.pol .tape2{position:absolute;top:-9px;left:50%;margin-left:-30px;width:60px;height:18px;background:rgba(236,226,196,.85);box-shadow:0 1px 2px rgba(0,0,0,.15);transform:rotate(-3deg);z-index:3}');
    c.push('.pol.big{width:84%;margin:0 auto}');
    c.push('.pol-row{display:flex;justify-content:center;gap:10px;margin-top:-4px;position:relative;z-index:2}');
    c.push('.pol.sm{width:44%;padding:6px 6px 0}.pol.sm .cap{font-size:14px;min-height:28px;padding:4px 3px 6px}.pol.sm .cap.empty{min-height:12px}');
    c.push('.mpol{width:100%;max-width:300px;margin-top:20px}.mpol .pol.big{width:100%}');
    // 카드 스타일의 사진/장식 제거
    c.push('.st-card .rp-deco{z-index:4}.st-card .rp-bg::before,.st-card .rp-bg::after{display:none}.st-card .rp-bg{box-shadow:none}.st-card .stk{filter:none}');
    c.push('.st-card .pol{background:none;box-shadow:none;padding:0;transform:none;animation:rpUp .6s ease .3s forwards}');
    c.push('.st-card .pol .ph{border-radius:14px}.st-card .pin,.st-card .tape2{display:none}');
    c.push('.st-card .pol .cap{font-family:' + FF + ';font-size:12px;font-weight:600;color:#777;min-height:0;padding:6px 2px 0;justify-content:flex-start;text-align:left}');
    c.push('.st-card .pol.big{width:100%}.st-card .pol-row{margin-top:8px;gap:8px;justify-content:flex-start}.st-card .pol.sm{width:calc(50% - 4px);padding:0}');
    c.push('.st-card .pol.sm .cap{font-size:11px;min-height:0;padding:5px 2px 0}');
    // 메모
    c.push('.note{font-family:' + HAND + ';font-size:24px;line-height:1.35;text-align:center;margin-top:22px;max-width:300px;color:var(--fg);opacity:0;animation:rpUp .7s ease 1s forwards}');
    c.push('.st-card .note{font-family:' + FF + ';font-size:16px;font-weight:700}');
    // 다이어리 카드: 메모 조각들
    c.push('.scrap{position:relative;background:#FBF7EE;color:#25221c;text-align:left;padding:13px 15px 10px;margin:12px 2px 0;box-shadow:0 5px 12px rgba(0,0,0,.2),0 1px 2px rgba(0,0,0,.12);transform:rotate(var(--r,0deg));opacity:0;animation:rpScrap .6s ease forwards}');
    c.push('.scrap::before{content:"";position:absolute;top:-8px;left:50%;margin-left:-28px;width:56px;height:16px;background:rgba(236,226,196,.9);transform:rotate(-2deg);box-shadow:0 1px 2px rgba(0,0,0,.12)}');
    c.push('.scrap.t2::before{margin-left:8px}.scrap.t3::before{margin-left:-62px}');
    c.push('.scrap.one{margin-top:14px;padding:14px 16px 12px}.scrap.one::before{margin-left:20px}.scrap .qa2{padding:8px 0 6px;border-bottom:1.5px dashed rgba(22,22,22,.16)}.scrap .qa2:last-child{border-bottom:0;padding-bottom:0}');
    c.push('.qa2{padding:8px 0 6px;border-bottom:1.5px dashed rgba(22,22,22,.16)}.qa2:last-child{border-bottom:0;padding-bottom:0}');
    c.push('.qa2 .ql{font-size:11px;font-weight:700;color:#8a8478;margin-bottom:1px}.qa2 .qv{font-family:' + HAND + ';font-size:22px;line-height:1.3;display:-webkit-box;-webkit-line-clamp:5;-webkit-box-orient:vertical;overflow:hidden;white-space:pre-line}');
    c.push('.scrap .ql{font-size:11px;font-weight:700;color:#8a8478;margin-bottom:1px}');
    c.push('.scrap .qv{font-family:' + HAND + ';font-size:22px;line-height:1.3;display:-webkit-box;-webkit-line-clamp:5;-webkit-box-orient:vertical;overflow:hidden;white-space:pre-line}');
    c.push('.dcard{position:relative;width:100%;max-width:344px;text-align:center;color:#161616;background:#FBF7EE;padding:20px 16px 14px;box-shadow:0 8px 18px rgba(0,0,0,.24),0 1px 2px rgba(0,0,0,.14);opacity:0;animation:rpSheet .6s cubic-bezier(.2,1.1,.4,1) .05s forwards}');
    c.push('.dcard::before{content:"";position:absolute;top:-9px;left:50%;margin-left:-38px;width:76px;height:18px;background:rgba(236,226,196,.95);transform:rotate(-2deg);box-shadow:0 1px 2px rgba(0,0,0,.14)}');
    c.push('.dcard .pols,.dcard .mpol{margin-top:10px}.dcard .mpol{max-width:none}');
    c.push('.dcard .note{color:#25221c;margin:14px auto 2px;font-size:22px;max-width:none;animation-delay:.8s}');
    c.push('.dcard .curve{margin-top:10px}');
    c.push('.dcard .d-tag{font-family:"IBM Plex Mono",monospace;font-weight:700;font-size:10px;letter-spacing:.1em;opacity:.7}');
    c.push('.dcard .d-t{font-family:' + HAND + ';font-size:50px;line-height:1.1;margin-top:4px}');
    c.push('.dcard .d-t span{background:linear-gradient(180deg,transparent 56%,var(--hl,#FFB8D2) 56%);padding:0 6px}');
    c.push('.dcard .d-sub{font-size:12px;font-weight:600;opacity:.7;margin:6px 0 2px}');
    c.push('.dcard .d-ft{display:inline-block;background:#FBF7EE;padding:4px 12px;box-shadow:0 3px 8px rgba(0,0,0,.18);margin-top:16px;font-family:"IBM Plex Mono","Pretendard Variable",monospace;font-weight:700;font-size:10px;letter-spacing:.06em;color:#6a6458}');
    // 카드 스타일 시트
    c.push('.sheet{position:relative;width:100%;max-width:344px;background:#fff;border-radius:26px;padding:24px 22px 18px;color:#161616;text-align:left;box-shadow:0 14px 34px rgba(0,0,0,.18);opacity:0;animation:rpSheet .7s cubic-bezier(.2,1.1,.4,1) .1s forwards}');
    c.push('.sheet .sh-tag{font-family:"IBM Plex Mono",monospace;font-weight:700;font-size:10px;letter-spacing:.08em;color:#9a9486}');
    c.push('.sheet .ct{font-size:30px;line-height:1.1;font-weight:800;letter-spacing:-.01em;margin-top:8px}');
    c.push('.sheet .ct span{background:linear-gradient(180deg,transparent 56%,var(--hl,#FFB8D2) 56%);padding:0 3px;margin-left:-3px}');
    c.push('.sheet .sh-sub{font-size:12px;font-weight:600;color:#8a8478;margin:7px 0 10px}');
    c.push('.sheet .qa{margin-top:12px;padding-bottom:9px;border-bottom:1px solid #eee;opacity:0;transform:translateY(10px);animation:rpUp .6s ease forwards}');
    c.push('.sheet .ql{font-size:11px;font-weight:700;color:#9a9486;margin-bottom:2px}');
    c.push('.sheet .qv{font-size:15px;font-weight:700;line-height:1.45;color:#25221c;display:-webkit-box;-webkit-line-clamp:5;-webkit-box-orient:vertical;overflow:hidden;white-space:pre-line}');
    c.push('.sheet .brand{margin-top:14px;font-size:10px;font-weight:700;display:flex;justify-content:space-between;font-family:"IBM Plex Mono","Pretendard Variable",monospace;color:#9a9486}');
    // 포스트잇 / 칩
    c.push('.rp-quote{position:relative;max-width:320px;margin:12px auto 0;padding:12px 16px;background:#FBF7EE;color:#25221c;box-shadow:0 6px 14px rgba(0,0,0,.2);font-family:' + HAND + ';font-size:19px;line-height:1.35;text-align:left;transform:rotate(var(--r,0deg));opacity:0;animation:rpUp .6s ease forwards}');
    c.push('.rp-quote::before{content:"";position:absolute;top:-8px;left:50%;margin-left:-28px;width:56px;height:16px;background:rgba(236,226,196,.9);transform:rotate(-2deg);box-shadow:0 1px 2px rgba(0,0,0,.12)}');
    c.push('.st-card .rp-quote{background:#fff;border-radius:16px;font-family:' + FF + ';font-size:14px;font-weight:600;transform:none;box-shadow:0 6px 16px rgba(0,0,0,.14)}.st-card .rp-quote::before{display:none}');
    c.push('.rp-chips{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin-top:20px}');
    c.push('.rp-chip{padding:7px 14px;background:#FBF7EE;color:#25221c;border:1.5px dashed rgba(22,22,22,.55);border-radius:6px;font-family:' + HAND + ';font-size:19px;transform:rotate(var(--r,0deg));opacity:0;animation:rpUp .5s ease forwards}');
    c.push('.st-card .rp-chip{background:#fff;border:0;border-radius:100px;font-family:' + FF + ';font-size:14px;font-weight:700;transform:none;box-shadow:0 3px 10px rgba(0,0,0,.14)}');
    // 버튼
    c.push('.rp-actions{position:absolute;left:0;right:0;bottom:26px;display:flex;gap:10px;justify-content:center;z-index:6;padding:0 20px;flex-wrap:wrap}');
    c.push('.rp-btn{border:2px solid #161616;background:#D9F950;color:#161616;font:inherit;font-weight:800;font-size:14px;padding:11px 18px;border-radius:100px;box-shadow:3px 3px 0 #161616;cursor:pointer}');
    c.push('.rp-btn:active{transform:translate(2px,2px);box-shadow:1px 1px 0 #161616}.rp-btn.w{background:#fff}.rp-btn.p{background:#FF4D8D;color:#fff}.rp-btn:disabled{opacity:.6}');
    c.push('.rp-hint{position:absolute;bottom:6px;left:0;right:0;text-align:center;font-size:11px;font-weight:700;opacity:.55;z-index:5;pointer-events:none}');
    // 저장 미리보기
    c.push('.rp-prev{position:absolute;inset:0;z-index:30;background:rgba(20,18,14,.95);display:flex;align-items:center;justify-content:center;padding:18px;color:#fff;text-align:center}');
    c.push('.rp-prev .pv-box{width:100%;max-width:360px;display:flex;flex-direction:column;align-items:center;gap:10px}');
    c.push('.rp-prev .pv-t{font-weight:800;font-size:16px}.rp-prev img{display:block;max-width:100%;max-height:62vh;border-radius:8px;box-shadow:0 10px 30px rgba(0,0,0,.5);-webkit-touch-callout:default;-webkit-user-select:auto;user-select:auto}');
    c.push('.rp-prev .pv-h{font-size:12px;line-height:1.55;opacity:.85}.rp-prev .pv-b{display:flex;gap:8px;flex-wrap:wrap;justify-content:center}');
    c.push('.rp-toast{position:absolute;left:50%;bottom:90px;transform:translateX(-50%);z-index:40;max-width:88vw;background:#161616;color:#D9F950;border:2px solid #D9F950;border-radius:12px;padding:9px 14px;font-size:12px;font-weight:800;text-align:center;line-height:1.5}');
    return c.join('\n');
  }

  var $css = null;
  function injectCss() {
    if ($css) return;
    $css = document.createElement('style'); $css.textContent = buildCss(); document.head.appendChild($css);
  }

  var esc = function (v) { return (typeof escapeHtml === 'function') ? escapeHtml(String(v == null ? '' : v)) : String(v == null ? '' : v).replace(/[&<>"']/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]; }); };
  function lines(arr) {
    return '<h2 class="rp-h">' + arr.map(function (t, i) { return '<span class="rp-line" style="animation-delay:' + (0.1 + i * 0.35) + 's">' + t + '</span>'; }).join('') + '</h2>';
  }
  var mk = function (t, hl) { return '<mark class="rp-mk" style="--hl:' + (hl || '#FFB8D2') + '">' + t + '</mark>'; };

  /* ---------- 폴라로이드 / 카드 (DOM) ---------- */
  function photoModel(p) { return p ? { dataUrl: p.dataUrl, caption: (p.caption || '').trim(), x: p.x, y: p.y, scale: p.scale, fit: p.fit } : null; }
  function polHtml(p, cls, rot, pin, delay) {
    return '<div class="pol ' + cls + '" style="--r:' + rot + 'deg' + (delay ? ';animation-delay:' + delay + 's' : '') + '">' + (pin ? '<i class="pin"></i>' : '<i class="tape2"></i>')
      + '<div class="ph"><img crossorigin="anonymous" src="' + p.dataUrl + '" style="' + (typeof getPhotoStyle === 'function' ? getPhotoStyle(p) : '') + '" /></div>'
      + '<div class="cap' + (p.caption ? '' : ' empty') + '">' + (p.caption ? esc(p.caption) : '') + '</div></div>';
  }
  function polsHtml(photos) {
    if (!photos || !photos.length) return '';
    var h = '<div class="pols">' + polHtml(photos[0], 'big', -2, true);
    var rest = photos.slice(1, 3);
    if (rest.length) h += '<div class="pol-row">' + rest.map(function (p, i) { return polHtml(p, 'sm', i ? -3 : 3.5, false, 0.6 + i * 0.2); }).join('') + '</div>';
    return h + '</div>';
  }
  function curveSvg(cn) {
    var W = 300, H = 120, pad = 14;
    var pts = cn.map(function (q) { return [pad + (W - pad * 2) * q[0], pad + (H - pad * 2) * q[1]]; });
    var path = pts.map(function (p, i) { return (i ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1); }).join(' ');
    var dots = pts.map(function (p) { return '<circle cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" r="4.5" fill="#FF4D8D" stroke="#161616" stroke-width="2"/>'; }).join('');
    return '<svg viewBox="0 0 ' + W + ' ' + H + '" width="100%"><path d="' + path + '" fill="none" stroke="#161616" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>' + dots + '</svg>'
      + '<div style="display:flex;justify-content:space-between;font-size:10px;font-weight:800;color:#8a8478;margin-top:2px;font-family:\'IBM Plex Mono\',monospace"><span>JAN</span><span>JUN</span><span>DEC</span></div>';
  }
  function sheetHtml(m) {          // 카드 스타일
    return '<div class="sheet" id="rp-cap" style="--hl:' + m.hl + '">'
      + '<div class="sh-tag">' + esc(m.tag) + '</div>'
      + '<div class="ct">2026<br><span>' + esc(m.t2) + '</span></div>'
      + '<div class="sh-sub">' + esc(m.sub) + '</div>'
      + polsHtml(m.photos)
      + (m.curve ? '<div style="background:#FAF8F2;border-radius:14px;padding:10px;margin-top:6px">' + curveSvg(m.curve) + '</div>' : '')
      + m.items.map(function (it, i) {
        return '<div class="qa" style="animation-delay:' + (0.5 + i * 0.35) + 's"><div class="ql">' + esc(it.l) + '</div><div class="qv">' + esc(it.v) + '</div></div>';
      }).join('')
      + '</div>';
  }
  function dcardHtml(m) {          // 다이어리: 제목·사진·내용이 메모 한 장 안에
    return '<div class="dcard" id="rp-cap" style="--hl:' + m.hl + '">'
      + '<div class="d-tag">' + esc(m.tag) + '</div>'
      + '<div class="d-t"><span>' + esc(m.t2) + '</span></div>'
      + '<div class="d-sub">' + esc(m.sub) + '</div>'
      + polsHtml(m.photos)
      + (m.curve ? '<div class="curve">' + curveSvg(m.curve) + '</div>' : '')
      + m.items.map(function (it) { return '<div class="qa2" style="text-align:left"><div class="ql">' + esc(it.l) + '</div><div class="qv">' + esc(it.v) + '</div></div>'; }).join('')
      + '</div>';
  }
  function monthDiary(label, ph, memo, rot) {   // 월별 기억도 메모 한 장 안에
    return '<div class="dcard" style="--hl:#FFB8D2"><div class="d-t"><span>' + label + '의 기억</span></div>'
      + '<div class="mpol">' + polHtml(ph, 'big', rot, true) + '</div>'
      + (memo ? '<div class="note">' + esc(memo) + '</div>' : '') + '</div>';
  }
  function cardOf(m) { return STY === 'diary' ? dcardHtml(m) : sheetHtml(m); }

  /* ---------- 슬라이드 만들기 (작성된 것만) ---------- */
  function buildSlides() {
    var S = [];
    var rawNick = state.nickname || '익명의 갓생러', nick = esc(rawNick);
    var rated = state.months.filter(function (m) { return m.score !== null && m.score !== undefined; });
    var avg = rated.length ? (rated.reduce(function (a, m) { return a + m.score; }, 0) / rated.length) : null;

    S.push({ key: 'intro', theme: 'paper', dur: 4200,
      html: lines([mk(nick) + '님의', '2026년 이야기'])
        + '<div class="rp-sub">지금부터 한 해를 돌아볼게요<br>(화면을 톡 누르면 넘어가요)</div>' });

    if (rated.length) {
      S.push({ key: 'avg', theme: 'lime', dur: 4200,
        html: lines(['올해 나의 평균 텐션은'])
          + '<div class="rp-big" data-count="' + avg.toFixed(1) + '">0<small>/ 10점</small></div>'
          + '<div class="rp-sub">' + rated.length + '개월의 기록으로 계산했어요</div>' });
      var max = Math.max.apply(null, rated.map(function (m) { return m.score; }));
      var min = Math.min.apply(null, rated.map(function (m) { return m.score; }));
      var peak = rated.filter(function (m) { return m.score === max; })[0];
      S.push({ key: 'peak', theme: 'pink', dur: 4600,
        html: lines(['올해 가장 빛났던 달은'])
          + '<div class="rp-big">' + peak.month + '<small>월</small></div>'
          + '<div class="rp-sub">' + max + '점' + (peak.memo ? '<br>“' + esc(peak.memo) + '”' : '') + '</div>' });
      if (max !== min) {
        var low = rated.filter(function (m) { return m.score === min; })[0];
        S.push({ key: 'low', theme: 'ink', dur: 4600,
          html: lines(['가장 힘들었던 달은'])
            + '<div class="rp-big">' + low.month + '<small>월</small></div>'
            + '<div class="rp-sub">' + min + '점' + (low.memo ? '<br>“' + esc(low.memo) + '”' : '') + '<br>그래도 잘 지나왔어요</div>' });
      }
      // 텐션 곡선 카드
      var cn = [];
      state.months.forEach(function (m, i) {
        if (m.score === null || m.score === undefined) return;
        cn.push([i / 11, 1 - ((m.score - 1) / 9)]);
      });
      var mt = { theme: 'sky', hl: '#D9F950', t2: 'MY TENSION', sub: rawNick + '님의 월별 텐션 곡선', tag: 'MONTHLY', nick: rawNick, curve: cn, photos: [], items: [{ l: '평균 텐션', v: avg.toFixed(1) + ' / 10점' }] };
      S.push({ key: 'curve', save: 'tension', theme: 'sky', dur: 6000, html: cardOf(mt), card: mt });
    }

    // 월별 기억: 사진이 있는 달은 한 장씩, 메모만 있는 달은 한 슬라이드에 모아서
    var memoOnly = [], mi = 0;
    state.months.forEach(function (m) {
      var memo = (m.memo || '').trim();
      if (!m.photo) { if (memo) memoOnly.push(m); return; }
      var th = MONTH_THEMES[mi % MONTH_THEMES.length]; mi++;
      var ph = photoModel(m.photo);
      S.push({ key: 'month' + m.month, theme: th, dur: 4800,
        html: STY === 'diary' ? monthDiary(m.month + '월', ph, memo, mi % 2 ? -1.5 : 1.5)
          : lines([mk(m.month + '월') + '의 기억']) + '<div class="mpol">' + polHtml(ph, 'big', 0, true) + '</div>' + (memo ? '<div class="note">' + esc(memo) + '</div>' : '') });
    });
    if (memoOnly.length) {
      var shown = memoOnly.slice(0, 6);
      S.push({ key: 'memos', theme: 'lime', dur: 3000 + shown.length * 900, html: lines(['달마다 남긴 ' + mk('한 줄', '#fff')])
        + shown.map(function (m, i) { return '<div class="rp-quote" style="--r:' + (i % 2 ? 1.2 : -1.2) + 'deg;animation-delay:' + (0.6 + i * 0.45) + 's"><b>' + m.month + '월</b> ' + esc(m.memo) + '</div>'; }).join('') });
    }

    // 챕터 카드 (작성한 챕터만, 이미지 저장 가능)
    var ci = 0;
    SECTIONS_SCHEMA.forEach(function (sec) {
      if (typeof isSectionFilled === 'function' && !isSectionFilled(sec)) return;
      var st = state.sections[sec.id], meta = getSectionDisplayMeta(sec, st);
      var theme = CARD_THEMES[ci % CARD_THEMES.length], hl = HLS[ci % HLS.length]; ci++;
      var items = meta.items.filter(function (it) { return (it.answer || '').trim(); }).slice(0, 4);
      var chars = items.reduce(function (a, it) { return a + it.answer.length; }, 0);
      var photos = (typeof orderedPhotos === 'function' ? orderedPhotos(st) : (st.photos || [])).slice(0, 3).map(photoModel).filter(Boolean);
      var mc = {
        theme: theme, hl: hl, t2: sec.isCustom ? meta.title : 'MY ' + (sec.shortTitle || '').toUpperCase(),
        sub: (sec.isCustom ? '' : meta.title + ' · ') + rawNick, tag: 'CHAPTER ' + sec.num, nick: rawNick, photos: photos,
        items: items.map(function (it) { return { l: it.label.replace(/^Q[0-9]+[.][ ]*/, ''), v: it.answer }; })
      };
      S.push({ key: 'sec_' + sec.id, save: sec.shortTitle, dur: Math.min(9500, 5200 + chars * 35 + photos.length * 500), theme: theme, html: cardOf(mc), card: mc });
    });

    // 친구 댓글
    var allC = [];
    state.months.forEach(function (m) { (m.comments || []).forEach(function (c) { allC.push(c); }); });
    Object.keys(state.sections).forEach(function (k) { ((state.sections[k] || {}).comments || []).forEach(function (c) { allC.push(c); }); });
    if (allC.length) {
      var recent = allC.slice(-3);
      S.push({ key: 'comments', theme: 'pink', dur: 5200, html: lines(['친구들이 남긴 말', mk(allC.length + '개', '#D9F950') + '가 도착했어요'])
        + recent.map(function (c, i) { return '<div class="rp-quote" style="--r:' + (i % 2 ? 1.5 : -1.5) + 'deg;animation-delay:' + (0.9 + i * 0.4) + 's"><b>@' + esc(c.author) + '</b> ' + esc(c.text) + '</div>'; }).join('') });
    }
    var stampKeys = Object.keys(state.stamps || {}).filter(function (k) { return state.stamps[k] > 0; });
    if (stampKeys.length) {
      S.push({ key: 'stamps', theme: 'sky', dur: 4600, html: lines(['받은 ' + mk('도장', '#fff')])
        + '<div class="rp-chips">' + stampKeys.map(function (k, i) { return '<span class="rp-chip" style="--r:' + (i % 2 ? 2 : -2) + 'deg;animation-delay:' + (0.6 + i * 0.25) + 's">' + esc(k) + ' × ' + state.stamps[k] + '</span>'; }).join('') + '</div>' });
    }

    // 마지막 요약 카드
    var secList = SECTIONS_SCHEMA.filter(function (sec) { return typeof isSectionFilled === 'function' ? isSectionFilled(sec) : false; });
    var fm = { theme: 'lime', hl: '#FFB8D2', t2: 'MY RECAP', sub: rawNick + '님의 한 해', tag: String((new Date()).getFullYear()), nick: rawNick, photos: [],
      items: (avg !== null ? [{ l: '평균 텐션', v: avg.toFixed(1) + ' / 10점' }] : []).concat([{ l: '기록한 챕터', v: secList.length ? secList.map(function (x) { return x.shortTitle; }).join(' · ') : '아직 없어요' }]) };
    S.push({ key: 'final', save: 'recap', final: true, dur: 0, theme: 'lime', html: cardOf(fm), card: fm });
    return S;
  }

  /* ---------- 플레이어 ---------- */
  var root, slides, idx, raf, t0, paused, holdTimer, held, pausedAt, prevOpen = false;

  function pToast(msg, ms) {
    if (!root) { if (typeof showToast === 'function') showToast(msg, ms); return; }
    var old = root.querySelector('.rp-toast'); if (old) old.remove();
    var t = document.createElement('div'); t.className = 'rp-toast'; t.textContent = msg; root.appendChild(t);
    setTimeout(function () { if (t.parentNode) t.remove(); }, ms || 3200);
  }

  function styleLabel() { return STY === 'diary' ? '📔 다이어리' : '🃏 카드'; }

  function render() {
    var s = slides[idx];
    var theme = s.theme || 'paper';
    var th = THEMES[theme];
    root.className = 'rp st-' + STY + ' fg-' + th.fg + ' acc-' + th.acc;
    root.querySelector('.rp-bg').className = 'rp-bg t-' + theme;
    root.querySelector('.rp-deco').innerHTML = decoHtml(idx);
    root.querySelector('.rp-sty').textContent = styleLabel();
    var stage = root.querySelector('.rp-stage');
    stage.innerHTML = s.html;
    // 카드가 화면보다 크면 비율을 줄여서 한 화면에 맞춤
    var sh = stage.querySelector('.sheet, .dcard');
    if (sh) {
      var avail = stage.clientHeight - 92 - 124, h = sh.offsetHeight;
      if (h > avail && avail > 100) sh.style.setProperty('--k', Math.max(0.5, avail / h).toFixed(3));
    }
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
      var target = parseFloat(big.getAttribute('data-count')), t = performance.now();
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
  function toggleStyle() {
    if (prevOpen) return;
    STY = STY === 'diary' ? 'card' : 'diary'; setStyle(STY);
    slides = buildSlides(); go(idx);
  }

  /* ---------- 카드 이미지 저장: 1080×1920 캔버스에 직접 그림 (폰트·정렬이 기기마다 흔들리지 않게) ---------- */
  var CW = 1080, CH = 1920, KX = CW / 390, KY = CH / 844;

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
  // 사진은 CORS 허용으로 불러와야 캔버스가 오염(tainted)되지 않아 저장이 돼요
  function loadImg(src, cors) {
    return new Promise(function (res) {
      var i = new Image();
      if (cors) i.crossOrigin = 'anonymous';
      i.onload = function () { res(i); }; i.onerror = function () { res(null); }; i.src = src;
    });
  }
  // 원격 사진은 fetch → blob 으로 받아서 같은 출처 이미지로 그림 (브라우저 캐시/CORS 때문에 캔버스가 오염되는 것 방지)
  function loadPhoto(src) {
    if (!src) return Promise.resolve(null);
    if (/^(data|blob):/i.test(src)) return loadImg(src, false);
    return fetch(src, { mode: 'cors', cache: 'no-store' }).then(function (r) { if (!r.ok) throw 0; return r.blob(); })
      .then(function (b) { return loadImg(URL.createObjectURL(b), false); })
      .catch(function () { return loadImg(src, true); });
  }

  function patternFill(c, img, alpha, mode, x, y, w, h) {
    if (!img) return;
    c.save(); c.globalAlpha = alpha; c.globalCompositeOperation = mode;
    c.beginPath(); c.rect(x, y, w, h); c.clip();
    c.fillStyle = c.createPattern(img, 'repeat'); c.fillRect(x, y, w, h);
    c.restore();
  }
  function drawDeco(c, deco) {
    var set = decoSet(deco.sty);
    set[deco.i % set.length].forEach(function (d) {
      var im = deco.lib[d.k]; if (!im) return;
      var w = d.w * KX, px = d.l !== undefined ? d.l * KX : CW - d.r * KX - w;
      var py = d.t !== undefined ? d.t * KY : CH - d.b * KY - w;
      c.save(); c.translate(px + w / 2, py + w / 2); c.rotate((d.rot || 0) * Math.PI / 180);
      if (deco.paper) { c.shadowColor = 'rgba(0,0,0,.18)'; c.shadowOffsetX = 4; c.shadowOffsetY = 6; c.shadowBlur = 6; }
      c.drawImage(im, -w / 2, -w / 2, w, w); c.restore();
    });
  }
  function drawBg(c, theme, tex, deco) {
    c.fillStyle = PALETTE[theme] || PALETTE.paper; c.fillRect(0, 0, CW, CH);
    if (deco.paper) {   // 다이어리만 종이 질감
      patternFill(c, tex.fiber, .5, 'multiply', 0, 0, CW, CH);
      patternFill(c, tex.grain, .55, 'source-over', 0, 0, CW, CH);
      var g = c.createRadialGradient(CW / 2, CH / 2, CH * .28, CW / 2, CH / 2, CH * .78);
      g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,.2)');
      c.fillStyle = g; c.fillRect(0, 0, CW, CH);
      drawDeco(c, deco);
    }
  }

  function drawPhotoCover(c, im, p, x, y, w, h) {
    c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip();
    c.fillStyle = '#222'; c.fillRect(x, y, w, h);
    if (!im) { c.fillStyle = '#d9d4c7'; c.fillRect(x, y, w, h); c.restore(); return; }
    var fx = (p.x == null ? 50 : p.x) / 100, fy = (p.y == null ? 50 : p.y) / 100, z = (p.scale || 100) / 100;
    c.translate(x + fx * w, y + fy * h); c.scale(z, z); c.translate(-(x + fx * w), -(y + fy * h));
    var r = p.fit === 'contain' ? Math.min(w / im.width, h / im.height) : Math.max(w / im.width, h / im.height);
    var dw = im.width * r, dh = im.height * r;
    c.drawImage(im, x + (w - dw) * fx, y + (h - dh) * fy, dw, dh);
    c.restore();
  }
  function tapeAt(c, f, cx, cy, w, rotDeg) {
    c.save(); c.translate(cx, cy); c.rotate(rotDeg * Math.PI / 180);
    c.shadowColor = 'rgba(0,0,0,.18)'; c.shadowBlur = 4 * f; c.shadowOffsetY = 2 * f;
    c.fillStyle = 'rgba(236,226,196,.92)'; c.fillRect(-w / 2, -17 * f, w, 34 * f); c.restore();
  }

  // 폴라로이드 한 장 (cx: 가로 중심, top: 위쪽 y). draw=false 면 높이만 계산해서 돌려줌
  function polaroid(c, f, draw, cx, top, w, p, im, big, rot) {
    var px = (big ? 22 : 15) * f, ph = (w - px * 2) * 0.75;
    var capSize = (big ? 40 : 30) * f, capLH = capSize * 1.22, capFont = '400 ' + capSize + 'px ' + HAND;
    var lines = [];
    if (p.caption) { c.font = capFont; lines = wrapText(c, p.caption, w - px * 2 - 16 * f).slice(0, 2); }
    var strip = lines.length ? Math.max((big ? 84 : 62) * f, lines.length * capLH + 34 * f) : (big ? 40 : 28) * f;
    var h = px + ph + strip;
    if (draw) {
      c.save(); c.translate(cx, top + h / 2); c.rotate(rot * Math.PI / 180); c.translate(-w / 2, -h / 2);
      c.shadowColor = 'rgba(0,0,0,.3)'; c.shadowBlur = 34 * f; c.shadowOffsetY = 12 * f;
      c.fillStyle = '#fff'; c.fillRect(0, 0, w, h);
      c.shadowColor = 'transparent'; c.shadowBlur = 0; c.shadowOffsetY = 0;
      drawPhotoCover(c, im, p, px, px, w - px * 2, ph);
      c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = capFont; c.fillStyle = '#3a362f';
      var ty = px + ph + strip / 2 - (lines.length - 1) * capLH / 2;
      lines.forEach(function (l, i) { c.fillText(l, w / 2, ty + i * capLH); });
      c.textAlign = 'left';
      if (big) { // 압정
        var pg = c.createRadialGradient(w / 2 - 5 * f, -4 * f, 2, w / 2, 0, 20 * f);
        pg.addColorStop(0, '#ff8f80'); pg.addColorStop(.6, '#d62b1f'); pg.addColorStop(1, '#8f1710');
        c.shadowColor = 'rgba(0,0,0,.4)'; c.shadowBlur = 8 * f; c.shadowOffsetY = 5 * f;
        c.fillStyle = pg; c.beginPath(); c.arc(w / 2, 0, 19 * f, 0, Math.PI * 2); c.fill();
      } else tapeAt(c, f, w / 2, 0, 104 * f, -3);
      c.restore();
    }
    return h;
  }

  // 카드 스타일의 사진 (둥근 사각형 + 아래 캡션)
  function plainPhoto(c, f, draw, x, top, w, p, im) {
    var ph = w * 0.75, capSize = 26 * f, lines = [];
    if (p.caption) { c.font = '600 ' + capSize + 'px ' + FF; lines = wrapText(c, p.caption, w).slice(0, 2); }
    var h = ph + (lines.length ? lines.length * capSize * 1.35 + 18 * f : 0);
    if (draw) {
      c.save(); rr(c, x, top, w, ph, 26 * f); c.clip(); drawPhotoCover(c, im, p, x, top, w, ph); c.restore();
      c.font = '600 ' + capSize + 'px ' + FF; c.fillStyle = '#777'; c.textBaseline = 'middle'; c.textAlign = 'left';
      lines.forEach(function (l, i) { c.fillText(l, x + 2, top + ph + 24 * f + i * capSize * 1.35); });
    }
    return h;
  }

  function curveLine(c, f, m, ix, y, iw, cbh) {
    var gx = ix + 40 * f, gy = y + 36 * f, gw = iw - 80 * f, gh = cbh - 110 * f;
    c.beginPath();
    m.curve.forEach(function (q, k) { var px = gx + gw * q[0], py = gy + gh * q[1]; if (k) c.lineTo(px, py); else c.moveTo(px, py); });
    c.strokeStyle = INKC; c.lineWidth = 9; c.lineCap = 'round'; c.lineJoin = 'round'; c.stroke();
    m.curve.forEach(function (q) { c.beginPath(); c.arc(gx + gw * q[0], gy + gh * q[1], 12 * f, 0, 7); c.fillStyle = '#FF4D8D'; c.fill(); c.lineWidth = 4.5; c.stroke(); });
    c.font = '700 ' + 24 * f + 'px ' + MONO; c.fillStyle = '#8a8478'; c.textBaseline = 'middle'; c.textAlign = 'left'; c.fillText('JAN', ix + 40 * f, y + cbh - 36 * f);
    c.textAlign = 'center'; c.fillText('JUN', ix + iw / 2, y + cbh - 36 * f); c.textAlign = 'right'; c.fillText('DEC', ix + iw - 40 * f, y + cbh - 36 * f); c.textAlign = 'left';
  }

  /* 📔 다이어리 레이아웃: 제목·사진·내용 전부 메모 한 장 안에. draw=false 면 높이만 계산 */
  function layoutDiary(c, m, f, Y0, draw, imgs) {
    var cx = CW / 2, pw = 900, iw = pw - 104 * f, y = Y0, ix = cx - iw / 2;
    if (draw) {
      var Hm = layoutDiary(c, m, f, Y0, false, imgs);
      c.save(); c.shadowColor = 'rgba(0,0,0,.28)'; c.shadowBlur = 30 * f; c.shadowOffsetY = 12 * f; c.fillStyle = '#FBF7EE'; c.fillRect(cx - pw / 2, Y0, pw, Hm); c.restore();
      tapeAt(c, f, cx, Y0, 170 * f, -2);
    }
    y += 62 * f;
    c.textBaseline = 'middle'; c.textAlign = 'center';
    function T(t, x, yy, font, color) { if (!draw) return; c.font = font; c.fillStyle = color; c.fillText(t, x, yy); }
    T(m.tag || '', cx, y, '700 ' + 26 * f + 'px ' + MONO, 'rgba(22,22,22,.55)'); y += 50 * f;
    var ts = 128 * f, lh = ts * 1.08, tf = '400 ' + ts + 'px ' + HAND;
    c.font = tf;
    wrapText(c, m.t2, iw).forEach(function (l) {
      c.font = tf; var w = c.measureText(l).width;
      if (draw) { c.fillStyle = m.hl; c.fillRect(cx - w / 2 - 10 * f, y + lh * .6, w + 20 * f, lh * .36); }
      T(l, cx, y + lh / 2, tf, INKC); y += lh;
    });
    var ss = 30 * f, sf = '600 ' + ss + 'px ' + FF; c.font = sf;
    wrapText(c, m.sub, iw).forEach(function (l) { T(l, cx, y + ss * .9, sf, 'rgba(22,22,22,.6)'); y += ss * 1.45; });
    y += 28 * f;
    var ph = m.photos || [];
    if (ph.length) {
      var bw = iw * 0.76;
      var bh = polaroid(c, f, draw, cx, y, bw, ph[0], imgs[0], true, -2);
      var small = ph.slice(1, 3), rowTop = y + bh - 12 * f, rowH = 0, sw = iw * 0.44, i;
      if (small.length) {
        for (i = 0; i < small.length; i++) {
          var cxs = small.length === 1 ? cx + iw * 0.12 : (i === 0 ? cx - iw * 0.22 : cx + iw * 0.22);
          var shh = polaroid(c, f, draw, cxs, rowTop + (i ? 14 * f : 0), sw, small[i], imgs[i + 1], false, i ? -3 : 3.5);
          rowH = Math.max(rowH, shh + (i ? 14 * f : 0));
        }
        y = rowTop + rowH + 34 * f;
      } else y += bh + 34 * f;
    }
    if (m.curve) { var cbh = 330 * f; if (draw) curveLine(c, f, m, ix, y, iw, cbh); y += cbh + 10 * f; }
    var ls = 26 * f, vs = 54 * f, vlh = vs * 1.28, vf = '400 ' + vs + 'px ' + HAND;
    m.items.forEach(function (it, k) {
      c.font = vf; var vl = wrapText(c, it.v, iw).slice(0, 6);
      if (draw) {
        c.textAlign = 'left'; c.textBaseline = 'middle';
        c.font = '700 ' + ls + 'px ' + FF; c.fillStyle = '#8a8478'; c.fillText(it.l, ix, y + ls * .6);
        c.font = vf; c.fillStyle = '#25221c';
        vl.forEach(function (l, i) { c.fillText(l, ix, y + ls * 1.6 + vlh / 2 + i * vlh); });
        c.textAlign = 'center';
      }
      y += ls * 1.6 + vl.length * vlh + 10 * f;
      if (k < m.items.length - 1) {
        if (draw) { c.strokeStyle = 'rgba(22,22,22,.16)'; c.lineWidth = 3; c.setLineDash([14 * f, 10 * f]); c.beginPath(); c.moveTo(ix, y); c.lineTo(ix + iw, y); c.stroke(); c.setLineDash([]); }
        y += 22 * f;
      }
    });
    y += 44 * f;
    return y - Y0;
  }

  /* 🃏 카드 레이아웃: 단색 배경 위의 흰 카드. draw=false 면 높이만 계산 */
  function layoutCardStyle(c, m, f, SX, SY, draw, imgs) {
    var SW = 900, ix = SX + 66, iw = SW - 132, y = SY + 70 * f;
    c.textBaseline = 'middle'; c.textAlign = 'left';
    function T(t, x, yy, font, color) { if (!draw) return; c.font = font; c.fillStyle = color; c.fillText(t, x, yy); }
    T(m.tag || '', ix, y, '700 ' + 26 * f + 'px ' + MONO, '#9a9486'); y += 56 * f;
    var ts = 84 * f, lh = ts * 1.1, tf = '800 ' + ts + 'px ' + FF;
    T('2026', ix, y + lh / 2, tf, INKC); y += lh;
    c.font = tf;
    wrapText(c, m.t2, iw).forEach(function (l) {
      c.font = tf; var w = c.measureText(l).width;
      if (draw) { c.fillStyle = m.hl; c.fillRect(ix - 6 * f, y + lh * .56, w + 12 * f, lh * .4); }
      T(l, ix, y + lh / 2, tf, INKC); y += lh;
    });
    y += 10 * f;
    var ss = 30 * f, sf = '600 ' + ss + 'px ' + FF; c.font = sf;
    wrapText(c, m.sub, iw).forEach(function (l) { T(l, ix, y + ss * .75, sf, '#8a8478'); y += ss * 1.45; });
    y += 24 * f;
    var ph = m.photos || [];
    if (ph.length) {
      var bh = plainPhoto(c, f, draw, ix, y, iw, ph[0], imgs[0]); y += bh + 18 * f;
      var small = ph.slice(1, 3);
      if (small.length) {
        var sw = (iw - 18 * f) / 2, rowH = 0;
        small.forEach(function (p, i) { rowH = Math.max(rowH, plainPhoto(c, f, draw, ix + i * (sw + 18 * f), y, sw, p, imgs[i + 1])); });
        y += rowH + 18 * f;
      }
    }
    if (m.curve) {
      var cbh = 330 * f;
      if (draw) { rr(c, ix, y, iw, cbh, 22 * f); c.fillStyle = '#FAF8F2'; c.fill(); curveLine(c, f, m, ix, y, iw, cbh); }
      y += cbh + 8 * f;
    }
    var ls = 27 * f, vs = 42 * f, vlh = vs * 1.45, vf = '700 ' + vs + 'px ' + FF;
    m.items.forEach(function (it) {
      y += 30 * f;
      T(it.l, ix, y + ls * .6, '700 ' + ls + 'px ' + FF, '#9a9486');
      y += ls * 1.5;
      c.font = vf;
      wrapText(c, it.v, iw).slice(0, 7).forEach(function (ln) { T(ln, ix, y + vlh / 2, vf, '#25221c'); y += vlh; });
      y += 10 * f;
      if (draw) { c.strokeStyle = '#eee'; c.lineWidth = 3; c.beginPath(); c.moveTo(ix, y); c.lineTo(ix + iw, y); c.stroke(); }
    });
    y += 50 * f;
    return y - SY;
  }

  async function renderCardCanvas(s, level) {
    level = level || 0;
    var m = s.card, diary = STY === 'diary';
    var corpus = [m.t2, m.sub, m.tag, m.nick, '2026 RECAP WITH FRIENDS JAN JUN DEC'].concat(m.items.map(function (it) { return it.l + it.v; }), (m.photos || []).map(function (p) { return p.caption || ''; })).join(' ');
    try {
      if (document.fonts && document.fonts.load) {
        await Promise.all([
          document.fonts.load('800 40px "Pretendard Variable"', corpus), document.fonts.load('700 30px "Pretendard Variable"', corpus), document.fonts.load('600 30px "Pretendard Variable"', corpus),
          document.fonts.load('40px "MemomentKkukkukk"', corpus), document.fonts.load('700 28px "IBM Plex Mono"', corpus)
        ]);
        await document.fonts.ready;
      }
    } catch (e) {}
    var canvas = document.createElement('canvas'); canvas.width = CW; canvas.height = CH;
    var c = canvas.getContext('2d');
    var lib = decoLib(STY), kinds = Object.keys(lib);
    var res = await Promise.all([
      level ? null : loadImg(svgUri(fiberSvg(1100)), false), level ? null : loadImg(svgUri(grainSvg(830)), false)
    ].concat(kinds.map(function (k) { return level ? null : loadImg(svgUri(lib[k].replace('<svg', '<svg width="300" height="300"')), false); }),
      (m.photos || []).map(function (p) { return level > 1 ? null : loadPhoto(p.dataUrl); })));
    var tex = { fiber: res[0], grain: res[1] }, stickers = {};
    kinds.forEach(function (k, i) { stickers[k] = res[2 + i]; });
    var imgs = res.slice(2 + kinds.length);
    var dinfo = { i: slides.indexOf(s), sty: STY, lib: stickers, paper: diary };
    drawBg(c, s.theme || 'paper', tex, dinfo);
    var f = 1, X = 90, W = 900, H;
    if (diary) {
      H = layoutDiary(c, m, f, 0, false, imgs);
      while (H > 1640 && f > 0.5) { f -= 0.05; H = layoutDiary(c, m, f, 0, false, imgs); }
      layoutDiary(c, m, f, Math.max(170, (CH - H) / 2), true, imgs);
    } else {
      H = layoutCardStyle(c, m, f, X, 0, false, imgs);
      while (H > 1640 && f > 0.55) { f -= 0.05; H = layoutCardStyle(c, m, f, X, 0, false, imgs); }
      var Y = Math.max(170, (CH - H) / 2 - 10);
      c.save(); c.shadowColor = 'rgba(0,0,0,.24)'; c.shadowBlur = 60; c.shadowOffsetY = 22;
      rr(c, X, Y, W, H, 64); c.fillStyle = '#fff'; c.fill(); c.restore();
      layoutCardStyle(c, m, f, X, Y, true, imgs);
    }
    if (!diary) drawDeco(c, dinfo);   // 카드 스타일 도형은 카드 위에 반투명으로
    // 상단 라벨
    c.font = '700 32px ' + MONO; c.textBaseline = 'middle'; c.textAlign = 'center';
    var lw = c.measureText('2026 RECAP').width + 56; rr(c, CW / 2 - lw / 2, 80, lw, 62, 31); c.fillStyle = INKC; c.fill();
    c.fillStyle = '#D9F950'; c.fillText('2026 RECAP', CW / 2, 112);
    return canvas;
  }

  function showPreview(blob, file) {
    var url = URL.createObjectURL(blob);
    var ov = document.createElement('div'); ov.className = 'rp-prev';
    ov.innerHTML = '<div class="pv-box"><div class="pv-t">이미지가 완성됐어요 ✨ (1080×1920)</div><img alt="저장할 이미지" src="' + url + '"/>'
      + '<div class="pv-h">📱 이미지를 <b>길게 눌러 “사진에 저장”</b> 하거나<br>아래 버튼으로 저장·공유할 수 있어요</div>'
      + '<div class="pv-b"><button class="rp-btn p" data-a="share">📤 저장 · 공유</button><button class="rp-btn" data-a="dl">⬇️ 파일로 받기</button><button class="rp-btn w" data-a="x">닫기</button></div></div>';
    root.appendChild(ov); prevOpen = true; paused = true;
    function close() { prevOpen = false; paused = false; if (ov.parentNode) ov.remove(); setTimeout(function () { URL.revokeObjectURL(url); }, 3000); }
    function download() {
      var a = document.createElement('a'); a.href = url; a.download = file.name; document.body.appendChild(a); a.click(); a.remove();
      pToast('파일로 저장했어요. 안 보이면 이미지를 길게 눌러 저장해 주세요');
    }
    ov.addEventListener('click', function (e) {
      var a = e.target && e.target.getAttribute && e.target.getAttribute('data-a');
      if (!a) { return; }
      e.stopPropagation();
      if (a === 'x') return close();
      if (a === 'dl') return download();
      if (a === 'share') {
        window.track && track('card_save');
        if (navigator.canShare && navigator.canShare({ files: [file] })) {
          navigator.share({ files: [file], title: '2026 RECAP' }).catch(function (err) {
            if (err && err.name === 'AbortError') return;
            download();
          });
        } else download();
      }
    });
  }

  async function saveCard(btn, s) {
    var old = btn.textContent; btn.disabled = true; btn.textContent = '⏳ 만드는 중...'; paused = true;
    try {
      var blob = null, lv = 0;
      for (; lv < 3 && !blob; lv++) {       // 보안 오류(캔버스 오염)가 나면 질감→사진 순으로 빼고 다시 시도
        try {
          var canvas = await renderCardCanvas(s, lv);
          blob = await new Promise(function (r) { try { canvas.toBlob(r, 'image/png'); } catch (e2) { r('ERR:' + (e2 && e2.name)); } });
          if (typeof blob === 'string') { console.warn('card save', blob, 'level', lv); blob = null; }
        } catch (e3) { console.warn('card save level', lv, e3); blob = null; }
      }
      if (!blob) throw new Error('blob');
      var file = new File([blob], '2026-recap-' + s.save + '.png', { type: 'image/png' });
      showPreview(blob, file);
    } catch (e) {
      console.error('card save failed', e);
      paused = false;
      pToast('이미지를 만들지 못했어요 (' + ((e && e.name) || 'error') + '). 화면 캡처로 저장해 주세요 🙏', 4500);
    }
    btn.disabled = false; btn.textContent = old;
    if (!prevOpen) paused = false;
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
    STY = getStyle();
    slides = buildSlides(); idx = 0; paused = false; prevOpen = false;
    root = document.createElement('div'); root.className = 'rp';
    root.innerHTML = '<div class="rp-bg"></div><div class="rp-deco"></div>'
      + '<div class="rp-bars">' + slides.map(function () { return '<span class="rp-bar"><i></i></span>'; }).join('') + '</div>'
      + '<div class="rp-top"><button class="rp-sty" type="button"></button><b>2026 RECAP</b><button class="rp-x" aria-label="닫기">✕</button></div>'
      + '<div class="rp-stage"></div><div class="rp-tap l"></div><div class="rp-tap r"></div><div class="rp-actions"></div>'
      + '<div class="rp-hint">탭: 다음/이전 · 길게 누르면 일시정지</div>';
    document.body.appendChild(root); document.body.style.overflow = 'hidden';
    root.querySelector('.rp-x').onclick = closePlayer;
    root.querySelector('.rp-sty').onclick = function (e) { e.stopPropagation(); toggleStyle(); };
    var down = function () { held = false; clearTimeout(holdTimer); holdTimer = setTimeout(function () { held = true; paused = true; }, 220); };
    var up = function (dir) { return function () { clearTimeout(holdTimer); if (held) { paused = prevOpen; held = false; return; } dir(); }; };
    var l = root.querySelector('.rp-tap.l'), r = root.querySelector('.rp-tap.r');
    l.addEventListener('pointerdown', down); r.addEventListener('pointerdown', down);
    l.addEventListener('pointerup', up(prev)); r.addEventListener('pointerup', up(next));
    l.addEventListener('pointerleave', function () { clearTimeout(holdTimer); if (held) { paused = prevOpen; held = false; } });
    r.addEventListener('pointerleave', function () { clearTimeout(holdTimer); if (held) { paused = prevOpen; held = false; } });
    document.addEventListener('keydown', onKey);
    window.track && track('player_open');
    render();
  };
})();
