/* ✏️ 손그림 느낌의 인물 스티커 (SVG) — 크림색 면 + 검은 윤곽선, 살짝 일렁이는 손맛 */
(function () {
  'use strict';
  var INK = '#161616', CREAM = '#FFFBEA', PINK = '#FF4D8D', LIME = '#D9F950', SKY = '#9BE7F0', GOLD = '#FFD54A';
  var uid = 0;

  // ---- 공통 몸체 (170x260 좌표, 중심 x=100)
  var HEAD = '<circle cx="100" cy="56" r="28"/>';
  var FACE = '<circle cx="90" cy="60" r="2.4" fill="' + INK + '" stroke="none"/><circle cx="110" cy="60" r="2.4" fill="' + INK + '" stroke="none"/><path d="M93 70 Q100 76 107 70" fill="none"/>'
           + '<ellipse cx="84" cy="68" rx="4" ry="2.6" fill="' + PINK + '" stroke="none" opacity=".55"/><ellipse cx="116" cy="68" rx="4" ry="2.6" fill="' + PINK + '" stroke="none" opacity=".55"/>';
  var HAIR = {
    bob: '<path d="M70 58 C66 20 134 20 130 58 C124 44 112 38 100 38 C88 38 76 44 70 58 Z"/><path d="M70 58 C66 74 70 82 77 86 M130 58 C134 74 130 82 123 86" fill="none"/>',
    pony: '<path d="M71 56 C68 22 132 22 129 56 C122 42 112 38 100 38 C88 38 78 42 71 56 Z"/><path d="M128 48 Q158 46 150 84 Q146 66 130 62 Z"/>',
    short: '<path d="M72 54 C68 22 132 22 128 54 C120 42 110 36 100 38 C90 36 80 42 72 54 Z"/><path d="M96 38 Q100 28 106 36" fill="none"/>'
  };
  var TORSO = '<path d="M68 96 Q100 84 132 96 L140 172 Q100 182 60 172 Z"/>';
  var LEGS = '<path d="M76 176 L72 244 L92 244 L98 178 Z"/><path d="M102 178 L108 244 L128 244 L124 176 Z"/>'
           + '<ellipse cx="80" cy="250" rx="17" ry="7"/><ellipse cx="120" cy="250" rx="17" ry="7"/>';
  var ARM_L = '<path d="M68 100 Q44 136 54 168 L68 166 Q62 138 80 112 Z"/>';
  var ARM_R = '<path d="M132 100 Q156 136 146 168 L132 166 Q138 138 120 112 Z"/>';
  var ARMS_HOLD = '<path d="M68 100 Q46 140 84 158 L90 146 Q68 136 80 112 Z"/><path d="M132 100 Q154 140 116 158 L110 146 Q132 136 120 112 Z"/>';
  var ARM_R_UP = '<path d="M132 98 Q172 96 176 58 L162 54 Q158 80 124 90 Z"/><circle cx="170" cy="50" r="9"/>';
  var ARM_L_UP = '<path d="M68 98 Q28 96 24 58 L38 54 Q42 80 76 90 Z"/><circle cx="30" cy="50" r="9"/>';

  var sparkle = function (x, y, s) { return '<path d="M' + x + ' ' + (y - s) + ' L' + (x + s * .28) + ' ' + (y - s * .28) + ' L' + (x + s) + ' ' + y + ' L' + (x + s * .28) + ' ' + (y + s * .28) + ' L' + x + ' ' + (y + s) + ' L' + (x - s * .28) + ' ' + (y + s * .28) + ' L' + (x - s) + ' ' + y + ' L' + (x - s * .28) + ' ' + (y - s * .28) + ' Z" fill="' + GOLD + '"/>'; };

  var POSES = {
    wave: { hair: 'bob', body: TORSO + LEGS + ARM_L + ARM_R_UP,
            extra: '<path d="M186 36 Q194 28 196 20 M182 28 Q186 18 190 14" fill="none"/>' + sparkle(34, 120, 8) },
    reading: { hair: 'bob', body: TORSO + LEGS + ARMS_HOLD,
            extra: '<path d="M66 134 L100 146 L134 134 L134 168 L100 180 L66 168 Z" fill="#fff"/><path d="M100 146 L100 180" fill="none"/><path d="M74 146 L94 153 M74 156 L94 163 M106 153 L126 146 M106 163 L126 156" fill="none" stroke-width="2"/>' },
    music: { hair: 'short', body: TORSO + LEGS + ARM_L + ARM_R,
            extra: '<path d="M64 56 C60 14 140 14 136 56" fill="none" stroke-width="6"/><ellipse cx="64" cy="62" rx="9" ry="14" fill="' + INK + '"/><ellipse cx="136" cy="62" rx="9" ry="14" fill="' + INK + '"/>'
                 + '<path d="M170 96 L170 132 M170 96 L190 102 L190 112" fill="none"/><ellipse cx="162" cy="134" rx="9" ry="6.5" fill="' + INK + '"/>'
                 + '<path d="M26 120 L26 150 M26 120 L42 126" fill="none"/><ellipse cx="19" cy="152" rx="8" ry="6" fill="' + INK + '"/>' },
    fan: { hair: 'pony', body: TORSO + LEGS + ARM_L + ARM_R_UP,
            extra: '<path d="M170 28 C150 12 148 -6 164 4 C170 -4 188 2 182 18 C180 24 176 28 170 34 Z" transform="translate(0 6)" fill="' + PINK + '"/>' + sparkle(34, 96, 9) + sparkle(190, 112, 6) },
    sport: { hair: 'short', body: TORSO + LEGS + ARMS_HOLD,
            extra: '<path d="M70 46 Q100 18 130 46 L152 52 L130 56 Q100 44 70 56 Z" fill="' + LIME + '"/><circle cx="100" cy="150" r="22" fill="#fff"/><path d="M100 134 L113 143 L108 158 L92 158 L87 143 Z" fill="' + INK + '" stroke-width="2"/>' },
    travel: { hair: 'pony', body: TORSO + LEGS + ARM_L + '<path d="M132 100 Q156 140 150 188 L136 186 Q140 144 120 112 Z"/>',
            extra: '<rect x="128" y="186" width="52" height="58" rx="9" fill="' + LIME + '"/><path d="M142 186 L142 174 L166 174 L166 186" fill="none"/><path d="M128 206 L180 206 M128 226 L180 226" fill="none" stroke-width="2.4"/><circle cx="140" cy="248" r="4" fill="' + INK + '"/><circle cx="168" cy="248" r="4" fill="' + INK + '"/>'
                 + '<path d="M60 36 Q100 6 140 36 L150 42 L50 42 Z" fill="' + GOLD + '"/>' },
    movie: { hair: 'bob', body: TORSO + LEGS + ARMS_HOLD,
            extra: '<path d="M64 132 L72 184 L128 184 L136 132 Z" fill="#fff"/><path d="M80 132 L84 184 M100 132 L100 184 M120 132 L116 184" fill="none" stroke="' + PINK + '" stroke-width="7"/><path d="M64 132 L72 184 L128 184 L136 132 Z" fill="none"/>'
                 + '<circle cx="76" cy="126" r="10"/><circle cx="92" cy="119" r="11"/><circle cx="110" cy="121" r="10"/><circle cx="124" cy="128" r="9"/>' },
    shopping: { hair: 'short', body: TORSO + LEGS + '<path d="M68 100 Q40 140 40 184 L54 184 Q58 144 80 112 Z"/><path d="M132 100 Q160 140 160 184 L146 184 Q142 144 120 112 Z"/>',
            extra: '<path d="M44 184 Q38 168 56 168 Q72 168 66 184" fill="none"/><rect x="22" y="182" width="50" height="58" rx="5" fill="' + PINK + '"/><path d="M22 182 L72 182" fill="none"/>'
                 + '<path d="M134 184 Q128 168 146 168 Q162 168 156 184" fill="none"/><rect x="128" y="182" width="50" height="58" rx="5" fill="' + LIME + '"/><path d="M142 204 L164 204" fill="none" stroke-width="2.4"/>' },
    star: { hair: 'pony', body: TORSO + LEGS + ARM_L + ARM_R_UP,
            extra: '<path d="M150 8 L190 8 L184 34 Q170 48 156 34 Z" fill="' + GOLD + '"/><path d="M170 44 L170 52 M160 54 L180 54" fill="none"/><path d="M150 12 Q138 12 140 26 Q142 32 152 30 M190 12 Q202 12 200 26 Q198 32 188 30" fill="none"/>' + sparkle(34, 100, 9) }
  };

  function make(kind, opts) {
    opts = opts || {};
    var pose = POSES[kind] || POSES.wave;
    var id = 'dwob' + (++uid);
    var inner = pose.body + HEAD + HAIR[pose.hair || 'bob'] + FACE + (pose.extra || '');
    var h = opts.h || 120, w = Math.round(h * 210 / 262);
    var tr = opts.flip ? ' transform="translate(210 0) scale(-1 1)"' : '';
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="-4 -6 210 262" width="' + w + '" height="' + h + '" fill="' + CREAM + '" stroke="' + INK + '" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round" style="overflow:visible;display:block" aria-hidden="true">'
      + '<defs><filter id="' + id + '" x="-8%" y="-8%" width="116%" height="116%"><feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves="2" seed="' + ((uid % 7) + 2) + '" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="2.6"/></filter></defs>'
      + '<g filter="url(#' + id + ')"><g' + tr + '>' + inner + '</g></g></svg>';
  }

  var SECTION_KIND = { sec1: 'star', sec2: 'music', sec3: 'fan', sec4: 'sport', sec5: 'travel', sec6: 'movie', sec7: 'reading', sec_spend: 'shopping', sec8: 'star', sec9: 'wave' };
  var CYCLE = ['reading', 'wave', 'music', 'fan', 'travel', 'movie', 'sport', 'shopping', 'star'];

  window.Doodle = {
    svg: make,
    kindFor: function (secId) { return SECTION_KIND[secId] || 'wave'; },
    cycle: function (i) { return CYCLE[((i % CYCLE.length) + CYCLE.length) % CYCLE.length]; },
    kinds: Object.keys(POSES)
  };
})();
