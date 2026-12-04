// Character library for @gf.analises — three styles, each parametric so it can be animated.
// opts: {expr:'smile'|'talk'|'wow'|'think', blink:0..1, mouth:0..1 (talk open), look:[dx,dy]}
const SKIN = {base:'#8A5636', shade:'#6F4129', light:'#A26A43', lip:'#6A3524', blush:'rgba(176,92,64,0.35)'};
const HAIR = {base:'#17110E', mid:'#2A1E18', fade:'rgba(23,17,14,0.55)'};
let HID = 0;
const LIME = '#C8F03C', DARK = '#0F1B15', CREAM = '#F2EFE6';

function eyes(cx1, cx2, cy, r, o, style){
  const b = o.blink || 0, [lx, ly] = o.look || [0, 0];
  const ry = r * 1.18 * (1 - b * 0.92);
  const outline = style === 'sticker' ? `stroke="${DARK}" stroke-width="5"` : '';
  let s = '';
  [cx1, cx2].forEach(cx => {
    if (o.expr === 'wink' && cx === cx2) {
      s += `<path d="M${cx - r} ${cy} Q${cx} ${cy - r * 0.9} ${cx + r} ${cy}" fill="none" stroke="${DARK}" stroke-width="7" stroke-linecap="round"/>`;
      return;
    }
    s += `<ellipse cx="${cx}" cy="${cy}" rx="${r * 1.05}" ry="${Math.max(ry * 1.05, 2)}" fill="#FBF7EF" ${outline}/>`;
    if (b < 0.8) {
      const ir = r * 0.72;
      s += `<circle cx="${cx + lx * r * 0.35}" cy="${cy + ly * r * 0.3}" r="${ir}" fill="#3A2216"/>`;
      s += `<circle cx="${cx + lx * r * 0.35}" cy="${cy + ly * r * 0.3}" r="${ir * 0.55}" fill="#120A07"/>`;
      s += `<circle cx="${cx + lx * r * 0.35 + ir * 0.35}" cy="${cy + ly * r * 0.3 - ir * 0.4}" r="${ir * 0.28}" fill="#fff"/>`;
      // upper lid
      s += `<path d="M${cx - r * 1.15} ${cy - ry * 0.35} Q${cx} ${cy - ry * 1.35} ${cx + r * 1.15} ${cy - ry * 0.35}" fill="none" stroke="#120A07" stroke-width="${style === 'flat' ? 5 : 6}" stroke-linecap="round"/>`;
    } else {
      s += `<path d="M${cx - r} ${cy} Q${cx} ${cy + r * 0.35} ${cx + r} ${cy}" fill="none" stroke="#120A07" stroke-width="6" stroke-linecap="round"/>`;
    }
  });
  return s;
}
function brows(cx1, cx2, cy, w, o){
  const up = o.expr === 'wow' ? -14 : o.expr === 'think' ? -6 : 0;
  const tilt = o.expr === 'think' ? 8 : 0;
  return `<path d="M${cx1 - w} ${cy + 6 + up} Q${cx1} ${cy - 8 + up} ${cx1 + w} ${cy + 2 + up - tilt}" fill="none" stroke="${HAIR.base}" stroke-width="10" stroke-linecap="round"/>
          <path d="M${cx2 - w} ${cy + 2 + up} Q${cx2} ${cy - 8 + up} ${cx2 + w} ${cy + 6 + up}" fill="none" stroke="${HAIR.base}" stroke-width="10" stroke-linecap="round"/>`;
}
function mouth(cx, cy, w, o){
  const e = o.expr || 'smile';
  if (e === 'wow') return `<ellipse cx="${cx}" cy="${cy + 6}" rx="${w * 0.32}" ry="${w * 0.4}" fill="#3B1810"/><ellipse cx="${cx}" cy="${cy + 20}" rx="${w * 0.2}" ry="${w * 0.14}" fill="#C4574F"/>`;
  if (e === 'think') return `<path d="M${cx - w * 0.45} ${cy + 8} Q${cx} ${cy + 18} ${cx + w * 0.5} ${cy - 6}" fill="none" stroke="${SKIN.lip}" stroke-width="8" stroke-linecap="round"/>`;
  const open = e === 'talk' ? (o.mouth ?? 0.5) : 1;
  const depth = 18 + 34 * open;
  return `<path d="M${cx - w} ${cy} Q${cx} ${cy + depth * 1.9} ${cx + w} ${cy} Q${cx} ${cy + depth * 0.35} ${cx - w} ${cy}Z" fill="#3B1810"/>
          <path d="M${cx - w * 0.86} ${cy + 3} Q${cx} ${cy + depth * 0.55} ${cx + w * 0.86} ${cy + 3} L${cx + w * 0.74} ${cy + 3 + depth * 0.36} Q${cx} ${cy + depth * 0.82} ${cx - w * 0.74} ${cy + 3 + depth * 0.36}Z" fill="#FBF7EF"/>
          <path d="M${cx - w * 0.42} ${cy + depth * 0.78} Q${cx} ${cy + depth * 0.98} ${cx + w * 0.42} ${cy + depth * 0.78} Q${cx} ${cy + depth * 0.6} ${cx - w * 0.42} ${cy + depth * 0.78}Z" fill="#C4574F" opacity="${open > 0.3 ? 1 : 0}"/>
          <path d="M${cx - w - 6} ${cy - 4} Q${cx - w} ${cy + 2} ${cx - w + 4} ${cy + 4}" stroke="${SKIN.shade}" stroke-width="5" fill="none" stroke-linecap="round"/>
          <path d="M${cx + w + 6} ${cy - 4} Q${cx + w} ${cy + 2} ${cx + w - 4} ${cy + 4}" stroke="${SKIN.shade}" stroke-width="5" fill="none" stroke-linecap="round"/>`;
}
function curls(x0, x1, y0, y1, r, col, seed){
  let s = '', k = seed;
  const rnd = () => (k = (k * 16807) % 2147483647) / 2147483647;
  for (let y = y0; y < y1; y += r * 1.25) for (let x = x0; x < x1; x += r * 1.35) {
    const jx = (rnd() - .5) * r * .6, jy = (rnd() - .5) * r * .6;
    s += `<circle cx="${(x + jx).toFixed(1)}" cy="${(y + jy).toFixed(1)}" r="${(r * (0.55 + rnd() * 0.3)).toFixed(1)}" fill="${col}"/>`;
  }
  return s;
}

