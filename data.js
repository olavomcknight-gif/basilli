/* CATÁLOGO BASILLI
   ATENÇÃO: medidas dos instrumentos são APROXIMADAS e estojos/preços são EXEMPLOS.
   Confira com os instrumentos e com o fabricante dos estojos antes de vender.
   Medidas em centímetros. Preços em dólares. */

// ship = faixa de frete | form = desenho do estojo | price = preço base
// sizes = medidas internas disponíveis: L comprimento, B diâmetro da campana, kg peso do estojo
const TYPES = {
  trumpet:   { ship: "small",  form: "trumpet",  price: 149, sizes: [{ id: "",  L: 52,  B: 13.5, kg: 2.0 }] },
  flugel:    { ship: "small",  form: "trumpet",  price: 159, sizes: [{ id: "",  L: 49,  B: 16.5, kg: 2.2 }] },
  soprano:   { ship: "small",  form: "straight", price: 149, sizes: [{ id: "",  L: 68,  B: 10.5, kg: 1.9 }] },
  alto:      { ship: "medium", form: "sax",      price: 179, sizes: [{ id: "",  L: 66,  B: 13.5, kg: 2.8 }] },
  tenor:     { ship: "medium", form: "sax",      price: 219, sizes: [{ id: "",  L: 84,  B: 16.6, kg: 3.6 }] },
  baritone:  { ship: "large",  form: "sax",      price: 389, sizes: [{ id: "",  L: 112, B: 19.5, kg: 6.4 }] },
  trombone:  { ship: "medium", form: "trombone", price: 209, sizes: [{ id: "S", L: 94,  B: 20.8, kg: 3.3 }, { id: "L", L: 97, B: 22.8, kg: 3.7 }] },
  basstrombone: { ship: "medium", form: "trombone", price: 239, sizes: [{ id: "", L: 100, B: 25.6, kg: 4.2 }] },
  horn:      { ship: "medium", form: "horn",     price: 249, sizes: [{ id: "",  L: 62,  B: 32.4, kg: 4.1 }] },
  euphonium: { ship: "large",  form: "tuba",     price: 279, sizes: [{ id: "S", L: 72,  B: 29.5, kg: 5.0 }, { id: "L", L: 75, B: 32, kg: 5.6 }] },
  tuba:      { ship: "large",  form: "tuba",     price: 499, sizes: [{ id: "S", L: 98,  B: 39.5, kg: 9.5 }, { id: "L", L: 104, B: 44.5, kg: 11.5 }] }
};

// [tipo, marca, modelo, comprimento, campana] — saxofones medidos sem o tudel
const MODELS = [
  ["trumpet", "Bach", "Stradivarius 180S37", 48.5, 12.2],
  ["trumpet", "Bach", "TR300H2", 48.5, 12.2],
  ["trumpet", "Yamaha", "YTR-2330", 48.5, 12.3],
  ["trumpet", "Yamaha", "YTR-8335 Xeno", 48.5, 12.3],
  ["trumpet", "Getzen", "Eterna 700", 48.5, 12.1],
  ["trumpet", "Schilke", "B1", 48.5, 12.1],
  ["trumpet", "Jupiter", "JTR700", 48.5, 12.3],
  ["flugel", "Yamaha", "YFH-631G", 43, 15.1],
  ["flugel", "Yamaha", "YFH-8310Z", 43, 15.1],
  ["flugel", "Bach", "Stradivarius 183", 44, 15.2],
  ["flugel", "Getzen", "Eterna 895", 44, 15.2],
  ["soprano", "Yamaha", "YSS-475II", 63, 9.2],
  ["soprano", "Yanagisawa", "S-WO1", 64, 9.2],
  ["soprano", "Selmer Paris", "Super Action 80 II", 64, 9.3],
  ["alto", "Yamaha", "YAS-280", 61, 12.2],
  ["alto", "Yamaha", "YAS-62", 61, 12.2],
  ["alto", "Selmer Paris", "Super Action 80 II", 62, 12.3],
  ["alto", "Yanagisawa", "A-WO1", 62, 12.3],
  ["alto", "Jupiter", "JAS700", 61, 12.2],
  ["tenor", "Yamaha", "YTS-280", 78, 15.1],
  ["tenor", "Yamaha", "YTS-62", 78, 15.1],
  ["tenor", "Selmer Paris", "Reference 54", 79, 15.4],
  ["tenor", "Yanagisawa", "T-WO1", 79, 15.4],
  ["tenor", "Jupiter", "JTS700", 78, 15.3],
  ["baritone", "Yamaha", "YBS-480", 106, 17.8],
  ["baritone", "Yamaha", "YBS-62", 106, 17.8],
  ["baritone", "Yanagisawa", "B-WO1", 107, 17.8],
  ["trombone", "King", "2B Liberty", 88, 18.7],
  ["trombone", "King", "3B Concert", 89, 20.3],
  ["trombone", "Yamaha", "YSL-354", 90, 20.4],
  ["trombone", "Bach", "Stradivarius 42BO", 92, 21.6],
  ["trombone", "Conn", "88HO", 92, 21.6],
  ["trombone", "Yamaha", "YSL-882O Xeno", 92, 22],
  ["basstrombone", "Bach", "Stradivarius 50B3", 94, 24.1],
  ["basstrombone", "Yamaha", "YBL-830 Xeno", 94, 24.1],
  ["horn", "Conn", "8D", 57, 31.1],
  ["horn", "Holton", "H179", 57, 31.1],
  ["horn", "Yamaha", "YHR-567", 56, 31],
  ["euphonium", "Yamaha", "YEP-321", 67, 28],
  ["euphonium", "Yamaha", "YEP-642 Neo", 69, 30],
  ["euphonium", "Besson", "Sovereign 967", 69, 30.5],
  ["tuba", "Yamaha", "YBB-321", 92, 37.4],
  ["tuba", "Miraphone", "186 BBb", 97, 42]
].map(m => ({ id: m[0] + "|" + m[1] + "|" + m[2], type: m[0], brand: m[1], name: m[2], len: m[3], bell: m[4] }));

