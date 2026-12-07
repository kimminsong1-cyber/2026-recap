/* 📷 예시 사진 — 사진 배경(흐릿한 카페/공연장/노을) 위에 인물만 손그림(스티커 윤곽선)으로 얹은 인스타 감성 이미지
   window.SampleScene(kind) → data URL (600x450). kind: laptop | friends | concert | beach */
(function () {
  'use strict';
  var INK = '#141414';

  function girl(o) {
    var hair = o.hair || 'long', sw = o.sweater || '#1a1a1a', s = o.s || 1.4;
    var back = {
      long: '<path d="M-49 -4 C-58 -68 58 -68 49 -4 L57 96 L-57 96 Z" fill="' + INK + '"/>',
      bun: '<circle cx="18" cy="-54" r="17" fill="' + INK + '"/><path d="M-47 -2 C-52 -66 52 -66 47 -2 L50 24 L-50 24 Z" fill="' + INK + '"/>',
      bob: '<path d="M-50 0 C-58 -68 58 -68 50 0 L52 48 L-52 48 Z" fill="' + INK + '"/>'
    }[hair];
    var bangs = '<path d="M-43 -8 C-42 -50 42 -50 43 -8 C32 -30 12 -34 2 -24 C-10 -34 -30 -30 -43 -8 Z" fill="' + INK + '"/>';
    var cap = o.cap ? '<path d="M-45 -6 C-45 -54 45 -54 45 -6 Z" fill="' + INK + '"/><path d="M16 -8 H74 Q68 4 16 4 Z" fill="' + INK + '"/><circle cx="0" cy="-34" r="7" fill="#fff"/>' : '';
    var glasses = o.glasses ? '<circle cx="-16" cy="4" r="12" fill="rgba(255,255,255,.25)" stroke="' + INK + '" stroke-width="2.3"/><circle cx="16" cy="4" r="12" fill="rgba(255,255,255,.25)" stroke="' + INK + '" stroke-width="2.3"/><path d="M-4 4 H4" stroke="' + INK + '" stroke-width="2.3"/>' : '';
    var face = '<circle cx="-16" cy="6" r="3" fill="' + INK + '"/><circle cx="16" cy="6" r="3" fill="' + INK + '"/>'
      + ''
      + '<path d="M-7 22 Q0 28 7 22" fill="none" stroke="' + INK + '" stroke-width="3" stroke-linecap="round"/>';
    var arms = o.armsUp
      ? '<path d="M-62 80 C-100 40 -104 -10 -90 -70 L-66 -66 C-74 -16 -66 20 -40 62 Z" fill="' + sw + '" stroke="' + INK + '" stroke-width="2.3" stroke-linejoin="round"/>'
        + '<path d="M62 80 C100 40 104 -10 90 -70 L66 -66 C74 -16 66 20 40 62 Z" fill="' + sw + '" stroke="' + INK + '" stroke-width="2.3" stroke-linejoin="round"/>'
        + '<circle cx="-78" cy="-76" r="14" fill="#FFFFFF" stroke="' + INK + '" stroke-width="2.3"/><circle cx="78" cy="-76" r="14" fill="#FFFFFF" stroke="' + INK + '" stroke-width="2.3"/>'
      : (o.armUp
        ? '<path d="M-60 100 C-84 130 -66 170 -30 168 L-24 146 C-50 146 -52 128 -42 104 Z" fill="' + sw + '" stroke="' + INK + '" stroke-width="2.3" stroke-linejoin="round"/>'
          + '<path d="M62 84 C100 60 112 8 98 -42 L74 -38 C84 -2 74 36 44 56 Z" fill="' + sw + '" stroke="' + INK + '" stroke-width="2.3" stroke-linejoin="round"/><circle cx="86" cy="-50" r="14" fill="#FFFFFF" stroke="' + INK + '" stroke-width="2.3"/>'
        : '<path d="M-62 90 C-94 130 -70 176 -24 170 L-14 148 C-46 150 -52 126 -42 100 Z" fill="' + sw + '" stroke="' + INK + '" stroke-width="2.3" stroke-linejoin="round"/>'
          + '<path d="M62 90 C94 130 70 176 24 170 L14 148 C46 150 52 126 42 100 Z" fill="' + sw + '" stroke="' + INK + '" stroke-width="2.3" stroke-linejoin="round"/>'
          + '<ellipse cx="-24" cy="160" rx="18" ry="12" fill="#FFFFFF" stroke="' + INK + '" stroke-width="2.3"/><ellipse cx="24" cy="160" rx="18" ry="12" fill="#FFFFFF" stroke="' + INK + '" stroke-width="2.3"/>');
    var torso = '<path d="M-74 170 C-74 84 -52 56 0 56 C52 56 74 84 74 170 Z" fill="' + sw + '" stroke="' + INK + '" stroke-width="2.3" stroke-linejoin="round"/>'
      + '<rect x="-12" y="34" width="24" height="26" fill="#FFFFFF" stroke="' + INK + '" stroke-width="2.2"/>';
    var head = '<circle cx="0" cy="0" r="43" fill="#FFFFFF" stroke="' + INK + '" stroke-width="2.4"/>';
    var dark = sw === '#1a1a1a';
    var detail = (dark ? '<path d="M-34 96 Q-30 126 -36 156 M30 92 Q36 124 30 156 M-6 112 Q0 132 -4 160" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".85"/>' : '<path d="M-34 96 Q-30 126 -36 156 M30 92 Q36 124 30 156 M-6 112 Q0 132 -4 160" fill="none" stroke="#141414" stroke-width="2" stroke-linecap="round"/>')
      + '<path d="M-26 -30 Q-12 -40 6 -36" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" opacity=".7"/>';
    return '<g transform="translate(' + o.x + ' ' + o.y + ') scale(' + s + ')" filter="url(#stk)">' + back + torso + detail + head + bangs + cap + glasses + face + arms + (o.extra || '') + '</g>';
  }

  function sparkle(x, y, r, c) {
    return '<path d="M' + x + ' ' + (y - r) + ' Q' + x + ' ' + y + ' ' + (x + r) + ' ' + y + ' Q' + x + ' ' + y + ' ' + x + ' ' + (y + r) + ' Q' + x + ' ' + y + ' ' + (x - r) + ' ' + y + ' Q' + x + ' ' + y + ' ' + x + ' ' + (y - r) + ' Z" fill="' + '#fff' + '" stroke="' + INK + '" stroke-width="1.8" stroke-linejoin="round"/>';
  }
  function grain(n) {
    var l = '';
    for (var i = 0; i < n; i++) l += '<path d="M0 ' + (i * 9 + 4) + ' C150 ' + (i * 9 - 3) + ' 300 ' + (i * 9 + 9) + ' 600 ' + (i * 9 + 2) + '" />';
    return l;
  }
  var DEFS = '<defs>'
    + '<filter id="stk" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency=".04" numOctaves="2" seed="3" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="2.2"/></filter><filter id="b2"><feGaussianBlur stdDeviation="2.4"/></filter>'
    + '<filter id="b3"><feGaussianBlur stdDeviation="3"/></filter><filter id="b8"><feGaussianBlur stdDeviation="8"/></filter><filter id="b16"><feGaussianBlur stdDeviation="16"/></filter>'
    + '<filter id="gr" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="4"/><feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 .5 0"/></filter>'
    + '<radialGradient id="vg" cx="50%" cy="48%" r="75%"><stop offset="60%" stop-color="#000" stop-opacity="0"/><stop offset="100%" stop-color="#000" stop-opacity=".38"/></radialGradient>'
    + '<linearGradient id="wood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d49a58"/><stop offset="1" stop-color="#a8692f"/></linearGradient>'
    + '<linearGradient id="slat" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#5a3322"/><stop offset=".5" stop-color="#8d5a3b"/><stop offset="1" stop-color="#4a2a1c"/></linearGradient>'
    + '</defs>';
  var FINISH = '<rect width="600" height="450" fill="url(#vg)"/><rect width="600" height="450" filter="url(#gr)" opacity=".14"/>';

  var SCENES = {
    notebook: function () {
      var lines = '', i;
      for (i = 0; i < 9; i++) lines += '<path d="M-232 ' + (-100 + i * 30) + ' H-30 M30 ' + (-100 + i * 30) + ' H232" stroke="#b9b9b9" stroke-width="1.6"/>';
      var checks = '';
      var txt = ['M-210 -74 q10 -10 18 0 t18 0 t18 0 t18 0 t18 0 t18 0', 'M-210 -44 q10 -10 18 0 t18 0 t18 0 t18 0 t18 0', 'M-210 -14 q10 -10 18 0 t18 0 t18 0 t18 0 t18 0 t18 0 t18 0', 'M-210 16 q10 -10 18 0 t18 0 t18 0 t18 0', 'M-210 46 q10 -10 18 0 t18 0 t18 0 t18 0 t18 0 t18 0'];
      for (i = 0; i < txt.length; i++) {
        checks += '<rect x="-228" y="' + (-84 + i * 30) + '" width="12" height="12" rx="2" fill="#fff" stroke="' + INK + '" stroke-width="2"/>';
        if (i < 3) checks += '<path d="M-226 ' + (-78 + i * 30) + ' l4 5 l9 -12" fill="none" stroke="' + INK + '" stroke-width="2.4" stroke-linecap="round"/>';
        checks += '<path d="' + txt[i].replace('M-210', 'M-198') + '" fill="none" stroke="' + INK + '" stroke-width="2" stroke-linecap="round" transform="translate(0 -3)"/>';
      }
      return '<g filter="url(#b2)"><rect width="600" height="450" fill="url(#wood)"/><g stroke="#7a4a20" stroke-width="2" opacity=".35">' + grain(50) + '</g>'
        + '<g filter="url(#b8)" opacity=".5"><rect x="-20" y="-20" width="140" height="120" fill="#2f7a3a"/></g></g>'
        + '<g transform="translate(300 232) rotate(-4)" filter="url(#stk)">'
        + '<rect x="-258" y="-150" width="516" height="318" rx="10" fill="#1a1a1a" transform="translate(6 8)" opacity=".25"/>'
        + '<path d="M-250 -140 H-4 Q0 -136 0 -128 V158 Q-4 150 -14 150 H-250 Z" fill="#fff" stroke="' + INK + '" stroke-width="2.4" stroke-linejoin="round"/>'
        + '<path d="M250 -140 H4 Q0 -136 0 -128 V158 Q4 150 14 150 H250 Z" fill="#fff" stroke="' + INK + '" stroke-width="2.4" stroke-linejoin="round"/>'
        + '<g transform="translate(0 20)">' + lines + '</g>'
        + '<g transform="translate(0 20)">' + checks + '</g>'
        + '<text x="120" y="-96" font-size="34" font-weight="900" font-family="sans-serif" fill="' + INK + '" text-anchor="middle" transform="rotate(-3 120 -96)">2026 GOALS</text>'
        + '<path d="M52 -84 H190" stroke="' + INK + '" stroke-width="3" stroke-linecap="round"/>'
        + '<g transform="translate(110 20) rotate(5)"><rect x="-44" y="-40" width="88" height="84" fill="#fff" stroke="' + INK + '" stroke-width="2.2"/><path d="M-30 -18 H30 M-30 2 H24 M-30 22 H12" stroke="' + INK + '" stroke-width="2" stroke-linecap="round"/></g>'
        + '</g>'
        + '<g filter="url(#stk)" transform="translate(520 330) rotate(-35)"><rect x="-90" y="-6" width="180" height="12" rx="6" fill="#fff" stroke="' + INK + '" stroke-width="2.4"/><path d="M90 -6 L112 0 L90 6 Z" fill="' + INK + '"/><rect x="-90" y="-6" width="40" height="12" rx="6" fill="' + INK + '"/></g>'
        + '<g filter="url(#stk)" transform="translate(80 80)"><circle r="46" fill="#fff" stroke="' + INK + '" stroke-width="2.4"/><circle r="34" fill="#4a2a1c" stroke="' + INK + '" stroke-width="2"/><path d="M44 -14 q26 -2 26 18 q0 20 -26 18" fill="none" stroke="' + INK + '" stroke-width="5"/><path d="M-12 -6 q8 10 0 20 M6 -10 q8 12 0 22" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".7"/></g>'
        + sparkle(520, 90, 14) + sparkle(60, 300, 11) + sparkle(540, 220, 9);
    },
    friends: function () {
      return '<g filter="url(#b2)">' + '<rect width="600" height="450" fill="#cdb79a"/><rect width="600" height="450" fill="#e6d6bb" opacity=".5"/>'
        + '<g filter="url(#b3)"><ellipse cx="40" cy="60" rx="70" ry="60" fill="#3f7a3a"/><ellipse cx="560" cy="80" rx="60" ry="70" fill="#4b8a44"/></g>'
        + '<g transform="translate(120 20)"><path d="M0 0 H100 V60 Q100 110 50 124 Q0 110 0 60 Z" fill="#0f5a3c" stroke="#0a3d29" stroke-width="3"/><circle cx="50" cy="44" r="26" fill="#d9ead9"/><path d="M26 86 H74" stroke="#d9ead9" stroke-width="8" stroke-linecap="round"/></g>'
        + '<rect x="60" y="250" width="130" height="90" rx="30" fill="#6b3a2e" stroke="#4a261d" stroke-width="3"/><rect x="410" y="250" width="130" height="90" rx="30" fill="#6b3a2e" stroke="#4a261d" stroke-width="3"/>' + '</g>'
        + girl({ x: 210, y: 168, s: 1.12, hair: 'long', sweater: '#1a1a1a', extra: '<g><circle cx="0" cy="150" r="0"/><rect x="-14" y="120" width="28" height="36" rx="5" fill="#fff" stroke="' + INK + '" stroke-width="2.2"/><rect x="-14" y="128" width="28" height="12" fill="#1a1a1a"/></g>' })
        + girl({ x: 400, y: 160, s: 1.12, hair: 'bun', sweater: '#FFFFFF' })
        + '<ellipse cx="300" cy="330" rx="330" ry="40" fill="#e0ad6b" stroke="#8a5a2a" stroke-width="3"/><path d="M0 330 H600 V450 H0 Z" fill="url(#wood)"/><path d="M0 330 Q300 366 600 330" fill="none" stroke="#8a5a2a" stroke-width="3"/><g stroke="#7a4a20" stroke-width="2" opacity=".3" transform="translate(0 350)">' + grain(11) + '</g>'
        + '<g filter="url(#stk)"><g transform="translate(240 372)"><path d="M-22 -64 L-17 0 Q0 8 17 0 L22 -64 Z" fill="rgba(255,255,255,.85)" stroke="' + INK + '" stroke-width="2.3" stroke-linejoin="round"/><path d="M-20 -40 L-17 0 Q0 8 17 0 L20 -40 Z" fill="#d9b48a"/><ellipse cx="0" cy="-64" rx="22" ry="5" fill="#fff" stroke="' + INK + '" stroke-width="2.3"/><path d="M6 -64 L14 -96" stroke="' + INK + '" stroke-width="3.4" stroke-linecap="round"/><circle cx="-8" cy="-6" r="3.2" fill="#141414"/><circle cx="2" cy="-3" r="3.2" fill="#141414"/><circle cx="10" cy="-8" r="3.2" fill="#141414"/></g><g transform="translate(360 372)"><path d="M-22 -64 L-17 0 Q0 8 17 0 L22 -64 Z" fill="rgba(255,255,255,.85)" stroke="' + INK + '" stroke-width="2.3" stroke-linejoin="round"/><path d="M-20 -40 L-17 0 Q0 8 17 0 L20 -40 Z" fill="#d9b48a"/><ellipse cx="0" cy="-64" rx="22" ry="5" fill="#fff" stroke="' + INK + '" stroke-width="2.3"/><path d="M6 -64 L14 -96" stroke="' + INK + '" stroke-width="3.4" stroke-linecap="round"/><circle cx="-8" cy="-6" r="3.2" fill="#141414"/><circle cx="2" cy="-3" r="3.2" fill="#141414"/><circle cx="10" cy="-8" r="3.2" fill="#141414"/></g></g>'
        + sparkle(110, 190, 14) + sparkle(300, 150, 12) + sparkle(520, 210, 16) + sparkle(70, 330, 10);
    },
    concert: function () {
      var crowd = '';
      for (var i = 0; i < 12; i++) crowd += '<circle cx="' + (i * 56 - 10) + '" cy="' + (420 + (i % 3) * 10) + '" r="' + (34 + (i % 4) * 4) + '" fill="#0c0618"/>';
      return '<g filter="url(#b2)">' + '<rect width="600" height="450" fill="#1a1038"/><rect width="600" height="450" fill="#5b1f78" opacity=".55"/>'
        + '<g filter="url(#b8)" opacity=".5"><path d="M110 0 L40 450 L200 450 Z" fill="#ff6bb5"/><path d="M300 0 L230 450 L370 450 Z" fill="#7fe3ff"/><path d="M490 0 L430 450 L580 450 Z" fill="#ffd54a"/></g>'
        + '<g filter="url(#b8)"><circle cx="70" cy="90" r="30" fill="#ff6bb5"/><circle cx="520" cy="70" r="26" fill="#7fe3ff"/><circle cx="470" cy="190" r="20" fill="#ffd54a"/><circle cx="130" cy="220" r="18" fill="#c9a0ff"/></g>'
        + '<g filter="url(#b3)"><rect x="-10" y="380" width="620" height="80" fill="#0c0618"/>' + crowd + '</g>' + '</g>'
        + girl({ x: 300, y: 200, s: 1.28, hair: 'bob', sweater: '#1a1a1a', armsUp: true })
        + '<g filter="url(#stk)"><path d="M222 114 L226 36" stroke="' + INK + '" stroke-width="7" stroke-linecap="round"/><path d="M378 114 L374 36" stroke="' + INK + '" stroke-width="7" stroke-linecap="round"/>'
        + '<path d="M226 6 l7 14 l15 2 l-11 10 l3 15 l-14 -8 l-14 8 l3 -15 l-11 -10 l15 -2 z" fill="#FFFFFF" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>'
        + '<path d="M374 6 l7 14 l15 2 l-11 10 l3 15 l-14 -8 l-14 8 l3 -15 l-11 -10 l15 -2 z" fill="#FFFFFF" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/></g>'
        + '<rect x="-10" y="400" width="620" height="60" fill="#0c0618" filter="url(#b3)"/>'
        + sparkle(90, 160, 14, '#fff6a8') + sparkle(520, 150, 12, '#fff6a8');
    },
    sea: function () {
      var waves = '', i;
      for (i = 0; i < 7; i++) waves += '<path d="M0 ' + (292 + i * 20) + ' q30 -10 60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0" fill="none" stroke="#fff" stroke-width="2.2" opacity="' + (0.5 - i * 0.05) + '"/>';
      var refl = '';
      for (i = 0; i < 7; i++) refl += '<rect x="' + (300 - 80 + i * 8) + '" y="' + (268 + i * 17) + '" width="' + (160 - i * 16) + '" height="5" rx="2.5" fill="#ffe08a" opacity="' + (0.85 - i * 0.1) + '"/>';
      return '<defs><linearGradient id="sky2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5b57c9"/><stop offset=".55" stop-color="#ff7a8a"/><stop offset="1" stop-color="#ffc98a"/></linearGradient><linearGradient id="sea2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3f4fa8"/><stop offset="1" stop-color="#1c2a68"/></linearGradient></defs>'
        + '<g filter="url(#b2)"><rect width="600" height="450" fill="url(#sky2)"/><g filter="url(#b16)"><circle cx="300" cy="262" r="120" fill="#ffe08a" opacity=".7"/></g><circle cx="300" cy="264" r="50" fill="#ffe9a8"/>'
        + '<g filter="url(#b3)" opacity=".7"><ellipse cx="110" cy="110" rx="90" ry="14" fill="#ffd1d1"/><ellipse cx="480" cy="150" rx="100" ry="12" fill="#ffd1d1"/></g>'
        + '<rect x="0" y="264" width="600" height="186" fill="url(#sea2)"/>' + refl + waves + '</g>'
        + '<g filter="url(#stk)" transform="translate(470 120)"><path d="M0 0 q-14 -6 -26 4 M0 0 q14 -6 26 4" fill="none" stroke="' + INK + '" stroke-width="2.4" stroke-linecap="round"/></g>'
        + '<g filter="url(#stk)" transform="translate(130 150) scale(.8)"><path d="M0 0 q-14 -6 -26 4 M0 0 q14 -6 26 4" fill="none" stroke="' + INK + '" stroke-width="2.4" stroke-linecap="round"/></g>'
        + sparkle(110, 230, 13) + sparkle(500, 230, 11) + sparkle(380, 60, 9);
    },
    stadium: function () {
      var i, far = '', mid = '', dots = '';
      for (i = 0; i < 40; i++) far += '<circle cx="' + (i * 16 + (i % 3) * 3) + '" cy="' + (166 + (i % 4) * 9) + '" r="' + (4 + (i % 3)) + '" fill="' + ['#c45a3a', '#e8a070', '#7a8fc0', '#d98a5a'][i % 4] + '"/>';
      for (i = 0; i < 46; i++) mid += '<circle cx="' + (i * 14 + (i % 2) * 5) + '" cy="' + (346 + (i % 3) * 10) + '" r="' + (6 + (i % 2)) + '" fill="' + ['#d63a3a', '#f2f2f2', '#9c2424', '#222'][i % 4] + '"/>';
      var light = function (x, y, s) {
        var c = '';
        for (var r = 0; r < 3; r++) for (var k = 0; k < 4; k++) c += '<circle cx="' + (x - 18 * s + k * 12 * s) + '" cy="' + (y - 12 * s + r * 12 * s) + '" r="' + (4.6 * s) + '" fill="#fff"/>';
        return '<path d="M' + x + ' ' + (y + 20 * s) + ' V' + (y + 150 * s) + '" stroke="#2a2f3d" stroke-width="' + (6 * s) + '"/><rect x="' + (x - 24 * s) + '" y="' + (y - 20 * s) + '" width="' + (48 * s) + '" height="' + (40 * s) + '" rx="4" fill="#cfd6e6"/>' + c;
      };
      var fan = function (x, y, s, arm, stick) {
        var st = stick ? '<g transform="translate(' + (arm > 0 ? 44 : -44) + ' -118) rotate(' + (arm > 0 ? 14 : -14) + ')"><rect x="-8" y="-72" width="16" height="96" rx="8" fill="#fff" stroke="#141414" stroke-width="2.4"/><path d="M-8 -40 H8 M-8 -20 H8" stroke="#141414" stroke-width="1.6"/></g>' : '';
        return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')" filter="url(#stk)"><path d="M-62 120 C-62 60 -34 38 0 38 C34 38 62 60 62 120 Z" fill="#141414" stroke="#fff" stroke-width="2"/>'
          + '<circle cx="0" cy="0" r="34" fill="#141414" stroke="#fff" stroke-width="2"/><path d="M-20 -22 Q-4 -34 14 -26" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" opacity=".8"/>'
          + '<path d="M' + (arm > 0 ? 40 : -40) + ' 70 C' + (arm > 0 ? 70 : -70) + ' 40 ' + (arm > 0 ? 70 : -70) + ' -40 ' + (arm > 0 ? 50 : -50) + ' -100" fill="none" stroke="#141414" stroke-width="22" stroke-linecap="round"/>'
          + '<path d="M' + (arm > 0 ? 40 : -40) + ' 70 C' + (arm > 0 ? 70 : -70) + ' 40 ' + (arm > 0 ? 70 : -70) + ' -40 ' + (arm > 0 ? 50 : -50) + ' -100" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" opacity=".7" transform="translate(' + (arm > 0 ? 8 : -8) + ' 0)"/>'
          + st + '</g>';
      };
      return '<g filter="url(#b2)"><rect width="600" height="450" fill="#04060d"/>'
        + '<g filter="url(#b8)" opacity=".9"><circle cx="82" cy="72" r="46" fill="#fff6d8"/><circle cx="398" cy="86" r="34" fill="#fff6d8"/></g>'
        + light(82, 72, 1) + light(398, 86, .8)
        + '<rect x="0" y="150" width="600" height="86" fill="#1a1c28"/><g filter="url(#b3)">' + far + '</g>'
        + '<g><rect x="456" y="64" width="128" height="86" fill="#15192a"/><rect x="466" y="74" width="98" height="58" fill="#cfe6ff"/><circle cx="515" cy="100" r="12" fill="#f4d7b6"/><rect x="494" y="112" width="42" height="20" rx="6" fill="#3a4a6a"/><rect x="578" y="70" width="14" height="84" fill="#d63a3a"/></g>'
        + '<path d="M0 236 Q300 206 600 232 V350 H0 Z" fill="#2c7a39"/><path d="M0 236 Q300 206 600 232" fill="none" stroke="#12331a" stroke-width="10"/>'
        + '<ellipse cx="300" cy="288" rx="118" ry="34" fill="#c98d52"/><ellipse cx="300" cy="284" rx="64" ry="18" fill="#2c7a39"/><path d="M300 262 L408 288 L300 314 L192 288 Z" fill="none" stroke="#fff" stroke-width="2.4" opacity=".8"/>'
        + '<g fill="#fff" opacity=".9"><circle cx="300" cy="262" r="3"/><circle cx="410" cy="288" r="3"/><circle cx="190" cy="288" r="3"/><circle cx="260" cy="236" r="2.4"/><circle cx="352" cy="240" r="2.4"/></g>'
        + '<rect x="0" y="330" width="600" height="120" fill="#1a1115"/><g filter="url(#b3)">' + mid + '</g></g>'
        + fan(90, 360, 1.05, 1, true) + fan(250, 392, 1.15, -1, false) + fan(430, 372, 1.1, 1, true) + fan(560, 400, 1.2, -1, true)
        + '<g filter="url(#stk)" transform="translate(180 420)"><rect x="-6" y="-80" width="14" height="86" rx="7" fill="#fff" stroke="#141414" stroke-width="2.2" transform="rotate(-18)"/></g>'
        + sparkle(300, 60, 10) + sparkle(30, 160, 9) + sparkle(520, 170, 9);
    },
    beach: function () {
      var refl = '';
      for (var i = 0; i < 6; i++) refl += '<rect x="' + (300 - 70 + i * 6) + '" y="' + (262 + i * 14) + '" width="' + (140 - i * 12) + '" height="5" rx="2.5" fill="#ffe08a" opacity="' + (0.8 - i * 0.1) + '"/>';
      return '<g filter="url(#b2)">' + '<defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5b57c9"/><stop offset=".55" stop-color="#ff7a8a"/><stop offset="1" stop-color="#ffc98a"/></linearGradient><linearGradient id="sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3f4fa8"/><stop offset="1" stop-color="#1f2b6b"/></linearGradient></defs>'
        + '<rect width="600" height="450" fill="url(#sky)"/>'
        + '<g filter="url(#b16)"><circle cx="300" cy="250" r="110" fill="#ffe08a" opacity=".7"/></g><circle cx="300" cy="252" r="46" fill="#ffe9a8"/>'
        + '<g filter="url(#b3)" opacity=".7"><ellipse cx="110" cy="110" rx="90" ry="14" fill="#ffd1d1"/><ellipse cx="480" cy="150" rx="100" ry="12" fill="#ffd1d1"/></g>'
        + '<rect x="0" y="252" width="600" height="120" fill="url(#sea)"/>' + refl + '</g>'
        + '<path d="M0 352 Q150 338 300 352 T600 346 V450 H0 Z" fill="#ecc38a"/><path d="M0 352 Q150 330 300 352 T600 346" fill="none" stroke="#c99a5a" stroke-width="3"/>'
        + girl({ x: 300, y: 230, s: 1.3, hair: 'long', sweater: '#ffffff', armUp: true, extra: '<g transform="translate(86 -78)"><path d="M-14 -4 L0 46 L14 -4 Z" fill="#FFFFFF" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/><circle cx="0" cy="-12" r="19" fill="#FFFFFF" stroke="' + INK + '" stroke-width="2.2"/><circle cx="0" cy="-34" r="14" fill="#FFFFFF" stroke="' + INK + '" stroke-width="2.2"/></g>' })
        + sparkle(110, 200, 13, '#fff6a8') + sparkle(500, 230, 11, '#fff6a8');
    }
  };

  window.SampleScene = function (kind) {
    var fn = SCENES[kind] || SCENES.notebook;
    var svg = '<svg xmlns="http://www.w3.org/2000/svg" width="600" height="450" viewBox="0 0 600 450">' + DEFS + fn() + FINISH + '</svg>';
    return 'data:image/svg+xml;utf8,' + encodeURIComponent(svg);
  };
})();