// ---------- head shared by flat + chibi (cx,cy = face centre, k = scale) ----------
function head(o, style){
  const out = style === 'sticker' ? `stroke="${DARK}" stroke-width="7" stroke-linejoin="round"` : '';
  const face = 'M84 196 C84 112 134 74 200 74 C266 74 316 112 316 196 C316 262 286 318 236 340 C214 350 186 350 164 340 C114 318 84 262 84 196Z';
  let s = '';
  // ears
  s += `<ellipse cx="86" cy="214" rx="20" ry="32" fill="${SKIN.base}" ${out}/><ellipse cx="314" cy="214" rx="20" ry="32" fill="${SKIN.base}" ${out}/>`;
  s += `<ellipse cx="88" cy="216" rx="9" ry="17" fill="${SKIN.shade}"/><ellipse cx="312" cy="216" rx="9" ry="17" fill="${SKIN.shade}"/>`;
  s += `<path d="${face}" fill="${SKIN.base}" ${out}/>`;
  // soft shading on the right of the face + chin
  s += `<path d="M262 96 C300 124 314 176 312 214 C308 262 286 304 246 330 C276 284 290 240 288 196 C286 152 278 120 262 96Z" fill="${SKIN.shade}" opacity="0.55"/>`;
  s += `<path d="M150 116 C130 140 122 168 124 186" stroke="${SKIN.light}" stroke-width="10" fill="none" stroke-linecap="round" opacity="0.6"/>`;
  // hair: low fade sides + short curly top with a slight front shape
  s += `<path d="M84 196 C80 150 90 118 112 98 L120 150 C104 160 94 176 92 196Z" fill="${HAIR.fade}"/>`;
  s += `<path d="M316 196 C320 150 310 118 288 98 L280 150 C296 160 306 176 308 196Z" fill="${HAIR.fade}"/>`;
  const hp='M96 150 C92 100 136 62 200 60 C264 62 308 100 304 150 C296 132 282 122 262 118 C236 112 220 116 200 114 C178 116 162 112 140 118 C120 122 104 132 96 150Z';
  const id='h'+(++HID);
  s += `<defs><clipPath id="${id}"><path d="${hp}"/></clipPath></defs>`;
  s += `<path d="${hp}" fill="${HAIR.base}" ${out}/>`;
  s += `<g clip-path="url(#${id})">${curls(100, 304, 64, 124, 8, HAIR.mid, 11)}</g>`;
  if (style==='sticker') s += `<path d="${hp}" fill="none" ${out}/>`;
  s += `<path d="M96 150 C104 132 120 122 140 118 C162 112 178 116 200 114 C220 116 236 112 262 118 C282 122 296 132 304 150" fill="none" stroke="${HAIR.base}" stroke-width="6"/>`;
  // features
  s += brows(152, 248, 160, 26, o);
  s += eyes(152, 248, 198, 17, o, style);
  s += `<path d="M196 214 C192 232 186 246 184 254 C192 262 208 262 216 254" fill="none" stroke="${SKIN.shade}" stroke-width="6" stroke-linecap="round"/>`;
  s += `<ellipse cx="118" cy="252" rx="22" ry="13" fill="${SKIN.blush}"/><ellipse cx="282" cy="252" rx="22" ry="13" fill="${SKIN.blush}"/>`;
  s += mouth(200, 276, 52, o);
  return s;
}

