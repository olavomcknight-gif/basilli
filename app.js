{
  const $ = s => document.querySelector(s), $$ = s => document.querySelectorAll(s);
  const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
  const store = { get(k, d) { try { return JSON.parse(localStorage.getItem("basilli." + k)) ?? d; } catch { return d; } },
                  set(k, v) { try { localStorage.setItem("basilli." + k, JSON.stringify(v)); } catch {} } };

  /* idioma: ?lang= > escolha salva > navegador > inglês */
  const codes = LANGS.map(l => l[0]), ok = l => codes.includes(l) && l;
  let lang = ok(new URLSearchParams(location.search).get("lang")) || ok(store.get("lang")) || ok((navigator.language || "").slice(0, 2)) || "en";
  let unit = store.get("unit", lang === "en" ? "in" : "cm");
  let type = "trumpet", model = null, customOpen = false, pick = null;

  const t = (k, v = {}, l = lang) => (TXT[k]?.[codes.indexOf(l)] ?? k).replace(/\{(\w+)\}/g, (_, n) => v[n] ?? "");
  const money = n => new Intl.NumberFormat(lang === "en" ? "en-US" : lang, { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(n);
  const num = (n, d = 1) => new Intl.NumberFormat(lang === "en" ? "en-US" : lang, { maximumFractionDigits: d }).format(n);
  const size = cm => unit === "in" ? num(cm / 2.54) + " in" : num(cm) + " cm";
  const kilos = kg => unit === "in" ? num(kg * 2.2046) + " lb" : num(kg) + " kg";
  const modelName = (m, l = lang) => m.custom ? t("custom", { t: t("t_" + m.type, {}, l), l: size(m.len), b: size(m.bell) }, l) : `${m.brand} ${m.name}`;
  const caseName = (c, l = lang) => `${t("s_" + c.style, {}, l)} ${c.size}`.trim();

  /* carrinho: guarda só escolhas; o preço vem sempre do catálogo */
  const valid = i => { const c = CASES.find(c => c.id === i.c), M = MATERIALS[i.m];
    return c && M && STYLES[c.style].materials.includes(i.m) && M.colors.includes(i.k) && i.for?.type === c.type && i.q >= 1; };
  const loaded = store.get("cart", []);
  let cart = Array.isArray(loaded) ? loaded.filter(valid) : [], zone = CONFIG.shipping[store.get("zone")] ? store.get("zone") : "us";
  const caseOf = i => CASES.find(c => c.id === i.c);
  const subtotal = () => cart.reduce((s, i) => s + priceOf(caseOf(i), i.m) * i.q, 0);
  const shipOne = i => CONFIG.shipping[zone][TYPES[caseOf(i).type].ship];
  const shipping = () => cart.reduce((s, i) => s + shipOne(i) * i.q, 0);
  const saveCart = () => { store.set("cart", cart); $("#count").textContent = cart.reduce((s, i) => s + i.q, 0); };

  function renderFinder() {
    $("#types").innerHTML = Object.keys(TYPES).map(k => `<button data-type="${k}" aria-pressed="${k === type}">${Art.instrument(k)}${t("t_" + k)}</button>`).join("");
    $("#models").innerHTML = MODELS.filter(m => m.type === type).map(m => `<button data-model="${esc(m.id)}" aria-pressed="${model?.id === m.id}"><b>${esc(m.name)}</b><span>${esc(m.brand)}</span></button>`).join("")
      + `<button data-custom aria-pressed="${customOpen}"><b>${t("notListed")}</b><span>${t("measBtn")}</span></button>`;
    $("#custom").hidden = !customOpen;
    $$(".u").forEach(e => e.textContent = unit);
    $$("#units button").forEach(b => b.setAttribute("aria-pressed", b.dataset.u === unit));
    renderCases();
  }
  function renderCases() {
    if (!model) { $("#resTitle").textContent = t("pickFirst"); $("#resNote").textContent = ""; $("#cases").innerHTML = ""; return; }
    const list = CASES.map(c => ({ c, f: fitOf(model, c) })).filter(x => x.f).sort((a, b) => b.f.snug - a.f.snug);
    $("#resTitle").textContent = t("casesFor", { m: modelName(model) });
    $("#resNote").textContent = t(list.length ? "approx" : "none");
    $("#cases").innerHTML = list.map(({ c, f }) => { const ms = STYLES[c.style].materials, m = ms[0];
      return `<article class="case">${Art.caseSvg(TYPES[c.type].form, c.style, m, MATERIALS[m].colors[0])}<h3>${caseName(c)}</h3><p>${t("sd_" + c.style)}</p>
        <p class="fit">${t(f.snug ? "snug" : "roomy")}</p><p class="spare">${t("spare", { l: size(f.l), b: size(f.b) })}</p>
        <p class="price">${t("from", { p: money(Math.min(...ms.map(x => priceOf(c, x)))) })}</p><button class="btn" data-case="${c.id}" aria-label="${t("chooseMat")}: ${caseName(c)}">${t("chooseMat")}</button></article>`; }).join("");
  }

  function renderConfig(focus) {
    const { c, m, k } = pick, M = MATERIALS[m];
    $("#config").innerHTML = `<div class="cfg"><div class="stage">${Art.caseSvg(TYPES[c.type].form, c.style, m, k, `${caseName(c)}, ${t("m_" + m)}, ${t("c_" + k)}`)}
      <dl><dt>${t("inside")}</dt><dd>${size(c.L)} × ${size(c.B)}</dd><dt>${t("weight")}</dt><dd>${kilos(c.kg * M.w)}</dd></dl></div>
      <form class="opts" method="dialog"><div class="top"><div><h2 id="cfgTitle">${caseName(c)}</h2><p>${esc(t("forModel", { m: modelName(model) }))}</p></div><button class="x" value="close" aria-label="${t("close")}">×</button></div>
      <fieldset><legend>${t("material")}</legend>${STYLES[c.style].materials.map(x => `<label class="mat"><input type="radio" name="m" value="${x}" ${x === m ? "checked" : ""}>${t("m_" + x)}<b>${money(priceOf(c, x))}</b></label>`).join("")}</fieldset>
      <fieldset><legend>${t("color")}</legend><div class="cols">${M.colors.map(x => `<label><input type="radio" name="k" value="${x}" style="--c:${COLORS[x]}" ${x === k ? "checked" : ""}>${t("c_" + x)}</label>`).join("")}</div></fieldset>
      <div class="buy"><strong>${money(priceOf(c, m))}</strong><button type="button" class="btn" id="addBtn">${t("add")}</button></div></form></div>`;
    if (focus) $(`#config input[name=${focus}]:checked`).focus();
  }

  function renderCart() {
    const zones = Object.keys(CONFIG.shipping), open = !CONFIG.demo;
    const pay = [];
    if (open && CONFIG.paypalEmail) pay.push(`<button class="btn brass" id="ppBtn">${t("payPaypal")}</button>`);
    if (open && CONFIG.whatsapp) pay.push(`<a class="btn" target="_blank" rel="noopener" href="https://wa.me/${encodeURIComponent(CONFIG.whatsapp)}?text=${encodeURIComponent(orderText())}">${t("byWhats")}</a>`);
    if (open && CONFIG.email) pay.push(`<a class="btn" href="mailto:${esc(CONFIG.email)}?subject=Basilli&body=${encodeURIComponent(orderText())}">${t("byEmail")}</a>`);
    if (!pay.length) pay.push(`<p class="note">${t("noPay")}</p>`);
    $("#cart").innerHTML = `<div class="top"><h2 id="cartTitle">${t("cart")}</h2><button class="x" data-close aria-label="${t("close")}">×</button></div>` + (cart.length
      ? cart.map((i, n) => { const c = caseOf(i); return `<div class="item">${Art.caseSvg(TYPES[c.type].form, c.style, i.m, i.k)}<div><h3>${caseName(c)}</h3><p>${t("m_" + i.m)}, ${t("c_" + i.k)}</p><p>${esc(t("forModel", { m: modelName(i.for) }))}</p>
        <div class="row"><select data-q="${n}" aria-label="${t("qty")}">${Array.from({ length: Math.max(9, i.q) }, (_, a) => `<option ${a + 1 === i.q ? "selected" : ""}>${a + 1}</option>`).join("")}</select><button class="link" data-rm="${n}">${t("remove")}</button><strong>${money(priceOf(c, i.m) * i.q)}</strong></div></div></div>`; }).join("")
        + `<div class="sum"><label for="zone">${t("shipTo")}</label><select id="zone">${zones.map(z => `<option value="${z}" ${z === zone ? "selected" : ""}>${t("z_" + z)}</option>`).join("")}</select>
          <span>${t("subtotal")}</span><span>${money(subtotal())}</span><span>${t("shipping")}</span><span>${money(shipping())}</span><span class="t">${t("total")}</span><span class="t">${money(subtotal() + shipping())}</span></div>
          <p class="note">${t("duties")}</p><div class="pay">${pay.join("")}</div>`
      : `<p style="margin:24px 0">${t("empty")}</p><button class="btn" data-close>${t("navFind")}</button>`);
  }
  const orderText = () => [t("orderIntro"), ...cart.map(i => { const c = caseOf(i);
    return `${i.q} x ${caseName(c)} (${t("t_" + c.type)}), ${t("m_" + i.m)}, ${t("c_" + i.k)}, ${t("forModel", { m: modelName(i.for) })}: ${money(priceOf(c, i.m) * i.q)}`; }),
    `${t("shipTo")}: ${t("z_" + zone)}`, `${t("shipping")}: ${money(shipping())}`, `${t("total")}: ${money(subtotal() + shipping())}`].join("\n");

  /* PayPal: envia o carrinho para a página de pagamento do próprio PayPal */
  function payPaypal() {
    const f = document.createElement("form"); f.method = "post"; f.action = "https://www.paypal.com/cgi-bin/webscr";
    const v = { cmd: "_cart", upload: 1, business: CONFIG.paypalEmail, currency_code: "USD", no_shipping: 2, charset: "utf-8", handling_cart: shipping().toFixed(2) };
    cart.forEach((i, n) => { const c = caseOf(i), a = n + 1;
      v["item_name_" + a] = `Basilli ${caseName(c, "en")} (${t("t_" + c.type, {}, "en")})`; v["amount_" + a] = priceOf(c, i.m).toFixed(2); v["quantity_" + a] = i.q;
      v["on0_" + a] = "Finish"; v["os0_" + a] = `${t("m_" + i.m, {}, "en")}, ${t("c_" + i.k, {}, "en")}`;
      v["on1_" + a] = "Instrument"; v["os1_" + a] = `${modelName(i.for, "en")} / ship to ${zone.toUpperCase()}`; });
    for (const [name, value] of Object.entries(v)) { const e = document.createElement("input"); e.type = "hidden"; e.name = name; e.value = value; f.append(e); }
    document.body.append(f); f.submit();
  }

  function renderAll() {
    document.documentElement.lang = lang; document.title = t("pageTitle");
    $$("[data-t]").forEach(e => e.textContent = t(e.dataset.t));
    $("#demo").hidden = !CONFIG.demo;
    $("#lang").setAttribute("aria-label", t("language")); $("#units").setAttribute("aria-label", t("units"));
    $("#mats").innerHTML = Object.entries(MATERIALS).map(([k, m]) => { const style = Object.keys(STYLES).find(s => STYLES[s].materials.includes(k));
      return `<article>${Art.caseSvg("sax", style, k, m.colors[0])}<h3>${t("m_" + k)}</h3>${["protect", "light", "weather"].map(a => `<div class="bar"><span>${t(a)}</span><i style="--n:${m[a]}" role="img" aria-label="${t("outOf", { n: m[a] })}"></i></div>`).join("")}</article>`; }).join("");
    $("#measArt").innerHTML = Art.measure(t("length"), t("bell"));
    $("#contact").innerHTML = (CONFIG.email ? `<a href="mailto:${esc(CONFIG.email)}">${t("contact")}</a>` : "") + (CONFIG.whatsapp ? `<a href="https://wa.me/${encodeURIComponent(CONFIG.whatsapp)}">WhatsApp</a>` : "");
    renderFinder(); saveCart();
  }
  const openCustom = () => { customOpen = true; model = null; renderFinder(); $("#cLen").focus(); };
  const showResults = () => $("#results").scrollIntoView();

  $("#lang").innerHTML = LANGS.map(([c, n]) => `<option value="${c}" ${c === lang ? "selected" : ""}>${n}</option>`).join("");
  $("#lang").onchange = e => { lang = e.target.value; store.set("lang", lang); renderAll(); };
  $("#types").onclick = e => { const b = e.target.closest("button"); if (!b) return; type = b.dataset.type; model = null; customOpen = false; $("#custom").reset(); $("#cErr").textContent = ""; renderFinder(); $(`[data-type=${type}]`).focus({ preventScroll: true }); $(".modelhead").scrollIntoView({ block: "nearest" }); };
  $("#models").onclick = e => { const b = e.target.closest("button"); if (!b) return; if ("custom" in b.dataset) return openCustom();
    customOpen = false; model = MODELS.find(m => m.id === b.dataset.model); renderFinder(); showResults(); };
  $("#units").onclick = e => { const u = e.target.dataset.u; if (!u || u === unit) return;
    ["#cLen", "#cBell"].forEach(s => { const v = parse($(s).value); if (v) $(s).value = (u === "cm" ? v * 2.54 : v / 2.54).toFixed(1); });
    unit = u; store.set("unit", u); renderFinder(); };
  const parse = v => { const s = v.trim().replace(",", "."); return /^\d+(\.\d+)?$/.test(s) ? +s : 0; };
  $("#custom").onsubmit = e => { e.preventDefault(); const f = unit === "in" ? 2.54 : 1, len = parse($("#cLen").value) * f, bell = parse($("#cBell").value) * f;
    $("#cErr").textContent = len && bell ? "" : t("badNumbers"); if (!len || !bell) return;
    model = { custom: true, type, len, bell }; renderCases(); showResults(); };
  $("#measBtn").onclick = () => { openCustom(); $("#custom").scrollIntoView({ block: "center" }); };
  $("#cases").onclick = e => { const b = e.target.closest("[data-case]"); if (!b) return; const c = CASES.find(c => c.id === b.dataset.case), m = STYLES[c.style].materials[0];
    pick = { c, m, k: MATERIALS[m].colors[0] }; renderConfig(); $("#config").showModal(); };
  $("#config").onchange = e => { if (e.target.name === "m") { pick.m = e.target.value; if (!MATERIALS[pick.m].colors.includes(pick.k)) pick.k = MATERIALS[pick.m].colors[0]; } else pick.k = e.target.value; renderConfig(e.target.name); };
  $("#config").onclick = e => { if (e.target.id === "config") return e.target.close(); if (e.target.id !== "addBtn") return;
    const item = { c: pick.c.id, m: pick.m, k: pick.k, q: 1, for: model }, same = cart.find(i => i.c === item.c && i.m === item.m && i.k === item.k && JSON.stringify(i.for) === JSON.stringify(item.for));
    same ? same.q++ : cart.push(item); saveCart(); $("#config").close(); renderCart(); $("#cart").showModal(); };
  $("#cartBtn").onclick = () => { renderCart(); $("#cart").showModal(); };
  $("#cart").onclick = e => { const d = e.target.dataset; if (e.target.id === "cart" || "close" in d) return $("#cart").close(); if (e.target.id === "ppBtn") return payPaypal();
    if ("rm" in d) { cart.splice(+d.rm, 1); saveCart(); renderCart(); } };
  $("#cart").onchange = e => { if (e.target.id === "zone") { zone = e.target.value; store.set("zone", zone); } else cart[+e.target.dataset.q].q = +e.target.value; saveCart(); renderCart(); };

  $("#heroArt").innerHTML = Art.hero();
  renderAll();
}