// k = multiplicador do preço base | w = multiplicador do peso | dL/dB = folga extra
const STYLES = {
  contour:  { k: 1.15, w: 1,    dL: 0,   dB: 0,   materials: ["fiberglass", "carbon", "abs"] },
  classic:  { k: 1,    w: 1.15, dL: 1,   dB: 0.3, materials: ["leather", "canvas", "nylon"] },
  backpack: { k: 0.75, w: 0.6,  dL: 0.5, dB: 0.2, materials: ["nylon", "canvas", "leather"] },
  tour:     { k: 1.35, w: 1.6,  dL: 1.5, dB: 0.6, materials: ["abs", "fiberglass", "carbon"], not: ["tuba"] }
};

// protect / light / weather = notas de 1 a 5 mostradas na comparação
const MATERIALS = {
  nylon:      { k: 1,    w: 1,    protect: 2, light: 5, weather: 3, colors: ["black", "burgundy", "blue"] },
  canvas:     { k: 1.1,  w: 1.1,  protect: 2, light: 4, weather: 4, colors: ["sand", "olive", "black"] },
  leather:    { k: 1.7,  w: 1.25, protect: 3, light: 2, weather: 2, colors: ["cognac", "black", "burgundy"] },
  abs:        { k: 1,    w: 1.1,  protect: 4, light: 3, weather: 5, colors: ["black", "white", "red"] },
  fiberglass: { k: 1.45, w: 1,    protect: 5, light: 3, weather: 5, colors: ["burgundy", "white", "teal"] },
  carbon:     { k: 2.6,  w: 0.7,  protect: 5, light: 5, weather: 5, colors: ["graphite", "red"] }
};

const COLORS = {
  black: "#2a292e", burgundy: "#7a1838", blue: "#3d5c80", sand: "#c4a673", olive: "#626a45",
  cognac: "#a35a28", white: "#ebe6e4", red: "#b4232f", teal: "#0f7076", graphite: "#383b41"
};

/* ---- regras (não precisa mexer) ---- */
const CASES = [];
for (const [type, t] of Object.entries(TYPES))
  for (const [style, s] of Object.entries(STYLES)) {
    if (s.not && s.not.includes(type)) continue;
    for (const z of t.sizes)
      CASES.push({ id: [type, style, z.id].join("-"), type, style, size: z.id,
        L: z.L + s.dL, B: z.B + s.dB, kg: z.kg * s.w, base: t.price * s.k * (z.id === "L" ? 1.06 : 1) });
  }

// Um estojo serve quando sobra um pouco de espaço, mas não tanto que o instrumento balance.
function fitOf(model, c) {
  const l = c.L - model.len, b = c.B - model.bell;
  if (c.type !== model.type || l < 0.5 || l > 9 || b < 0.3 || b > 3) return null;
  return { l, b, snug: l <= 6.5 && b <= 1.9 };
}
const priceOf = (c, material) => Math.round(c.base * MATERIALS[material].k / 10) * 10 - 1;