// ---------- MODEL 1: Analista (flat vector bust with headset) ----------
function modelAnalista(o = {}){
  o = Object.assign({expr:'smile'}, o);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 480" width="400" height="480">
  <circle cx="200" cy="250" r="190" fill="${LIME}"/>
  <circle cx="200" cy="250" r="190" fill="url(#g1)"/>
  <defs><radialGradient id="g1" cx="0.35" cy="0.3" r="0.8"><stop offset="0" stop-color="#fff" stop-opacity="0.25"/><stop offset="1" stop-color="#000" stop-opacity="0.08"/></radialGradient>
  <clipPath id="c1"><path d="M0 0H400V440 A190 190 0 0 1 10 250 V0Z"/></clipPath></defs>
  <g clip-path="url(#c1)">
   <!-- torso: black jersey, lime collar, GF crest -->
   <path d="M40 480 C44 410 86 372 150 356 L250 356 C314 372 356 410 360 480Z" fill="${DARK}"/>
   <path d="M168 356 L200 392 L232 356" fill="none" stroke="${LIME}" stroke-width="10" stroke-linejoin="round"/>
   <rect x="168" y="330" width="64" height="36" fill="${SKIN.shade}"/>
   <circle cx="270" cy="420" r="22" fill="${LIME}"/><text x="270" y="428" text-anchor="middle" font-family="Oswald,Arial" font-weight="700" font-size="22" fill="${DARK}">GF</text>
   <g transform="translate(0,8)">${head(o, 'flat')}</g>
   <!-- headset -->
   <path d="M88 200 C80 92 140 44 200 44 C260 44 320 92 312 200" fill="none" stroke="${DARK}" stroke-width="16" stroke-linecap="round"/>
   <rect x="64" y="186" width="40" height="70" rx="18" fill="${DARK}"/><rect x="296" y="186" width="40" height="70" rx="18" fill="${DARK}"/>
   <rect x="70" y="196" width="10" height="50" rx="5" fill="${LIME}"/><rect x="320" y="196" width="10" height="50" rx="5" fill="${LIME}"/>
   <path d="M100 248 C110 300 130 330 150 336" fill="none" stroke="${DARK}" stroke-width="8" stroke-linecap="round"/>
   <rect x="144" y="326" width="30" height="20" rx="10" fill="${LIME}" stroke="${DARK}" stroke-width="4"/>
  </g></svg>`;
}

// ---------- MODEL 2: Craque (chibi full body, generic black kit with white sash) ----------
function modelCraque(o = {}){
  o = Object.assign({expr:'smile', arm:0}, o);
  const a = o.arm || 0; // 0..1 trophy raise
  const ty = -70 * a;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 720" width="400" height="720">
  <ellipse cx="200" cy="700" rx="120" ry="14" fill="rgba(0,0,0,0.25)"/>
  <!-- legs -->
  <rect x="150" y="540" width="40" height="110" rx="16" fill="${SKIN.base}"/><rect x="210" y="540" width="40" height="110" rx="16" fill="${SKIN.base}"/>
  <rect x="146" y="586" width="48" height="84" rx="14" fill="#141414"/><rect x="206" y="586" width="48" height="84" rx="14" fill="#141414"/>
  <!-- boots -->
  <path d="M138 668 H198 V690 H128 C126 678 130 670 138 668Z" fill="#111"/><path d="M202 668 H262 C270 670 274 678 272 690 H202Z" fill="#111"/>
  <path d="M146 678 L184 674 M214 674 L252 678" stroke="#fff" stroke-width="4"/>
  <!-- shorts -->
  <path d="M136 470 H264 L272 560 H212 L200 520 L188 560 H128Z" fill="#141414"/>
  <!-- jersey -->
  <path d="M120 360 C140 344 170 340 200 340 C230 340 260 344 280 360 L300 400 L276 414 L270 480 H130 L124 414 L100 400Z" fill="#141414"/>
  <path d="M136 470 L270 366 L282 384 L156 482Z" fill="${CREAM}"/>
  <path d="M176 342 Q200 362 224 342" fill="none" stroke="#3A3A3A" stroke-width="8"/>
  <!-- left arm (relaxed / thumbs up) -->
  <path d="M120 362 C100 380 92 420 100 452" stroke="#141414" stroke-width="34" stroke-linecap="round" fill="none"/>
  <path d="M100 440 C98 466 104 484 112 494" stroke="${SKIN.base}" stroke-width="26" stroke-linecap="round" fill="none"/>
  <circle cx="114" cy="498" r="18" fill="${SKIN.base}"/><rect x="108" y="470" width="12" height="26" rx="6" fill="${SKIN.light}"/>
  <!-- right arm holding trophy -->
  <g transform="translate(0,${ty})">
   <path d="M280 ${362 - ty} C300 380 300 410 286 436" stroke="#141414" stroke-width="34" stroke-linecap="round" fill="none"/>
   <path d="M284 430 C276 452 262 462 248 466" stroke="${SKIN.base}" stroke-width="26" stroke-linecap="round" fill="none"/>
   <!-- trophy -->
   <rect x="214" y="456" width="58" height="22" rx="4" fill="#1B1B1B"/><rect x="226" y="440" width="34" height="18" fill="#D9A92B"/>
   <rect x="236" y="380" width="14" height="62" fill="#E9BE3C"/>
   <path d="M222 340 H264 C264 368 252 380 243 384 C234 380 222 368 222 340Z" fill="#E9BE3C"/>
   <path d="M222 346 C210 346 210 362 224 366 M264 346 C276 346 276 362 262 366" stroke="#E9BE3C" stroke-width="5" fill="none"/>
   <circle cx="248" cy="466" r="16" fill="${SKIN.base}"/>
  </g>
  <!-- medal ribbon -->
  <path d="M168 346 L196 420 L204 420 L232 346" fill="none" stroke="#E9BE3C" stroke-width="8"/><circle cx="200" cy="428" r="13" fill="#E9BE3C"/>
  <!-- neck + head (big chibi head) -->
  <rect x="182" y="318" width="36" height="30" fill="${SKIN.shade}"/>
  <g transform="translate(36,36) scale(0.82)">${head(o, 'flat')}</g>
  </svg>`;
}

