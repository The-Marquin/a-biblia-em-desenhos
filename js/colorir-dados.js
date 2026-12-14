/* Desenhos para colorir. Cada desenho é um SVG de 400x300.
   Tudo com class="p" é uma área que pode ser pintada; class="l" é só traço.
   Para criar outro desenho, acrescente um item nesta lista. */
var COLORIR = (function () {
  /* faixa do arco-íris entre dois raios */
  function faixa(cx, cy, r1, r2) {
    return `<path class="p" d="M${cx - r1} ${cy} A${r1} ${r1} 0 0 1 ${cx + r1} ${cy} L${cx + r2} ${cy} A${r2} ${r2} 0 0 0 ${cx - r2} ${cy}Z"/>`;
  }
  /* estrela de 5 pontas */
  function estrela(cx, cy, r) {
    let d = '';
    for (let i = 0; i < 10; i++) {
      const a = -Math.PI / 2 + i * Math.PI / 5, k = i % 2 ? r * .45 : r;
      d += (i ? 'L' : 'M') + (cx + k * Math.cos(a)).toFixed(1) + ' ' + (cy + k * Math.sin(a)).toFixed(1);
    }
    return `<path class="p" d="${d}Z"/>`;
  }
  /* juba ou nuvem com bordas redondinhas */
  function babado(cx, cy, r, n, onda) {
    let d = '';
    for (let i = 0; i <= n; i++) {
      const a = i * 2 * Math.PI / n, x = cx + r * Math.cos(a), y = cy + r * Math.sin(a);
      if (!i) { d = `M${x.toFixed(1)} ${y.toFixed(1)}`; continue; }
      const m = (i - .5) * 2 * Math.PI / n, qx = cx + (r + onda) * Math.cos(m), qy = cy + (r + onda) * Math.sin(m);
      d += `Q${qx.toFixed(1)} ${qy.toFixed(1)} ${x.toFixed(1)} ${y.toFixed(1)}`;
    }
    return `<path class="p" d="${d}Z"/>`;
  }
  const nuvem = (x, y, e) => `<path class="p" d="M${x} ${y} q${-22 * e} 0 ${-22 * e} ${-14 * e} q0 ${-16 * e} ${20 * e} ${-14 * e} q${6 * e} ${-16 * e} ${26 * e} ${-12 * e} q${16 * e} ${-10 * e} ${30 * e} ${4 * e} q${20 * e} ${-2 * e} ${20 * e} ${16 * e} q0 ${20 * e} ${-20 * e} ${20 * e}Z"/>`;
  /* pessoa simples: túnica, cabeça e manto na cabeça */
  function pessoa(x, y, e, barba) {
    const s = (v) => (v * e).toFixed(1);
    return `<path class="p" d="M${x - 16 * e} ${y + 70 * e} L${x - 10 * e} ${y + 18 * e} Q${x} ${y + 10 * e} ${x + 10 * e} ${y + 18 * e} L${x + 16 * e} ${y + 70 * e}Z"/>
      <path class="p" d="M${x - 5 * e} ${y + 22 * e} L${x - 8 * e} ${y + 70 * e} L${x + 8 * e} ${y + 70 * e} L${x + 5 * e} ${y + 22 * e}Z"/>
      <path class="p" d="M${x - 15 * e} ${y + 14 * e} Q${x - 16 * e} ${y - 16 * e} ${x} ${y - 16 * e} Q${x + 16 * e} ${y - 16 * e} ${x + 15 * e} ${y + 14 * e} Q${x} ${y + 6 * e} ${x - 15 * e} ${y + 14 * e}Z"/>
      <circle class="p" cx="${x}" cy="${y}" r="${s(10)}"/>
      ${barba ? `<path class="p" d="M${x - 9 * e} ${y + 2 * e} Q${x} ${y + 22 * e} ${x + 9 * e} ${y + 2 * e} Q${x} ${y + 8 * e} ${x - 9 * e} ${y + 2 * e}Z"/>` : ''}
      <circle class="l olho" cx="${x - 3.5 * e}" cy="${y - 1 * e}" r="${s(1.3)}"/><circle class="l olho" cx="${x + 3.5 * e}" cy="${y - 1 * e}" r="${s(1.3)}"/>`;
  }
  function ovelha(x, y, e) {
    return `<path class="l" d="M${x - 14 * e} ${y + 14 * e} v${16 * e} M${x - 4 * e} ${y + 16 * e} v${15 * e} M${x + 8 * e} ${y + 16 * e} v${15 * e} M${x + 18 * e} ${y + 14 * e} v${16 * e}"/>
      ${babado(x, y, 22 * e, 11, 6 * e)}
      <ellipse class="p" cx="${x - 26 * e}" cy="${y - 6 * e}" rx="${9 * e}" ry="${12 * e}"/>
      <circle class="l olho" cx="${x - 29 * e}" cy="${y - 9 * e}" r="${1.4 * e}"/>`;
  }

  function peixe(x, y, e, vira) {
    const k = vira ? -1 : 1;
    return `<path class="p" d="M${x - 18 * e * k} ${y} Q${x} ${y - 14 * e} ${x + 16 * e * k} ${y} Q${x} ${y + 14 * e} ${x - 18 * e * k} ${y}Z"/>
      <path class="p" d="M${x + 14 * e * k} ${y} L${x + 26 * e * k} ${y - 9 * e} L${x + 26 * e * k} ${y + 9 * e}Z"/>
      <circle class="l olho" cx="${x - 9 * e * k}" cy="${y - 2 * e}" r="${1.8 * e}"/>`;
  }
  function coroa(x, y, e) {
    return `<path class="p" d="M${x - 11 * e} ${y - 8 * e} L${x - 13 * e} ${y - 22 * e} L${x - 6 * e} ${y - 15 * e} L${x} ${y - 24 * e} L${x + 6 * e} ${y - 15 * e} L${x + 13 * e} ${y - 22 * e} L${x + 11 * e} ${y - 8 * e}Z"/>`;
  }
  function anjo(x, y, e) {
    return `<path class="p" d="M${x - 6 * e} ${y + 22 * e} Q${x - 44 * e} ${y - 8 * e} ${x - 56 * e} ${y + 28 * e} Q${x - 30 * e} ${y + 34 * e} ${x - 6 * e} ${y + 38 * e}Z"/>
      <path class="p" d="M${x + 6 * e} ${y + 22 * e} Q${x + 44 * e} ${y - 8 * e} ${x + 56 * e} ${y + 28 * e} Q${x + 30 * e} ${y + 34 * e} ${x + 6 * e} ${y + 38 * e}Z"/>
      ${pessoa(x, y, e, false)}
      <ellipse class="p" cx="${x}" cy="${y - 20 * e}" rx="${13 * e}" ry="${4.5 * e}"/>`;
  }
  function flor(x, y, e) {
    return `<path class="l" d="M${x} ${y + 30 * e} V${y}"/>${babado(x, y, 8 * e, 6, 6 * e)}<circle class="p" cx="${x}" cy="${y}" r="${5 * e}"/>`;
  }

  return [
    { id: 'arca', t: 'A arca de Noé', r: 'Gênesis 9:13', svg: `
      <rect class="p" width="400" height="300"/>
      ${faixa(200, 200, 160, 148)}${faixa(200, 200, 148, 136)}${faixa(200, 200, 136, 124)}${faixa(200, 200, 124, 112)}${faixa(200, 200, 112, 100)}
      <circle class="p" cx="356" cy="48" r="24"/>
      <path class="l" d="M356 12v-8M356 92v-8M320 48h-8M400 48h-8M330 22l-6-6M382 22l6-6M330 74l-6 6M382 74l6 6"/>
      ${nuvem(70, 72, 1.1)}
      <rect class="p" x="268" y="60" width="14" height="70"/><ellipse class="p" cx="282" cy="58" rx="16" ry="9"/><path class="l" d="M272 52l-4-10M280 50l2-10"/>
      <rect class="p" x="120" y="122" width="160" height="56"/>
      <path class="p" d="M104 126 L200 84 L296 126Z"/>
      <rect class="p" x="140" y="136" width="30" height="22" rx="4"/><rect class="p" x="226" y="134" width="32" height="44" rx="4"/>
      <path class="p" d="M58 176 H342 L312 236 H88Z"/>
      <path class="l" d="M72 196 H330 M80 216 H320"/>
      <path class="p" d="M84 116 Q98 100 118 108 L134 102 L126 116 Q108 126 84 116Z"/><path class="p" d="M98 110 Q104 92 116 102Z"/><ellipse class="p" cx="140" cy="102" rx="7" ry="3.5"/>
      <path class="p" d="M0 222 Q25 210 50 222 T100 222 T150 222 T200 222 T250 222 T300 222 T350 222 T400 222 V300 H0Z"/>
      <path class="l" d="M30 255 q15 -8 30 0 M140 270 q15 -8 30 0 M260 252 q15 -8 30 0 M330 278 q15 -8 30 0"/>` },

    { id: 'criacao', t: 'Deus cria o mundo', r: 'Gênesis 1:1', svg: `
      <rect class="p" width="400" height="300"/>
      <circle class="p" cx="62" cy="58" r="30"/>
      <path class="l" d="M62 16v-10M62 100v10M20 58h-10M104 58h10M32 28l-7-7M92 28l7-7M32 88l-7 7M92 88l7 7"/>
      <path class="p" d="M332 26 A26 26 0 1 0 356 74 A21 21 0 1 1 332 26Z"/>
      ${estrela(262, 36, 11)}${estrela(380, 108, 9)}${estrela(220, 72, 7)}
      <path class="p" d="M120 178 L196 86 L272 178Z"/><path class="p" d="M196 86 L176 112 Q196 104 216 112Z"/>
      <path class="p" d="M220 178 L294 108 L368 178Z"/>
      <path class="l" d="M140 60 q9 -9 18 0 q9 -9 18 0 M250 120 q7 -7 14 0 q7 -7 14 0"/>
      <path class="p" d="M0 174 Q100 154 200 172 T400 166 V300 H0Z"/>
      <ellipse class="p" cx="292" cy="242" rx="86" ry="32"/>
      <path class="p" d="M262 242 Q278 228 296 240 L308 230 L306 254 L296 246 Q278 256 262 242Z"/><circle class="l olho" cx="272" cy="240" r="1.6"/>
      <rect class="p" x="54" y="168" width="20" height="64"/>
      ${babado(64, 146, 34, 10, 9)}
      <circle class="p" cx="50" cy="140" r="6"/><circle class="p" cx="80" cy="128" r="6"/><circle class="p" cx="72" cy="160" r="6"/>
      <path class="l" d="M140 278 v-30 M176 286 v-28"/>
      ${babado(140, 244, 9, 6, 5)}<circle class="p" cx="140" cy="244" r="5"/>
      ${babado(176, 254, 9, 6, 5)}<circle class="p" cx="176" cy="254" r="5"/>
      <ellipse class="p" cx="200" cy="208" rx="10" ry="6" transform="rotate(-30 200 208)"/><ellipse class="p" cx="214" cy="208" rx="10" ry="6" transform="rotate(30 214 208)"/><path class="l" d="M207 200 v18"/>` },

    { id: 'jonas', t: 'Jonas e o grande peixe', r: 'Jonas 2:10', svg: `
      <rect class="p" width="400" height="300"/>
      <circle class="p" cx="344" cy="50" r="26"/>
      ${nuvem(130, 60, 1)}${nuvem(250, 40, .8)}
      <path class="p" d="M0 120 Q30 110 60 120 T120 120 T180 120 T240 120 T300 120 T360 120 T420 120 V300 H0Z"/>
      <path class="p" d="M250 170 L336 120 Q318 172 336 226Z"/>
      <path class="p" d="M52 172 Q140 92 266 150 Q300 168 266 192 Q140 252 52 172Z"/>
      <path class="p" d="M74 188 Q160 230 250 188 Q160 210 74 188Z"/>
      <path class="p" d="M150 128 L176 96 L196 136Z"/>
      <path class="p" d="M160 202 L182 236 L204 206Z"/>
      <circle class="p" cx="104" cy="158" r="10"/><circle class="p" cx="106" cy="158" r="4.5"/>
      <path class="l" d="M54 172 Q66 176 78 172"/>
      <path class="l" d="M118 112 q-6 -16 -20 -22 M124 110 q0 -18 8 -28 M130 112 q8 -14 22 -18"/>
      <path class="p" d="M236 270 Q320 232 400 240 V300 H220Z"/>
      ${pessoa(352, 190, .9, true)}
      <path class="l" d="M20 250 q12 -7 24 0 M90 280 q12 -7 24 0 M170 262 q12 -7 24 0"/>` },

    { id: 'presepio', t: 'Nasce Jesus', r: 'Lucas 2:7', svg: `
      <rect class="p" width="400" height="300"/>
      ${estrela(200, 40, 22)}
      <path class="l" d="M200 6v-6M200 74v8M166 40h-8M234 40h8"/>
      ${estrela(70, 40, 8)}${estrela(330, 30, 8)}${estrela(360, 90, 6)}${estrela(40, 100, 6)}
      <rect class="p" x="92" y="112" width="216" height="132"/>
      <path class="p" d="M70 118 L200 62 L330 118Z"/>
      <rect class="p" x="94" y="116" width="14" height="128"/><rect class="p" x="292" y="116" width="14" height="128"/>
      <path class="p" d="M0 240 Q200 222 400 240 V300 H0Z"/>
      ${pessoa(138, 170, 1.05, false)}
      ${pessoa(262, 164, 1.1, true)}
      <path class="l" d="M290 140 V250 M290 140 q0 -14 10 -14 q10 0 10 10" style="stroke-width:5"/>
      <path class="p" d="M160 226 H240 L230 258 H170Z"/>
      <path class="l" d="M172 258 l-8 14 M228 258 l8 14"/>
      <path class="p" d="M156 228 Q200 206 244 228Z"/>
      <ellipse class="p" cx="206" cy="218" rx="22" ry="9"/>
      <circle class="p" cx="186" cy="213" r="9"/>
      ${ovelha(352, 262, .8)}` },

    { id: 'pastor', t: 'O bom pastor', r: 'João 10:11', svg: `
      <rect class="p" width="400" height="300"/>
      <circle class="p" cx="330" cy="54" r="26"/>
      ${nuvem(110, 62, 1)}
      <path class="p" d="M0 190 Q90 120 190 170 Q280 110 400 160 V300 H0Z"/>
      <path class="p" d="M0 236 Q120 206 240 230 T400 222 V300 H0Z"/>
      <rect class="p" x="330" y="130" width="16" height="56"/>
      ${babado(338, 112, 30, 9, 9)}
      ${pessoa(150, 140, 1.4, true)}
      <path class="l" d="M110 128 V250 M110 128 q0 -18 14 -18 q14 0 14 14" style="stroke-width:5"/>
      ${ovelha(250, 236, 1)}${ovelha(310, 258, .85)}${ovelha(60, 262, .8)}
      <path class="l" d="M200 284 l4 -8 l4 8 M360 214 l4 -8 l4 8 M24 214 l4 -8 l4 8"/>` },

    { id: 'daniel', t: 'Daniel na cova dos leões', r: 'Daniel 6:22', svg: `
      <rect class="p" width="400" height="300"/>
      <path class="p" d="M30 300 V140 Q30 40 200 40 Q370 40 370 140 V300Z"/>
      <path class="p" d="M0 260 Q200 240 400 260 V300 H0Z"/>
      ${estrela(70, 30, 8)}${estrela(340, 24, 7)}
      ${pessoa(200, 150, 1.35, true)}
      <path class="p" d="M183 172 L200 162 L217 172 L200 182Z"/>
      ${babado(92, 210, 38, 12, 10)}
      <circle class="p" cx="92" cy="210" r="27"/>
      <circle class="p" cx="72" cy="186" r="8"/><circle class="p" cx="112" cy="186" r="8"/>
      <circle class="l olho" cx="83" cy="205" r="2.4"/><circle class="l olho" cx="101" cy="205" r="2.4"/>
      <path class="p" d="M86 216 h12 l-6 7Z"/><path class="l" d="M92 223 v5 q-6 6 -11 1 M92 228 q6 6 11 1"/>
      <path class="p" d="M324 256 Q330 220 300 222 Q262 226 262 256Z"/>
      ${babado(316, 212, 30, 11, 8)}
      <circle class="p" cx="316" cy="212" r="21"/>
      <circle class="l olho" cx="309" cy="208" r="2.2"/><circle class="l olho" cx="323" cy="208" r="2.2"/>
      <path class="p" d="M311 217 h10 l-5 6Z"/><path class="l" d="M300 226 q16 8 32 0"/>
      <path class="p" d="M304 84 Q266 52 252 96 Q278 100 304 102Z"/><path class="p" d="M316 84 Q354 52 368 96 Q342 100 316 102Z"/>
      ${pessoa(310, 74, .85, false)}
      <ellipse class="p" cx="310" cy="56" rx="12" ry="4"/>` },
    { id: 'mar', t: 'O mar se abre', r: 'Êxodo 14:21', svg: `
      <rect class="p" width="400" height="300"/>
      <path class="p" d="M318 40 q-16 18 0 36 q-16 18 0 36 q-16 18 0 36 q-16 18 0 36 L356 184 q16 -18 0 -36 q16 -18 0 -36 q16 -18 0 -36 q16 -18 0 -36Z"/>
      <path class="p" d="M120 300 Q150 200 200 168 Q250 200 280 300Z"/>
      <path class="p" d="M0 84 Q50 72 80 100 Q118 140 124 300 H0Z"/>
      <path class="p" d="M400 104 Q340 94 312 126 Q278 170 276 300 H400Z"/>
      <path class="l" d="M14 130 q14 -8 28 0 q14 8 28 0 M10 230 q14 -8 28 0 q14 8 28 0 M330 160 q14 -8 28 0 q14 8 28 0 M318 260 q14 -8 28 0 q14 8 28 0"/>
      ${peixe(52, 180, 1)}${peixe(80, 272, .8, true)}${peixe(352, 214, 1, true)}
      ${pessoa(196, 170, 1.15, true)}
      <path class="l" d="M212 250 L234 112" style="stroke-width:6"/><path class="l" d="M206 196 L218 206"/>
      ${pessoa(150, 236, .6, false)}${pessoa(246, 240, .6, false)}` },

    { id: 'golias', t: 'Davi e Golias', r: '1 Samuel 17:45', svg: `
      <rect class="p" width="400" height="300"/>
      <circle class="p" cx="64" cy="54" r="26"/>
      ${nuvem(220, 50, .9)}
      <path class="p" d="M0 200 Q100 160 200 196 Q300 150 400 188 V300 H0Z"/>
      <path class="p" d="M0 250 Q200 228 400 250 V300 H0Z"/>
      <ellipse class="p" cx="252" cy="176" rx="24" ry="40"/>
      ${pessoa(300, 96, 2.1, true)}
      <path class="p" d="M278 86 Q278 56 300 56 Q322 56 322 86 L316 82 Q300 74 284 82Z"/>
      <path class="l" d="M352 30 V280" style="stroke-width:6"/><path class="p" d="M344 34 L352 10 L360 34Z"/>
      ${pessoa(104, 192, .95, false)}
      <path class="l" d="M118 186 Q142 150 128 130 M118 186 Q150 170 128 130"/><circle class="p" cx="128" cy="128" r="6"/>
      <ellipse class="p" cx="70" cy="262" rx="9" ry="6"/><ellipse class="p" cx="88" cy="270" rx="8" ry="5"/><ellipse class="p" cx="54" cy="272" rx="7" ry="5"/>
      ${ovelha(34, 214, .7)}` },

    { id: 'magos', t: 'Os magos e a estrela', r: 'Mateus 2:10', svg: `
      <rect class="p" width="400" height="300"/>
      ${estrela(300, 52, 26)}
      <path class="l" d="M300 10 v-8 M300 92 v10 M258 52 h-10 M342 52 h10 M270 22 l-6 -6 M330 22 l6 -6"/>
      ${estrela(60, 40, 8)}${estrela(150, 26, 6)}${estrela(380, 130, 7)}${estrela(30, 120, 6)}
      <path class="p" d="M0 210 Q80 170 170 200 Q260 160 400 196 V300 H0Z"/>
      <path class="p" d="M0 256 Q200 236 400 258 V300 H0Z"/>
      ${pessoa(110, 160, 1.15, true)}${coroa(110, 152, 1.15)}<rect class="p" x="124" y="196" width="22" height="18" rx="3"/><path class="l" d="M135 196 v18 M124 205 h22"/>
      ${pessoa(200, 150, 1.25, true)}${coroa(200, 141, 1.25)}<path class="p" d="M214 200 q0 -14 10 -14 q10 0 10 14 l-3 16 h-14Z"/>
      ${pessoa(290, 168, 1.1, false)}${coroa(290, 160, 1.1)}<ellipse class="p" cx="270" cy="208" rx="10" ry="12"/><path class="p" d="M264 198 h12 l-2 -8 h-8Z"/>` },

    { id: 'tempestade', t: 'Jesus acalma a tempestade', r: 'Marcos 4:39', svg: `
      <rect class="p" width="400" height="300"/>
      ${nuvem(110, 62, 1.3)}${nuvem(300, 48, 1.1)}${nuvem(220, 90, .8)}
      <path class="p" d="M330 60 L312 104 L328 104 L310 150 L346 94 L330 94 L344 60Z"/>
      <path class="p" d="M0 190 Q30 170 60 190 T120 190 T180 190 T240 190 T300 190 T360 190 T420 190 V300 H0Z"/>
      <path class="l" d="M196 70 V190" style="stroke-width:5"/>
      <path class="p" d="M200 76 L268 168 L200 168Z"/>
      ${pessoa(150, 156, .7, true)}${pessoa(250, 160, .7, true)}
      ${pessoa(196, 118, 1.1, true)}
      <path class="l" d="M178 138 L156 112 M214 138 L236 112"/>
      <path class="p" d="M76 196 H324 L294 248 H106Z"/>
      <path class="l" d="M92 214 H308 M100 230 H300"/>
      <path class="p" d="M0 250 Q40 232 80 250 T160 250 T240 250 T320 250 T400 250 V300 H0Z"/>` },

    { id: 'paes', t: 'Pães e peixes para todos', r: 'João 6:9', svg: `
      <rect class="p" width="400" height="300"/>
      <circle class="p" cx="340" cy="52" r="24"/>
      <path class="p" d="M0 190 Q200 166 400 190 V300 H0Z"/>
      ${pessoa(84, 140, 1.3, false)}
      <path class="l" d="M200 170 Q250 96 300 170" style="stroke-width:6"/>
      <ellipse class="p" cx="200" cy="168" rx="34" ry="15"/><ellipse class="p" cx="250" cy="160" rx="34" ry="15"/><ellipse class="p" cx="300" cy="168" rx="34" ry="15"/>
      <ellipse class="p" cx="226" cy="150" rx="30" ry="13"/><ellipse class="p" cx="276" cy="148" rx="30" ry="13"/>
      <path class="l" d="M190 166 l8 -8 M204 168 l8 -8 M240 158 l8 -8 M254 160 l8 -8 M290 166 l8 -8 M304 168 l8 -8 M218 148 l7 -7 M268 146 l7 -7"/>
      <path class="p" d="M170 176 H330 L316 250 Q250 266 184 250Z"/>
      <path class="l" d="M176 200 H324 M180 224 H320 M210 178 L214 254 M250 178 V258 M290 178 L286 254"/>
      ${peixe(118, 254, 1.4)}${peixe(352, 254, 1.4, true)}
      ${flor(30, 228, .8)}${flor(380, 214, .8)}` },

    { id: 'zaqueu', t: 'Zaqueu na árvore', r: 'Lucas 19:5', svg: `
      <rect class="p" width="400" height="300"/>
      <circle class="p" cx="56" cy="50" r="24"/>
      ${nuvem(170, 52, .9)}
      <path class="p" d="M0 232 Q200 212 400 232 V300 H0Z"/>
      <path class="p" d="M276 240 L282 150 L246 118 L256 110 L288 136 L294 96 L306 96 L304 138 L338 112 L346 120 L310 152 L314 240Z"/>
      ${babado(300, 88, 58, 13, 12)}
      <circle class="p" cx="262" cy="70" r="7"/><circle class="p" cx="330" cy="58" r="7"/><circle class="p" cx="316" cy="112" r="7"/>
      ${pessoa(276, 102, .7, true)}
      ${pessoa(130, 164, 1.25, true)}
      <path class="l" d="M148 184 L200 140"/>
      ${pessoa(60, 196, .8, false)}${flor(200, 250, .8)}${flor(370, 256, .7)}` },

    { id: 'criancas', t: 'Deixem vir as crianças', r: 'Marcos 10:14', svg: `
      <rect class="p" width="400" height="300"/>
      <circle class="p" cx="348" cy="50" r="24"/>
      <path class="p" d="M0 206 Q200 180 400 206 V300 H0Z"/>
      <rect class="p" x="40" y="130" width="18" height="84"/>${babado(49, 112, 36, 10, 10)}
      ${pessoa(200, 108, 1.5, true)}
      <path class="p" d="M200 62 C192 48 172 56 182 70 L200 86 L218 70 C228 56 208 48 200 62Z" transform="translate(0 -40) scale(1)"/>
      ${pessoa(122, 192, .72, false)}${pessoa(160, 206, .62, false)}${pessoa(246, 204, .66, false)}${pessoa(288, 190, .74, false)}
      ${flor(30, 250, .8)}${flor(352, 246, .8)}${flor(380, 262, .6)}` },

    { id: 'ressuscitou', t: 'Ele ressuscitou!', r: 'Mateus 28:6', svg: `
      <rect class="p" width="400" height="300"/>
      <path class="p" d="M300 150 A50 50 0 0 1 400 150Z" transform="translate(-30 0)"/>
      <path class="l" d="M320 90 v-18 M278 106 l-12 -12 M362 106 l12 -12"/>
      <path class="p" d="M0 150 Q100 120 200 140 Q300 120 400 150 V300 H0Z"/>
      <rect class="p" x="58" y="96" width="6" height="40"/><rect class="p" x="48" y="106" width="26" height="6"/>
      <rect class="p" x="92" y="88" width="7" height="46"/><rect class="p" x="81" y="99" width="29" height="7"/>
      <rect class="p" x="128" y="98" width="6" height="40"/><rect class="p" x="118" y="108" width="26" height="6"/>
      <path class="p" d="M120 270 Q110 170 200 160 Q300 166 300 270Z"/>
      <path class="p" d="M170 270 Q170 214 206 214 Q242 214 242 270Z"/>
      <circle class="p" cx="306" cy="236" r="38"/><path class="l" d="M290 226 q16 -10 30 4"/>
      <path class="p" d="M0 262 Q200 248 400 262 V300 H0Z"/>
      ${flor(40, 236, .9)}${flor(80, 250, .7)}${flor(360, 240, .8)}
      <ellipse class="p" cx="150" cy="200" rx="10" ry="6" transform="rotate(-30 150 200)"/><ellipse class="p" cx="164" cy="200" rx="10" ry="6" transform="rotate(30 164 200)"/><path class="l" d="M157 192 v18"/>` },

    { id: 'escada', t: 'A escada de Jacó', r: 'Gênesis 28:12', svg: `
      <rect class="p" width="400" height="300"/>
      <path class="p" d="M332 26 A24 24 0 1 0 354 70 A19 19 0 1 1 332 26Z"/>
      ${estrela(60, 40, 8)}${estrela(110, 90, 6)}${estrela(290, 110, 7)}${estrela(370, 140, 6)}${estrela(40, 150, 6)}
      <path class="p" d="M150 0 H250 L236 250 H164Z"/>
      <path class="p" d="M0 240 Q200 222 400 240 V300 H0Z"/>
      <path class="p" d="M166 250 L176 250 L192 6 L188 6Z"/><path class="p" d="M224 250 L234 250 L212 6 L208 6Z"/>
      ${Array.from({ length: 9 }, (_, i) => { const y = 228 - i * 26, t = (250 - y) / 244, a = 171 + t * 19, b = 229 - t * 19; return `<rect class="p" x="${a.toFixed(1)}" y="${y}" width="${(b - a).toFixed(1)}" height="6"/>`; }).join('')}
      ${anjo(152, 120, .65)}${anjo(250, 62, .55)}
      <ellipse class="p" cx="300" cy="258" rx="26" ry="12"/>
      <path class="p" d="M206 262 Q210 244 250 246 L300 250 Q300 270 250 272 Q214 274 206 262Z"/>
      <circle class="p" cx="290" cy="240" r="11"/>
      <path class="l" d="M296 222 q4 -6 10 -4 M304 214 q4 -6 10 -4"/>` }

  ];
})();
