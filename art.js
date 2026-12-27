/* Ilustrações em SVG: instrumentos e estojos. */
const Art = (() => {
  let uid = 0;
  const tube = (d, w = 7) =>
    `<path d="${d}" stroke="#8a5a0c" stroke-width="${w + 2}"/><path d="${d}" stroke="#e6ab22" stroke-width="${w}"/><path d="${d}" stroke="#ffe48f" stroke-width="${w * .28}"/>`;
  const part = d => `<path d="${d}" fill="#e6ab22" stroke="#8a5a0c" stroke-width="1.500"/>`;
  const shine = d => `<path d="${d}" stroke="#ffe48f" stroke-width="2.500"/>`;
  const valve = (x, y, h) => `<rect x="${x + 3.5}" y="${y - 10}" width="3" height="12" fill="#c9c3c0"/><rect x="${x}" y="${y - 13}" width="10" height="4" rx="2" fill="#f7f1ee" stroke="#8b8380"/><rect x="${x}" y="${y}" width="10" height="${h}" rx="2" fill="#f1c550" stroke="#8a5a0c" stroke-width="1.500"/><path d="M${x + 3} ${y + 3}V${y + h - 3}" stroke="#fff1bd" stroke-width="2"/>`;

  function trumpet(b) {
    return tube("M60 46H152a19 19 0 0 1 0 38H62a13 13 0 0 1 0-26H186", 6)
      + part(`M76 42.500C46 42 28 ${40 - b * .4} 14 ${46 - b}Q9 46 14 ${46 + b}C28 ${52 + b * .4} 46 50 76 49.500Z`)
      + shine(`M19 ${50 - b}C32 43 48 44.500 72 45`)
      + valve(88, 38, 58) + valve(101, 38, 58) + valve(114, 38, 58)
      + part("M184 54.500L193 51V65L184 61.500Z");
  }
  function trombone(b) {
    return tube("M62 40H170a16 16 0 0 1 0 32H22a11 11 0 0 1 0 22H128", 5)
      + part(`M104 37C74 37 58 ${34 - b * .3} 46 ${40 - b}Q41 40 46 ${40 + b}C58 ${46 + b * .3} 74 43 104 43Z`)
      + shine(`M51 ${44 - b}C62 38 80 39 100 39`)
      + `<path d="M112 72V94M34 72V94M140 40V72" stroke="#8a5a0c" stroke-width="4"/><path d="M112 72V94M34 72V94M140 40V72" stroke="#f1c550" stroke-width="2"/>`
      + part("M126 90L136 87V101L126 98Z");
  }
  function sax(kind) {
    const neck = kind === "baritone"
      ? tube("M112 30V14a9 9 0 0 1 18 0V26a8 8 0 0 0 16 0V12", 6) + `<path d="M146 13L166 7" stroke="#2a292e" stroke-width="6"/>`
      : tube("M112 26C110 4 128 6 142 14", 6) + `<path d="M141 13L159 21" stroke="#2a292e" stroke-width="7"/>`;
    const dots = [36, 47, 58, 70, 82, 94].map((y, i) => `<circle cx="${113 + i * .6}" cy="${y}" r="${4 + i * .35}" fill="#fff1bd" stroke="#8a5a0c" stroke-width="1.500"/>`).join("");
    return neck
      + part("M107 22L118 22L128 106C128 138 78 140 74 104L70 76C68 62 58 54 46 50Q72 42 98 47C92 56 90 66 92 78L95 100C97 111 107 110 106 98Z")
      + shine("M82 104C86 128 116 128 121 106L114 28") + shine("M58 51C74 56 79 66 80 80")
      + dots + `<path d="M126 32L134 104" stroke="#8a5a0c" stroke-width="2"/><circle cx="85" cy="88" r="6" fill="#fff1bd" stroke="#8a5a0c" stroke-width="1.500"/><circle cx="99" cy="119" r="6.500" fill="#fff1bd" stroke="#8a5a0c" stroke-width="1.500"/>`;
  }
  const soprano = () => tube("M150 62H172", 5) + `<path d="M170 62H190" stroke="#2a292e" stroke-width="8"/>`
    + part("M154 58L52 53C34 51 24 46 14 40Q9 62 14 84C24 78 34 73 52 71L154 66Z") + shine("M20 48C32 56 44 57 150 60.500")
    + [54, 67, 80, 96, 109, 122, 136].map((x, i) => `<circle cx="${x}" cy="64" r="${6 - i * .35}" fill="#fff1bd" stroke="#8a5a0c" stroke-width="1.500"/>`).join("") + `<path d="M46 50L148 56" stroke="#8a5a0c" stroke-width="2"/>`;
  const horn = () => tube("M96 26a38 38 0 1 0 38 38C134 38 114 26 96 26L60 14", 6) + tube("M96 40a24 24 0 1 0 24 24a24 24 0 0 0-24-24", 5)
    + tube("M76 54H112M76 66H112M76 78H112", 4) + part("M56 9L66 13L63 21L53 18Z")
    + part("M128 52C140 74 132 92 104 104Q112 134 134 134Q168 122 172 84C156 86 142 74 138 50Z") + shine("M134 58C146 84 136 100 112 108")
    + `<ellipse cx="146" cy="110" rx="37" ry="17" transform="rotate(-37 146 110)" fill="#b87d13" stroke="#8a5a0c" stroke-width="2"/><ellipse cx="143" cy="107" rx="15" ry="6" transform="rotate(-37 143 107)" fill="#7a4f0a"/>`;
  function tuba(big) {
    const b = big ? 40 : 30;
    return tube("M82 40V104a18 18 0 0 0 36 0V58a14 14 0 0 1 28 0V96", big ? 12 : 9) + tube("M100 62V98M128 76H152L166 60", 5)
      + valve(104, 66, 36) + valve(117, 66, 36) + valve(130, 66, 36)
      + part(`M${82 - b} 10Q82 2 ${82 + b} 10C${88 + b * .4} 24 90 40 89 62H75C74 40 ${76 - b * .4} 24 ${82 - b} 10Z`) + shine(`M${88 - b} 13C${80 - b * .3} 28 79 40 79 60`)
      + part("M162 54L172 57L168 67L159 62Z");
  }
  const DRAW = { trumpet: () => trumpet(23), flugel: () => trumpet(31), soprano, alto: () => sax("alto"), tenor: () => sax("tenor"), baritone: () => sax("baritone"),
    trombone: () => trombone(24), basstrombone: () => trombone(31), horn, euphonium: () => tuba(false), tuba: () => tuba(true) };
  const inner = type => `<g fill="none" stroke-linecap="round" stroke-linejoin="round">${DRAW[type]()}</g>`;
  const instrument = type => `<svg viewBox="0 0 200 140" aria-hidden="true">${inner(type)}</svg>`;

  /* ---------- estojos ---------- */
  const rr = (x, y, w, h, r) => `M${x + r} ${y}H${x + w - r}a${r} ${r} 0 0 1 ${r} ${r}V${y + h - r}a${r} ${r} 0 0 1 ${-r} ${r}H${x + r}a${r} ${r} 0 0 1 ${-r} ${-r}V${y + r}a${r} ${r} 0 0 1 ${r} ${-r}Z`;
  // o = contorno moldado, r = retângulo, top = altura do topo no meio (contorno)
  const FORMS = {
    sax:      { o: "M34 128C30 70 74 46 134 54L338 84C370 90 380 104 380 128C380 156 368 168 340 172L250 196C200 212 150 218 104 212C54 204 36 176 34 128Z", r: [26, 62, 348, 150], top: 63 },
    trumpet:  { o: "M30 134C30 78 60 66 100 68L340 88C366 90 374 106 374 134C374 162 366 178 340 180L100 202C60 206 30 192 30 134Z", r: [36, 74, 328, 128], top: 78 },
    straight: { o: "M20 140C20 108 34 102 60 102L352 114C374 116 382 124 382 140C382 156 374 166 352 168L60 180C34 180 20 172 20 140Z", r: [18, 102, 364, 78], top: 107 },
    trombone: { o: "M12 136C12 78 40 70 82 86C130 102 200 106 362 108C382 110 390 120 390 136C390 152 382 162 362 164C200 166 130 170 82 186C40 202 12 194 12 136Z", r: [14, 92, 372, 96], top: 106 },
    horn:     { o: "M54 134C46 74 110 40 190 42C276 44 342 74 352 134C358 184 322 214 250 216C140 220 62 206 54 134Z", r: [62, 44, 276, 170], top: 44 },
    tuba:     { o: "M40 130C40 54 60 40 104 46L320 74C360 80 372 100 372 130C372 160 360 178 320 184L104 214C60 220 40 206 40 130Z", r: [28, 48, 344, 164], top: 61 }
  };
  const TEX = {
    nylon: c => `<path d="M0 0H6M0 3H6M0 0V6M3 0V6" stroke="${c}" stroke-width=".7" opacity=".3"/>`,
    canvas: c => `<path d="M-1 7L7-1M-1 3L3-1M3 7L7 3" stroke="${c}" stroke-width="1.100" opacity=".35"/>`,
    carbon: () => `<path d="M0 0H3V3H0ZM3 3H6V6H3Z" fill="#fff" opacity=".17"/><path d="M3 0H6V3H3ZM0 3H3V6H0Z" fill="#000" opacity=".3"/>`
  };
  function caseSvg(form, style, material, color, label = "") {
    const id = "k" + (++uid), F = FORMS[form], c = COLORS[color], light = ["white", "sand"].includes(color);
    const boxed = style === "classic" || style === "tour";
    const [x, y, w, h] = F.r, d = boxed ? rr(x, y, w, h, style === "tour" ? 10 : 20) : F.o;
    const top = boxed ? y : F.top, line = light ? "#6d625e" : "#fff", metal = material === "leather" ? "#d9a63a" : "#cfcac8";
    const glossy = ["fiberglass", "carbon", "abs"].includes(material);
    let inside = `<path d="M0 ${y + h * .62}C120 ${y + h * .8} 280 ${y + h * .72} 400 ${y + h * .5}V240H0Z" fill="#000" opacity=".17"/>`;
    if (TEX[material]) inside += `<rect width="400" height="240" fill="url(#${id}p)"/>`;
    if (material === "abs") inside += [0, 1, 2, 3].map(i => `<path d="M0 ${y + h * (.3 + i * .15)}H400" stroke="#000" stroke-width="3" opacity=".16"/><path d="M0 ${y + h * (.3 + i * .15) + 3}H400" stroke="#fff" stroke-width="1.500" opacity=".18"/>`).join("");
    if (glossy) inside += `<path d="M20 ${top + 34}C110 ${top + 4} 230 ${top + 22} 390 ${top + 48}L390 ${top + 62}C230 ${top + 40} 110 ${top + 26} 20 ${top + 62}Z" fill="#fff" opacity=".3"/>`;
    if (style === "tour") inside += `<path d="M${x + 80} 0V240M${x + w - 80} 0V240" stroke="#a9a3a1" stroke-width="12"/><path d="M${x + 78} 0V240M${x + w - 82} 0V240" stroke="#f3efed" stroke-width="3"/>`;
    // costura, friso ou bolso
    let detail = `<path d="${d}" fill="none" stroke="${line}" stroke-width="1.500" opacity=".6" ${glossy ? "" : 'stroke-dasharray="5 4"'} transform="translate(200 ${y + h / 2}) scale(${boxed ? ".94 .86" : ".93 .86"}) translate(-200 ${-(y + h / 2)})"/>`;
    if (style === "backpack") detail += `<path d="${rr(130, y + h * .42, 130, h * .36, 10)}" fill="${c}" stroke="#000" stroke-opacity=".45" stroke-width="2"/><path d="M138 ${y + h * .42 + 10}H252" stroke="${metal}" stroke-width="3" stroke-dasharray="3 1.500"/><rect x="244" y="${y + h * .42 + 8}" width="5" height="14" rx="2" fill="${metal}"/>`;
    if (style === "tour") detail += [[x, y], [x + w, y], [x, y + h], [x + w, y + h]].map(([a, b]) => `<circle cx="${a + (a < 200 ? 9 : -9)}" cy="${b + (b < 130 ? 9 : -9)}" r="13" fill="#cfcac8" stroke="#7d7674" stroke-width="1.500"/>`).join("");
    if (style !== "backpack") detail += [130, 262].map(a => { const t = top + (boxed ? 0 : (form === "horn" ? 5 : (a - 196) * .1)); return `<rect x="${a - 10}" y="${t - 5}" width="20" height="23" rx="3" fill="${metal}" stroke="#5e5754" stroke-width="1.500"/><path d="M${a - 6} ${t + 6}H${a + 6}" stroke="#5e5754" stroke-width="2"/>`; }).join("");
    const by = y + h * (style === "backpack" ? .6 : .55);
    detail += `<g transform="translate(${style === "backpack" ? 182 : 184} ${by - 11}) scale(.24)" fill="none" stroke="${metal}" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"><path d="M36 20H70a17 17 0 0 1 0 34H46M70 54h5a16 16 0 0 1 0 32H46V20"/><path fill="${metal}" stroke="none" d="M38 14C22 14 12 10 6 0Q2 20 6 40C12 30 22 26 38 26Z"/></g>`;
    const strap = style === "backpack" ? `<path d="M96 ${top + 20}C120 ${top - 62} 280 ${top - 58} 310 ${top + 26}" fill="none" stroke="#1d1b1f" stroke-width="13"/><path d="M96 ${top + 20}C120 ${top - 62} 280 ${top - 58} 310 ${top + 26}" fill="none" stroke="#57525a" stroke-width="2" stroke-dasharray="5 4"/>` : "";
    return `<svg viewBox="0 0 400 240" ${label ? `role="img" aria-label="${label}"` : 'aria-hidden="true"'}><defs><clipPath id="${id}"><path d="${d}"/></clipPath>${TEX[material] ? `<pattern id="${id}p" width="6" height="6" patternUnits="userSpaceOnUse">${TEX[material](light ? "#5c4a2c" : "#fff")}</pattern>` : ""}<linearGradient id="${id}g" x2="0" y2="1"><stop stop-color="#fff" stop-opacity=".2"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/></linearGradient></defs>
      <ellipse cx="204" cy="${y + h + 7}" rx="${w * .46}" ry="9" fill="#3b0a1c" opacity=".22"/>${strap}
      <path d="M172 ${top + 8}V${top - 9}a9 9 0 0 1 9-9H211a9 9 0 0 1 9 9V${top + 8}" fill="none" stroke="#1d1b1f" stroke-width="9"/>
      <path d="${d}" fill="${c}"/><g clip-path="url(#${id})">${inside}<rect width="400" height="240" fill="url(#${id}g)"/></g>
      <path d="${d}" fill="none" stroke="${light ? "#8d817c" : "#17060d"}" stroke-width="3" stroke-opacity=".7"/>${detail}</svg>`;
  }

  /* ---------- capa: estojo aberto ---------- */
  function hero() {
    const quilt = (x, y, w, h, s) => { let p = ""; for (let i = -h; i < w; i += s) p += `M${x + i} ${y}l${h} ${h}M${x + i + h} ${y}l${-h} ${h}`; return p; };
    return `<svg viewBox="0 0 760 600" role="img" aria-label="Trumpet in an open Basilli case"><defs>
      <linearGradient id="hp" x2="0" y2="1"><stop stop-color="#f7c9cd"/><stop offset="1" stop-color="#e59aa7"/></linearGradient>
      <linearGradient id="hl" x2="0" y2="1"><stop stop-color="#d9808f"/><stop offset="1" stop-color="#f0b3ba"/></linearGradient>
      <clipPath id="hc"><path d="${rr(66, 42, 628, 196, 34)}"/></clipPath><clipPath id="hb"><path d="${rr(50, 272, 660, 284, 38)}"/></clipPath></defs>
      <path d="M40 520H720L760 600H0Z" fill="#3b0719" opacity=".55"/>
      <path d="${rr(42, 18, 676, 244, 52)}" fill="#a35a28"/><path d="${rr(42, 18, 676, 244, 52)}" fill="none" stroke="#e8b076" stroke-width="2.500" stroke-dasharray="9 7" transform="translate(380 140) scale(.978 .945) translate(-380 -140)"/>
      <path d="${rr(66, 42, 628, 196, 34)}" fill="url(#hl)"/><g clip-path="url(#hc)"><path d="${quilt(66, 42, 628, 196, 56)}" stroke="#c4667a" stroke-width="2.500" opacity=".55"/><path d="M66 42H694V64H66Z" fill="#8d2c48" opacity=".35"/></g>
      <g transform="translate(270 98) scale(.76)" fill="none" stroke="#7a1838" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"><path d="M36 20H70a17 17 0 0 1 0 34H46M70 54h5a16 16 0 0 1 0 32H46V20"/><circle cx="127" cy="65" r="21"/><path d="M148 44V86M195 51C189 42 168 42 168 54C168 67 197 62 197 75C197 89 174 89 167 79M218 46V86M238 16V86M258 16V86M278 46V86M218 28v.1M278 28v.1"/><path fill="#7a1838" stroke="none" d="M38 14.500C22 14 12 10 6 0Q2 20 6 40C12 30 22 26 38 25.500Z"/></g>
      <path d="M150 252H210V282H150ZM550 252H610V282H550Z" fill="#d9a63a" stroke="#6e4a0e" stroke-width="2"/>
      <path d="${rr(22, 266, 716, 316, 56)}" fill="#6e3614"/><path d="${rr(22, 260, 716, 310, 56)}" fill="#a35a28"/>
      <path d="${rr(50, 278, 660, 278, 38)}" fill="url(#hp)"/>
      <g clip-path="url(#hb)"><path d="M50 278H710V300H50Z" fill="#8d2c48" opacity=".3"/>
        <g transform="translate(70 272) scale(3.080 2.960)" fill="none" stroke="#b9546b" stroke-linecap="round" stroke-linejoin="round"><path d="M60 46H152a19 19 0 0 1 0 38H62a13 13 0 0 1 0-26H186" stroke-width="19"/><path d="M80 46C46 46 28 40 16 24V68C28 52 46 46 80 46Z" fill="#b9546b" stroke-width="12"/><path d="M106 34V90" stroke-width="44"/></g>
        <g transform="translate(78 282) scale(3.080 2.960)" opacity=".45" style="filter:brightness(0) sepia(1) hue-rotate(290deg)">${inner("trumpet")}</g></g>
      <g transform="translate(70 272) scale(3.080 2.960)">${inner("trumpet")}</g>
      <path d="${rr(180, 552, 46, 40, 7)}M0 0Z${rr(534, 552, 46, 40, 7)}" fill="#e6b63f" stroke="#6e4a0e" stroke-width="2.500"/>
      <path d="M318 574v8a14 14 0 0 0 14 14H428a14 14 0 0 0 14-14v-8" fill="none" stroke="#4d230b" stroke-width="13"/></svg>`;
  }
  const measure = (len, bell) => `<svg viewBox="-34 -14 244 164" role="img" aria-label="${len} / ${bell}">${inner("trumpet")}<g stroke="#6b1030" stroke-width="1.800" fill="none"><path d="M12 120H193M12 113V127M193 113V127M-6 23V69M-12 23H0M-12 69H0"/></g><g fill="#6b1030" font-size="9.500" font-weight="600" text-anchor="middle"><text x="102" y="139">${len}</text><text x="-16" y="46" transform="rotate(-90 -16 46)">${bell}</text></g></svg>`;
  return { instrument, caseSvg, hero, measure };
})();