// ---------- MODEL 3: Sticker (bold outline, head + shoulders, reactions) ----------
function modelSticker(o = {}){
  o = Object.assign({expr:'smile'}, o);
  const hand = o.expr === 'think'
    ? `<g><path d="M150 372 C150 340 176 326 196 330 L222 336 C232 340 232 352 222 356 L200 352 C214 360 214 372 202 376 L170 380Z" fill="${SKIN.base}" stroke="${DARK}" stroke-width="7" stroke-linejoin="round"/></g>` : '';
  const mic = o.expr === 'talk'
    ? `<g transform="rotate(-18 320 360)"><rect x="300" y="300" width="36" height="110" rx="10" fill="#222" stroke="${DARK}" stroke-width="6"/><circle cx="318" cy="292" r="34" fill="#3A3A3A" stroke="${DARK}" stroke-width="7"/><rect x="298" y="336" width="40" height="34" fill="${LIME}" stroke="${DARK}" stroke-width="5"/><text x="318" y="360" text-anchor="middle" font-family="Oswald,Arial" font-weight="700" font-size="18" fill="${DARK}">GF</text></g>` : '';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 460" width="420" height="460">
  <g transform="translate(10,10)">
   <!-- white sticker border -->
   <g stroke="#FFFFFF" stroke-width="34" stroke-linejoin="round" fill="#FFFFFF">
     <path d="M70 440 C74 392 110 366 160 358 H240 C290 366 326 392 330 440Z"/>
     <path d="M84 196 C84 112 134 60 200 58 C266 60 316 112 316 196 C316 262 286 318 236 340 C214 350 186 350 164 340 C114 318 84 262 84 196Z"/>
     <ellipse cx="86" cy="214" rx="20" ry="32"/><ellipse cx="314" cy="214" rx="20" ry="32"/>
   </g>
   <path d="M70 440 C74 392 110 366 160 358 H240 C290 366 326 392 330 440Z" fill="${DARK}" stroke="${DARK}" stroke-width="7"/>
   <path d="M160 358 L200 398 L240 358" fill="none" stroke="${LIME}" stroke-width="10"/>
   <rect x="170" y="330" width="60" height="34" fill="${SKIN.shade}" stroke="${DARK}" stroke-width="6"/>
   ${head(o, 'sticker')}
   ${hand}${mic}
  </g></svg>`;
}


// ---------- MODEL 3: Mascote 3D (soft volumetric shading, bigger eyes) ----------
function head3d(o){
  const u = 'm' + (++HID);
  const face = 'M84 196 C84 112 134 74 200 74 C266 74 316 112 316 196 C316 262 286 318 236 340 C214 350 186 350 164 340 C114 318 84 262 84 196Z';
  const hp = 'M92 156 C88 100 134 58 200 56 C266 58 312 100 308 156 C300 134 284 122 262 118 C236 112 220 116 200 114 C178 116 162 112 140 118 C118 122 100 136 92 156Z';
  const b = o.blink || 0, [lx, ly] = o.look || [0, 0];
  let s = `<defs>
   <radialGradient id="${u}s" cx="0.38" cy="0.32" r="0.75"><stop offset="0" stop-color="#B98257"/><stop offset="0.55" stop-color="#8A5636"/><stop offset="1" stop-color="#5A321E"/></radialGradient>
   <radialGradient id="${u}e" cx="0.4" cy="0.35" r="0.7"><stop offset="0" stop-color="#9A5A30"/><stop offset="0.6" stop-color="#4A2614"/><stop offset="1" stop-color="#1A0C06"/></radialGradient>
   <linearGradient id="${u}h" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3A2A22"/><stop offset="1" stop-color="#120C09"/></linearGradient>
   <radialGradient id="${u}r" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="#E6C89A" stop-opacity="0.35"/><stop offset="1" stop-color="#E6C89A" stop-opacity="0"/></radialGradient>
   <clipPath id="${u}c"><path d="${hp}"/></clipPath><clipPath id="${u}f"><path d="${face}"/></clipPath>
  </defs>`;
  s += `<ellipse cx="86" cy="214" rx="21" ry="33" fill="url(#${u}s)"/><ellipse cx="314" cy="214" rx="21" ry="33" fill="url(#${u}s)"/>`;
  s += `<ellipse cx="88" cy="216" rx="9" ry="17" fill="#5A321E"/><ellipse cx="312" cy="216" rx="9" ry="17" fill="#5A321E"/>`;
  s += `<path d="${face}" fill="url(#${u}s)"/>`;
  // lime rim light from the right (brand light)
  s += `<g clip-path="url(#${u}f)"><ellipse cx="330" cy="230" rx="60" ry="150" fill="url(#${u}r)"/><ellipse cx="150" cy="140" rx="70" ry="36" fill="#fff" opacity="0.08"/></g>`;
  // hair
  s += `<path d="M84 196 C80 150 90 118 112 98 L120 150 C104 160 94 176 92 196Z" fill="rgba(23,17,14,0.6)"/><path d="M316 196 C320 150 310 118 288 98 L280 150 C296 160 306 176 308 196Z" fill="rgba(23,17,14,0.6)"/>`;
  s += `<path d="${hp}" fill="url(#${u}h)"/><g clip-path="url(#${u}c)">${curls(96, 306, 60, 124, 7, 'rgba(70,52,42,0.7)', 5)}</g>`;
  // brows
  const up = o.expr === 'wow' ? -14 : 0;
  s += `<path d="M124 ${160 + up} Q150 ${144 + up} 178 ${154 + up}" fill="none" stroke="#17110E" stroke-width="12" stroke-linecap="round"/><path d="M222 ${154 + up} Q250 ${144 + up} 276 ${160 + up}" fill="none" stroke="#17110E" stroke-width="12" stroke-linecap="round"/>`;
  // big glossy eyes
  [150, 250].forEach(cx => {
    const cy = 202, rx = 26, ry = 28 * (1 - b * 0.92);
    if (o.expr === 'wink' && cx === 250) { s += `<path d="M${cx - rx} ${cy + 2} Q${cx} ${cy - 18} ${cx + rx} ${cy + 2}" fill="none" stroke="#0A0503" stroke-width="8" stroke-linecap="round"/>`; return; }
    s += `<ellipse cx="${cx}" cy="${cy + 2}" rx="${rx + 3}" ry="${Math.max(ry + 3, 3)}" fill="#5A321E" opacity="0.5"/>`;
    s += `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${Math.max(ry, 2)}" fill="#FBF7EF"/>`;
    if (b < 0.8) {
      const ix = cx + lx * 8, iy = cy + ly * 6;
      s += `<circle cx="${ix}" cy="${iy + 2}" r="19" fill="url(#${u}e)"/><circle cx="${ix}" cy="${iy + 2}" r="9" fill="#0A0503"/>`;
      s += `<circle cx="${ix + 7}" cy="${iy - 6}" r="6" fill="#fff"/><circle cx="${ix - 7}" cy="${iy + 9}" r="2.5" fill="#fff" opacity="0.8"/>`;
      s += `<path d="M${cx - rx - 2} ${cy - 4} Q${cx} ${cy - ry - 12} ${cx + rx + 2} ${cy - 4}" fill="none" stroke="#0A0503" stroke-width="6" stroke-linecap="round"/>`;
    } else s += `<path d="M${cx - rx} ${cy} Q${cx} ${cy + 10} ${cx + rx} ${cy}" fill="none" stroke="#0A0503" stroke-width="6" stroke-linecap="round"/>`;
  });
  // nose with soft volume
  s += `<ellipse cx="200" cy="246" rx="20" ry="13" fill="#5A321E" opacity="0.35"/><ellipse cx="196" cy="240" rx="9" ry="6" fill="#C99268" opacity="0.5"/>`;
  s += `<ellipse cx="116" cy="258" rx="24" ry="14" fill="rgba(190,96,70,0.32)"/><ellipse cx="284" cy="258" rx="24" ry="14" fill="rgba(190,96,70,0.32)"/>`;
  s += mouth(200, 282, 50, o);
  return s;
}
function modelMascote(o = {}){
  o = Object.assign({expr:'smile'}, o);
  const u = 'b' + (++HID);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 480" width="400" height="480">
  <defs><linearGradient id="${u}j" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2A3A31"/><stop offset="1" stop-color="#0A120E"/></linearGradient>
  <radialGradient id="${u}n" cx="0.5" cy="0.2" r="0.9"><stop offset="0" stop-color="#7A4A2E"/><stop offset="1" stop-color="#4E2C1A"/></radialGradient></defs>
  <ellipse cx="200" cy="470" rx="150" ry="10" fill="rgba(0,0,0,0.25)"/>
  <path d="M44 480 C48 408 92 370 152 356 L248 356 C308 370 352 408 356 480Z" fill="url(#${u}j)"/>
  <path d="M58 470 C66 420 96 392 140 378" fill="none" stroke="#C8F03C" stroke-width="6" opacity="0.8"/>
  <path d="M342 470 C334 420 304 392 260 378" fill="none" stroke="#C8F03C" stroke-width="6" opacity="0.8"/>
  <rect x="170" y="318" width="60" height="48" rx="12" fill="url(#${u}n)"/>
  <path d="M160 356 L200 396 L240 356" fill="none" stroke="#C8F03C" stroke-width="10" stroke-linejoin="round"/>
  <circle cx="276" cy="424" r="22" fill="#C8F03C"/><text x="276" y="432" text-anchor="middle" font-family="Oswald,Arial" font-weight="700" font-size="22" fill="#0F1B15">GF</text>
  <g transform="translate(0,6)">${head3d(o)}</g>
  </svg>`;
}

if (typeof module !== 'undefined') module.exports = {modelAnalista, modelCraque, modelSticker, modelMascote};
if (typeof window !== 'undefined') Object.assign(window, {modelAnalista, modelCraque, modelSticker, modelMascote});
