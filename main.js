(() => {
  "use strict";
  const KG = window.KG;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const root = document.documentElement;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch { /* stockage indisponible */ } }
  };

  const state = { lang: store.get("kg-lang") === "en" ? "en" : "fr", n1: "", n2: "", date: "", city: "", style: "classique", plan: "digi", filter: "all" };

  const STYLES = {
    classique: { fr: "Classique", en: "Classic" },
    afrochic: { fr: "AfroChic", en: "AfroChic" },
    minimaliste: { fr: "Minimaliste", en: "Minimal" },
    romantique: { fr: "Romantique", en: "Romantic" }
  };

  const T = {
    fr: {
      wedding: "Le mariage de", invite: "Invitation", pass: "Billet d’entrée", table: "Marque-table", admit: "Entrée pour 2 personnes",
      try: "Essayer", ask: "Demander", open: "Ouvrir l’invitation", order: "Commander", pick: "Ajouter à ma demande", tbc: "à préciser",
      hello: "Bonjour K&G WEDDING, je souhaite parler de mon projet.",
      service: s => `Bonjour K&G WEDDING, je souhaite des informations sur ce service : ${s}.`,
      orderPlan: (n, p) => `Bonjour K&G WEDDING, je souhaite commander la formule « ${n} » (${p} FCFA).`,
      style: (s, c, d) => `Bonjour K&G WEDDING, j’aimerais une invitation au style ${s}${c ? ` pour ${c}` : ""}${d ? `, mariage prévu le ${d}` : ""}.`,
      msgIntro: "Bonjour K&G WEDDING, nous souhaitons préparer notre mariage avec vous.",
      couple: "Mariés", date: "Date", city: "Ville", guests: "Invités", about: "environ", plan: "Formule", styleL: "Style", opts: "Options à chiffrer", note: "Notre projet",
      total: p => `Formule : ${p} FCFA, tarif indicatif`, quote: " + options sur devis",
      yes: n => `Merci ${n}, à très bientôt !`, no: n => `Merci ${n}, vous nous manquerez.`,
      seats: n => `${n} place${n > 1 ? "s" : ""}`, copied: "Numéro copié", selected: "Numéro sélectionné"
    },
    en: {
      wedding: "The wedding of", invite: "Invitation", pass: "Entry ticket", table: "Table card", admit: "Admits two",
      try: "Try it", ask: "Request", open: "Open invitation", order: "Order", pick: "Add to my request", tbc: "to be confirmed",
      hello: "Hello K&G WEDDING, I would like to talk about my project.",
      service: s => `Hello K&G WEDDING, I would like information about this service: ${s}.`,
      orderPlan: (n, p) => `Hello K&G WEDDING, I would like to order the “${n}” package (${p} FCFA).`,
      style: (s, c, d) => `Hello K&G WEDDING, I would like an invitation in the ${s} style${c ? ` for ${c}` : ""}${d ? `, wedding planned on ${d}` : ""}.`,
      msgIntro: "Hello K&G WEDDING, we would like to prepare our wedding with you.",
      couple: "Couple", date: "Date", city: "City", guests: "Guests", about: "about", plan: "Package", styleL: "Style", opts: "Add-ons to quote", note: "Our project",
      total: p => `Package: ${p} FCFA, indicative price`, quote: " + add-ons on quote",
      yes: n => `Thank you ${n}, see you soon!`, no: n => `Thank you ${n}, we will miss you.`,
      seats: n => `${n} seat${n > 1 ? "s" : ""}`, copied: "Number copied", selected: "Number selected"
    }
  };
  const t = k => T[state.lang][k];

  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const wa = text => `https://wa.me/${KG.whatsapp}?text=${encodeURIComponent(text)}`;
  const money = n => n.toLocaleString(state.lang === "fr" ? "fr-FR" : "en-US").replace(/ /g, " ");
  const name1 = () => state.n1.trim() || KG.demo.n1;
  const name2 = () => state.n2.trim() || KG.demo.n2;

  function demoDate() {
    const now = new Date();
    const d = new Date(now.getFullYear(), KG.demo.month - 1, KG.demo.day, 15);
    if (d < now) d.setFullYear(d.getFullYear() + 1);
    return d;
  }
  function chosenDate() {
    const [y, m, d] = (state.date || "").split("-").map(Number);
    return y > 1900 ? new Date(y, m - 1, d, 15) : null;
  }
  const weddingDate = () => chosenDate() || demoDate();
  const fmtDate = d => new Intl.DateTimeFormat(state.lang === "fr" ? "fr-FR" : "en-GB", { day: "numeric", month: "long", year: "numeric" }).format(d);

  /* ---------- dessins générés ---------- */
  const seeded = s => () => (s = (s * 16807) % 2147483647) / 2147483647;

  function floral(cx, cy, r, rnd, scale = 1) {
    let out = "";
    const leaf = ["#8da286", "#69836c", "#a9b99f"], bloom = ["#c4607a", "#e497a8", "#fff6f3", "#a93f5f"];
    for (let i = 0; i < 3; i++) {
      const x = cx + (rnd() - .5) * r * 3, y = cy + (rnd() - .5) * r * 3;
      out += `<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="${(3.4 * scale).toFixed(1)}" ry="${(1.35 * scale).toFixed(1)}" transform="rotate(${Math.round(rnd() * 360)} ${x.toFixed(1)} ${y.toFixed(1)})" fill="${leaf[i]}"/>`;
    }
    if (rnd() > .42) {
      const c = bloom[Math.floor(rnd() * bloom.length)], pr = (1.2 + rnd() * 1.1) * scale;
      for (let k = 0; k < 5; k++) {
        const a = k / 5 * Math.PI * 2 + cx;
        out += `<circle cx="${(cx + Math.cos(a) * pr).toFixed(1)}" cy="${(cy + Math.sin(a) * pr).toFixed(1)}" r="${pr.toFixed(1)}" fill="${c}" opacity=".93"/>`;
      }
      out += `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${(pr * .55).toFixed(1)}" fill="#c9a257"/>`;
    }
    return out;
  }

  const DECO = {
    classique() {
      const corner = `<path d="M7 27C17 25 25 17 27 7M7 20C13 19 19 13 20 7" stroke-width=".4"/><circle cx="14" cy="14" r="1" fill="currentColor"/>`;
      return `<svg viewBox="0 0 100 140" preserveAspectRatio="none" fill="none" stroke="currentColor" aria-hidden="true"><rect x="4" y="4" width="92" height="132" stroke-width=".7"/><rect x="7" y="7" width="86" height="126" stroke-width=".25"/>${corner}<g transform="matrix(-1 0 0 1 100 0)">${corner}</g><g transform="matrix(1 0 0 -1 0 140)">${corner}</g><g transform="matrix(-1 0 0 -1 100 140)">${corner}</g><circle cx="47.600" cy="14.500" r="3.800" stroke-width=".55"/><circle cx="52.400" cy="14.500" r="3.800" stroke-width=".55"/><path d="M34 124h12M54 124h12" stroke-width=".35"/><path d="M50 121.500l2.500 2.500-2.500 2.500-2.500-2.500z" fill="currentColor"/></svg>`;
    },
    afrochic() {
      let s = `<rect width="100" height="23" fill="#0f1636"/><rect y="117" width="100" height="23" fill="#0f1636"/>`;
      for (let i = 0; i < 7; i++) {
        const x = 8 + i * 14;
        s += `<g fill="none"><circle cx="${x}" cy="11.500" r="5.600" stroke="#e8942c" stroke-width="1.100"/><circle cx="${x}" cy="11.500" r="2.800" stroke="#fbeecb" stroke-width=".7"/><path d="M${x - 5.6} 11.500h11.200M${x} 5.900v11.200" stroke="#fbeecb" stroke-width=".35"/></g>`;
        s += `<path d="M${x} 121.500l6 7-6 7-6-7z" fill="${i % 2 ? "#fbeecb" : "#c8482b"}"/><path d="M${x} 125.500l2.600 3-2.600 3-2.600-3z" fill="#e8942c"/>`;
      }
      const zig = y => Array.from({ length: 27 }, (_, i) => `${i * 4 - 2},${y + (i % 2 ? 2.2 : -2.2)}`).join(" ");
      s += `<polyline points="${zig(23.5)}" fill="none" stroke="#e8942c" stroke-width="1.100"/><polyline points="${zig(116.5)}" fill="none" stroke="#e8942c" stroke-width="1.100"/>`;
      for (let y = 33; y <= 108; y += 7.5) s += `<circle cx="4.500" cy="${y}" r="1.100" fill="#fbeecb"/><circle cx="95.500" cy="${y}" r="1.100" fill="#fbeecb"/>`;
      return `<svg viewBox="0 0 100 140" preserveAspectRatio="none" aria-hidden="true">${s}</svg>`;
    },
    minimaliste() {
      return `<svg viewBox="0 0 100 140" preserveAspectRatio="none" aria-hidden="true"><path d="M50 0v17" stroke="#141414" stroke-width=".35"/><circle cx="50" cy="19" r="1.200" fill="#141414"/><path d="M42 127h16" stroke="#141414" stroke-width=".35"/></svg>`;
    },
    romantique() {
      const rnd = seeded(91);
      let s = "";
      for (let a = 180; a <= 360; a += 7.5) {
        const r = a * Math.PI / 180;
        s += floral(50 + Math.cos(r) * 41, 55 + Math.sin(r) * 43, 2.1, rnd, a > 235 && a < 305 ? .85 : 1.05);
      }
      for (let y = 61; y <= 106; y += 7) s += floral(8.5 + rnd() * 2, y, 1.8, rnd, 1 - (y - 61) / 100);
      for (let y = 61; y <= 80; y += 7) s += floral(91.5 - rnd() * 2, y, 1.8, rnd, .85);
      return `<svg viewBox="0 0 100 140" preserveAspectRatio="none" aria-hidden="true">${s}</svg>`;
    }
  };

  const namesHTML = `<span class="v-n1"></span> &amp; <span class="v-n2"></span>`;
  const art = (style, extra = "") => `<div class="art ${extra}" data-style="${style}">${DECO[style]()}<div class="art-body"><p class="art-kicker">${t("wedding")}</p><p class="art-names"><span class="v-n1"></span><i>&amp;</i><span class="v-n2"></span></p><p class="art-date v-date"></p><p class="art-city v-city"></p></div></div>`;

  function qr(seed) {
    const rnd = seeded(seed);
    let d = "";
    for (let y = 0; y < 25; y++) for (let x = 0; x < 25; x++) {
      if ((x < 8 && y < 8) || (x > 16 && y < 8) || (x < 8 && y > 16)) continue;
      if (rnd() > .52) d += `M${x} ${y}h1v1h-1z`;
    }
    const eye = (x, y) => `<path fill-rule="evenodd" d="M${x} ${y}h7v7h-7zM${x + 1} ${y + 1}v5h5v-5z"/><path d="M${x + 2} ${y + 2}h3v3h-3z"/>`;
    return `<svg viewBox="0 0 25 25" fill="#240915" shape-rendering="crispEdges" aria-hidden="true"><path d="${d}"/>${eye(0, 0)}${eye(18, 0)}${eye(0, 18)}</svg>`;
  }

  /* ---------- textes liés (prénoms, date, ville) ---------- */
  function refresh() {
    const a = name1(), b = name2(), date = fmtDate(weddingDate()), city = state.city.trim() || "Douala";
    $$(".v-n1").forEach(e => e.textContent = a);
    $$(".v-n2").forEach(e => e.textContent = b);
    $$(".v-date").forEach(e => e.textContent = date);
    $$(".v-city").forEach(e => e.textContent = city);
    $$(".v-ini").forEach(e => e.textContent = `${[...a][0]}&${[...b][0]}`.toUpperCase());
    $$(".art-names").forEach(e => e.style.setProperty("--len", Math.max(6, a.length, b.length)));
    $$(".pass-main .script,.tcard .script,.stub .script").forEach(e => e.style.setProperty("--len", Math.max(12, a.length + b.length + 3)));
    const couple = state.n1.trim() && state.n2.trim() ? `${state.n1.trim()} & ${state.n2.trim()}` : "";
    $("#tryOrder").href = wa(t("style")(STYLES[state.style][state.lang], couple, chosenDate() ? date : ""));
    compose();
    tick();
  }

  $$("[data-bind]").forEach(input => {
    input.addEventListener("input", () => {
      const key = input.dataset.bind;
      state[key] = input.value;
      $$(`[data-bind="${key}"]`).forEach(o => { if (o !== input) o.value = input.value; });
      refresh();
    });
  });
  $("#try").addEventListener("submit", e => e.preventDefault());
  $("#compose").addEventListener("submit", e => e.preventDefault());

  /* ---------- enveloppe ---------- */
  const scene = $("#scene"), heroCard = $("#heroCard");
  let touched = false;
  function burst() {
    if (reduce) return;
    const host = $(".hero-stage"), s = scene.getBoundingClientRect(), h = host.getBoundingClientRect();
    host.style.position = "relative";
    const x = s.left - h.left + s.width / 2, y = s.top - h.top + s.width * .94;
    const colors = ["#efdfb4", "#c9a257", "#e6bcc1", "#fffaf7"];
    for (let i = 0; i < 44; i++) {
      const p = document.createElement("i");
      const size = 4 + Math.random() * 7;
      p.style.cssText = `position:absolute;left:${x}px;top:${y}px;width:${size}px;height:${size * (Math.random() > .5 ? 1 : .45)}px;background:${colors[i % 4]};border-radius:${Math.random() > .5 ? "50%" : "1px"};pointer-events:none;z-index:9`;
      host.appendChild(p);
      const ang = -Math.PI / 2 + (Math.random() - .5) * 3.6, dist = 70 + Math.random() * s.width * .5;
      const dx = Math.cos(ang) * dist, dy = Math.sin(ang) * dist;
      p.animate([
        { transform: "translate(0,0) rotate(0)", opacity: 1 },
        { transform: `translate(${dx}px,${dy}px) rotate(${Math.random() * 400}deg)`, opacity: 1, offset: .55 },
        { transform: `translate(${dx * 1.15}px,${dy + 130}px) rotate(${Math.random() * 700}deg)`, opacity: 0 }
      ], { duration: 1500 + Math.random() * 900, easing: "cubic-bezier(.15,.7,.4,1)" }).onfinish = () => p.remove();
    }
  }
  function openEnvelope() {
    if (!scene.classList.contains("closed")) return;
    scene.classList.remove("closed");
    heroCard.firstElementChild?.classList.add("write");
    setTimeout(burst, 350);
  }
  function closeEnvelope() {
    scene.classList.add("closed");
    heroCard.firstElementChild?.classList.remove("write");
  }
  $("#envHit").addEventListener("click", () => { touched = true; scene.classList.contains("closed") ? openEnvelope() : closeEnvelope(); });
  $$("#try input").forEach(i => i.addEventListener("focus", () => { touched = true; openEnvelope(); }));

  function setStyle(style, animate = true) {
    state.style = style;
    heroCard.innerHTML = art(style, scene.classList.contains("closed") ? "" : "write");
    $$("#swatches button").forEach(b => b.setAttribute("aria-pressed", b.dataset.style === style));
    if (animate && !reduce) heroCard.firstElementChild.animate([{ transform: "perspective(900px) rotateY(-70deg) scale(.94)" }, { transform: "none" }], { duration: 700, easing: "cubic-bezier(.2,.8,.2,1)" });
    refresh();
  }
  $$("#swatches button").forEach(b => b.addEventListener("click", () => { touched = true; openEnvelope(); setStyle(b.dataset.style); }));

  /* ---------- pétales ---------- */
  function petals(canvas, count) {
    if (reduce) return;
    const ctx = canvas.getContext("2d");
    let w = 0, h = 0, raf = 0, visible = false, parts = [];
    const make = anywhere => ({
      x: Math.random() * w, y: anywhere ? Math.random() * h : -20, s: 3 + Math.random() * 6, vy: .18 + Math.random() * .45, ph: Math.random() * 7,
      r: Math.random() * 6, vr: (Math.random() - .5) * .018, gold: Math.random() > .55, a: .18 + Math.random() * .42
    });
    function size() {
      const d = Math.min(devicePixelRatio || 1, 2);
      w = canvas.clientWidth; h = canvas.clientHeight;
      canvas.width = w * d; canvas.height = h * d; ctx.setTransform(d, 0, 0, d, 0, 0);
      const n = w < 700 ? Math.round(count * .55) : count;
      parts = Array.from({ length: n }, () => make(true));
    }
    function frame(time) {
      ctx.clearRect(0, 0, w, h);
      for (const p of parts) {
        p.y += p.vy; p.x += Math.sin(time / 1400 + p.ph) * .35; p.r += p.vr;
        if (p.y > h + 20) Object.assign(p, make(false));
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.r); ctx.globalAlpha = p.a;
        ctx.fillStyle = p.gold ? "#e6c680" : "#dd8f9f"; ctx.beginPath();
        if (p.gold) { ctx.arc(0, 0, p.s * .28, 0, 7); }
        else { const s = p.s; ctx.moveTo(0, -s); ctx.bezierCurveTo(s, -s * .6, s * .8, s * .7, 0, s); ctx.bezierCurveTo(-s * .8, s * .7, -s, -s * .6, 0, -s); }
        ctx.fill(); ctx.restore();
      }
      raf = visible && !document.hidden ? requestAnimationFrame(frame) : 0;
    }
    const run = () => { if (!raf && visible && !document.hidden) raf = requestAnimationFrame(frame); };
    new ResizeObserver(size).observe(canvas);
    new IntersectionObserver(([e]) => { visible = e.isIntersecting; run(); }).observe(canvas);
    document.addEventListener("visibilitychange", run);
  }

  /* ---------- ruban + manifeste ---------- */
  function renderRibbon() {
    const items = KG.ribbon[state.lang].map(x => `<span>${esc(x)}<svg><use href="#i-rings"/></svg></span>`).join("");
    $("#ribbon").innerHTML = items + items;
  }
  function splitWords() {
    const p = $("#words");
    const text = p.textContent.trim();
    p.innerHTML = text.split(/ +/).map(w => `<span>${esc(w)}</span>`).join(" ");
  }

  /* ---------- galerie ---------- */
  const ORDER = [["classique", "invite"], ["afrochic", "pass"], ["minimaliste", "invite"], ["romantique", "pass"], ["afrochic", "invite"], ["classique", "pass"], ["romantique", "invite"], ["minimaliste", "pass"], ["classique", "table"], ["afrochic", "table"], ["minimaliste", "table"], ["romantique", "table"]];
  function object(style, kind, i) {
    if (kind === "invite") return art(style);
    if (kind === "pass") return `<div class="pass skin-${style}"><div class="pass-main"><small>${t("admit")}</small><span class="script">${namesHTML}</span><b class="v-date"></b><small class="v-city"></small></div><div class="pass-stub">${qr(40 + i)}<span>Table 7</span></div></div>`;
    return `<div class="tcard skin-${style}"><em>Table</em><strong>7</strong><span class="script">${namesHTML}</span><small class="v-date"></small></div>`;
  }
  function renderGallery() {
    $("#gallery").innerHTML = ORDER.map(([s, k], i) => `<figure class="piece" data-style="${s}" data-kind="${k}">
      <div class="stage kind-${k}" data-style="${s}"><div class="object">${object(s, k, i)}</div></div>
      <figcaption><div><b>${STYLES[s][state.lang]}</b><span>${t(k)}</span></div>
      <div class="acts"><button type="button" data-try="${s}">${t("try")}</button><a target="_blank" rel="noopener" href="${esc(wa(t("style")(`${STYLES[s][state.lang]} (${t(k)})`, "", "")))}">${t("ask")}</a></div></figcaption></figure>`).join("");
    applyFilter(false);
  }
  function applyFilter(animate) {
    const pieces = $$(".piece");
    const before = new Map(pieces.filter(p => !p.hidden).map(p => [p, p.getBoundingClientRect()]));
    pieces.forEach(p => p.hidden = state.filter === "all" ? p.dataset.kind === "table" : p.dataset.style !== state.filter);
    if (!animate || reduce) return;
    pieces.filter(p => !p.hidden).forEach((p, i) => {
      const old = before.get(p), now = p.getBoundingClientRect();
      p.animate(old ? [{ transform: `translate(${old.left - now.left}px,${old.top - now.top}px)` }, { transform: "none" }]
        : [{ opacity: 0, transform: "translateY(30px) scale(.92)" }, { opacity: 1, transform: "none" }],
        { duration: 600, delay: old ? 0 : i * 60, easing: "cubic-bezier(.2,.8,.2,1)", fill: "backwards" });
    });
  }
  $("#filters").addEventListener("click", e => {
    const b = e.target.closest("[data-filter]"); if (!b) return;
    state.filter = b.dataset.filter;
    $$("#filters button").forEach(x => x.setAttribute("aria-pressed", x === b));
    applyFilter(true);
  });
  const gallery = $("#gallery");
  gallery.addEventListener("click", e => {
    const b = e.target.closest("[data-try]"); if (!b) return;
    touched = true; setStyle(b.dataset.try, false); closeEnvelope();
    $("#home").scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
    setTimeout(openEnvelope, reduce ? 0 : 1000);
  });
  if (fine && !reduce) {
    gallery.addEventListener("pointermove", e => {
      const s = e.target.closest(".stage"); if (!s) return;
      const r = s.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      s.style.setProperty("--rx", `${(.5 - y) * 22}deg`); s.style.setProperty("--ry", `${(x - .5) * 26}deg`);
      s.style.setProperty("--gx", `${x * 100}%`); s.style.setProperty("--gy", `${y * 100}%`);
    });
    gallery.addEventListener("pointerout", e => {
      const s = e.target.closest(".stage"); if (!s || s.contains(e.relatedTarget)) return;
      s.style.setProperty("--rx", "0deg"); s.style.setProperty("--ry", "0deg");
    });
  }

  /* ---------- créations réelles ---------- */
  const rail = $("#rail");
  let peekObserver;
  function renderRail() {
    rail.innerHTML = KG.creations.map(c => `<a class="letter tone-${c.tone}" href="${esc(c.url)}" target="_blank" rel="noopener">
      <div class="letter-stage"><div class="le" aria-hidden="true"><i class="le-back"></i>
        <div class="le-card">${c.image ? `<img src="${esc(c.image)}" alt="" loading="lazy">` : `<span class="script">${esc(c.a)} &amp; ${esc(c.b)}</span>`}</div>
        <i class="le-front"></i><i class="le-flap"></i><span class="le-seal">${esc([...c.a][0])}&amp;${esc([...c.b][0])}</span></div></div>
      <div class="letter-cap"><b>${esc(c.a)} &amp; ${esc(c.b)}</b><span>${esc(c.note[state.lang])}<em>${t("open")}</em></span></div></a>`).join("");
    if (!fine) {
      peekObserver?.disconnect();
      peekObserver = new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle("peek", e.intersectionRatio > .85)), { threshold: [0, .85, 1] });
      $$(".letter", rail).forEach(l => peekObserver.observe(l));
    }
  }
  const slide = dir => rail.scrollBy({ left: dir * ($(".letter", rail).offsetWidth + 20), behavior: reduce ? "auto" : "smooth" });
  $("#prev").addEventListener("click", () => slide(-1));
  $("#next").addEventListener("click", () => slide(1));

  /* ---------- démonstration téléphone ---------- */
  const SCREENS = ["cover", "story", "program", "photos", "venue", "rsvp", "pass"];
  const features = $("#features");
  let current = "cover", auto = !reduce, phoneSeen = false, autoTimer = 0;
  function go(name) {
    current = name;
    $$(".screen").forEach(s => s.classList.toggle("on", s.dataset.screen === name));
    $$("#features button").forEach(b => { b.classList.toggle("on", b.dataset.go === name); b.setAttribute("aria-current", b.dataset.go === name); });
    $$("#tabs button").forEach(b => b.classList.toggle("on", b.dataset.go === (name === "pass" ? "rsvp" : name)));
    const on = $("#features button.on");
    if (on && features.scrollWidth > features.clientWidth) features.scrollTo({ left: on.parentElement.offsetLeft - features.offsetLeft - 20, behavior: "smooth" });
    schedule();
  }
  function schedule() {
    clearTimeout(autoTimer);
    features.classList.remove("auto");
    if (!auto || !phoneSeen) return;
    void features.offsetWidth;
    features.classList.add("auto");
    autoTimer = setTimeout(() => go(SCREENS[(SCREENS.indexOf(current) + 1) % SCREENS.length]), 4800);
  }
  $("#experience").addEventListener("click", e => {
    const b = e.target.closest("[data-go]"); if (!b) return;
    auto = false; go(b.dataset.go);
  });
  $("#phone").addEventListener("focusin", () => { auto = false; schedule(); });
  new IntersectionObserver(([e]) => { phoneSeen = e.isIntersecting; schedule(); }, { threshold: .25 }).observe($("#experience .exp-grid"));

  let lastReply = null;
  function showReply() {
    if (!lastReply) return;
    const { name, yes, seats } = lastReply;
    $("#thanks").textContent = t(yes ? "yes" : "no")(name);
    $("#passName").textContent = name;
    $("#passSeats").textContent = t("seats")(seats);
    $(".ticket").hidden = !yes;
  }
  $("#rsvp").addEventListener("submit", e => {
    e.preventDefault();
    const name = $("#guest").value.trim(); if (!name) return $("#guest").focus();
    lastReply = { name, yes: $('input[name="att"]:checked').value === "yes", seats: +$("#seats").value };
    showReply(); auto = false; go("pass");
  });

  function tick() {
    let s = Math.max(0, Math.floor((weddingDate() - Date.now()) / 1000));
    const v = { d: Math.floor(s / 86400), h: Math.floor(s / 3600) % 24, m: Math.floor(s / 60) % 60, s: s % 60 };
    for (const k in v) $(`#count [data-c="${k}"]`).textContent = String(v[k]).padStart(2, "0");
  }
  setInterval(tick, 1000);

  function drawShots() {
    const line = 'fill="none" stroke="#fff6ea" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"';
    const motifs = [
      `<circle cx="38" cy="64" r="17"/><circle cx="62" cy="58" r="17"/><path d="M62 33l6 6-6 8-6-8z"/>`,
      `<circle cx="50" cy="45" r="10"/><circle cx="36" cy="55" r="9"/><circle cx="64" cy="55" r="9"/><circle cx="50" cy="62" r="8"/><path d="M42 70l12 28M58 70L46 98M50 70v28"/>`,
      `<path d="M26 36h22l-3 22a8 8 0 0 1-16 0zM37 66v24M28 92h18" transform="rotate(10 37 64)"/><path d="M52 36h22l-3 22a8 8 0 0 1-16 0zM63 66v24M54 92h18" transform="rotate(-10 63 64)"/>`,
      `<path d="M24 96h52M30 96V76h40v20M36 76V60h28v16M42 60V47h16v13M50 47v-9"/><circle cx="50" cy="34" r="3"/>`
    ];
    const bg = [["#b9566f", "#5d132c"], ["#d9b26c", "#8d6a2a"], ["#5666a8", "#18214d"], ["#8da286", "#46594a"]];
    $("#shots").innerHTML = (KG.demoPhotos.length ? KG.demoPhotos.slice(0, 4).map(src => `<div class="shot"><img src="${esc(src)}" alt="" loading="lazy"></div>`)
      : motifs.map((m, i) => `<div class="shot"><svg viewBox="0 0 100 133" aria-hidden="true"><defs><linearGradient id="g${i}" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${bg[i][0]}"/><stop offset="1" stop-color="${bg[i][1]}"/></linearGradient></defs><rect width="100" height="133" fill="url(#g${i})"/><g ${line}>${m}</g></svg></div>`)).join("");
  }

  /* ---------- décors des services ---------- */
  function drawServices() {
    const rnd = seeded(17);
    $("#tables").innerHTML = [1, 2, 3, 4, 5, 6].map(n => `<div class="tbl">${n}${Array.from({ length: 8 }, (_, i) => `<i style="--a:${i * 45}deg;--d:${(rnd() * 3).toFixed(2)}s"></i>`).join("")}</div>`).join("");
    const r = seeded(33);
    let s = "";
    for (let x = 2; x <= 100; x += 8) s += floral(x, 9 + Math.sin(x / 16) * 5 + (x < 25 || x > 75 ? 5 : 0), 2.4, r, 1.15);
    for (let y = 24; y <= 56; y += 9) s += floral(4, y, 2, r, 1 - y / 130) + floral(96, y - 5, 2, r, 1 - y / 130);
    $("#garland").innerHTML = `<svg viewBox="0 0 100 156" preserveAspectRatio="none">${s}</svg>`;
  }

  /* ---------- tarifs ---------- */
  function renderPlans() {
    $("#plans").innerHTML = KG.plans.map(p => `<article class="plan${p.featured ? " featured" : ""}">
      <p class="tag">${esc(p.tag[state.lang])}</p><h3>${esc(p.name[state.lang])}</h3>
      <p class="price"><span data-count="${p.price}">${money(p.price)}</span><small>FCFA</small></p>
      <p class="desc">${esc(p.desc[state.lang])}</p>
      <a class="btn" target="_blank" rel="noopener" href="${esc(wa(t("orderPlan")(p.name[state.lang], money(p.price))))}">${t("order")}</a>
      <button type="button" class="pick" data-pick="${p.id}">${t("pick")}</button></article>`).join("");
    $("#planChoice").innerHTML = KG.plans.map(p => `<label><input type="radio" name="plan" value="${p.id}"${p.id === state.plan ? " checked" : ""}><span>${esc(p.name[state.lang])}</span></label>`).join("");
  }
  $("#plans").addEventListener("click", e => {
    const b = e.target.closest("[data-pick]"); if (!b) return;
    state.plan = b.dataset.pick;
    $(`input[name="plan"][value="${state.plan}"]`).checked = true;
    compose(true);
    $("#demande").scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  });
  if (fine) $("#plans").addEventListener("pointermove", e => {
    const c = e.target.closest(".plan"); if (!c) return;
    const r = c.getBoundingClientRect();
    c.style.setProperty("--mx", `${e.clientX - r.left}px`); c.style.setProperty("--my", `${e.clientY - r.top}px`);
  });
  new IntersectionObserver(([e], obs) => {
    if (!e.isIntersecting) return;
    obs.disconnect();
    if (reduce) return;
    const start = performance.now();
    (function step(now) {
      const k = clamp((now - start) / 1300), ease = 1 - Math.pow(1 - k, 3);
      $$("[data-count]").forEach(el => el.textContent = money(Math.round(el.dataset.count * ease / 500) * 500));
      if (k < 1) requestAnimationFrame(step);
    })(start);
  }, { threshold: .3 }).observe($("#plans"));

  /* ---------- composeur de demande ---------- */
  function compose(bump) {
    const plan = KG.plans.find(p => p.id === state.plan);
    const a = state.n1.trim(), b = state.n2.trim(), d = chosenDate();
    const opts = $$("#options input:checked").map(i => i.nextElementSibling.textContent);
    const note = $("#cmsg").value.trim();
    const colon = state.lang === "fr" ? " : " : ": ";
    const line = (k, v) => `${t(k)}${colon}${v}`;
    const lines = [t("msgIntro"), "",
      line("couple", a || b ? [a, b].filter(Boolean).join(" & ") : t("tbc")),
      line("date", d ? fmtDate(d) : t("tbc")),
      line("city", state.city.trim() || t("tbc")),
      line("guests", `${t("about")} ${$("#cguests").value}`),
      line("plan", `${plan.name[state.lang]} (${money(plan.price)} FCFA)`),
      line("styleL", STYLES[state.style][state.lang])];
    if (opts.length) lines.push(line("opts", opts.join(", ")));
    if (note) lines.push(line("note", note));
    const msg = lines.join("\n");
    const bubble = $("#bubble");
    bubble.textContent = msg;
    $("#send").href = wa(msg);
    $("#total").textContent = t("total")(money(plan.price)) + (opts.length ? t("quote") : "");
    $("#gout").textContent = $("#cguests").value;
    if (bump && !reduce) { bubble.classList.remove("bump"); void bubble.offsetWidth; bubble.classList.add("bump"); }
  }
  $("#compose").addEventListener("input", e => {
    if (e.target.name === "plan") state.plan = e.target.value;
    compose(e.target.type === "radio" || e.target.type === "checkbox");
  });

  /* ---------- langue ---------- */
  const translatable = $$("[data-en]");
  translatable.forEach(n => n.dataset.fr = n.innerHTML);
  function setLang(lang) {
    state.lang = lang; store.set("kg-lang", lang); root.lang = lang;
    translatable.forEach(n => n.innerHTML = n.dataset[lang]);
    const b = $("#lang");
    b.textContent = lang === "fr" ? "EN" : "FR";
    b.setAttribute("aria-label", lang === "fr" ? "Switch to English" : "Passer en français");
    renderRibbon(); splitWords(); renderGallery(); renderRail(); renderPlans();
    $$("[data-wa]").forEach(el => {
      const key = el.dataset.wa;
      el.href = wa(key === "hello" ? t("hello") : t("service")(el.closest(".svc-text").querySelector("h3").textContent));
      el.target = "_blank"; el.rel = "noopener";
    });
    setStyle(state.style, false);
    showReply();
    onScroll();
  }
  $("#lang").addEventListener("click", () => setLang(state.lang === "fr" ? "en" : "fr"));

  /* ---------- navigation ---------- */
  const header = $(".top"), burger = $("#burger");
  function menu(open) {
    header.classList.toggle("open", open);
    burger.setAttribute("aria-expanded", open);
    root.style.overflow = open ? "hidden" : "";
  }
  burger.addEventListener("click", () => menu(!header.classList.contains("open")));
  $("#nav").addEventListener("click", e => { if (e.target.closest("a")) menu(false); });
  addEventListener("keydown", e => { if (e.key === "Escape") menu(false); });
  matchMedia("(min-width: 921px)").addEventListener("change", () => menu(false));

  const spy = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) $$("#nav a").forEach(a => a.classList.toggle("active", a.getAttribute("href") === `#${e.target.id}`));
  }), { rootMargin: "-45% 0px -50% 0px" });
  $$("main section[id]").forEach(s => spy.observe(s));

  /* ---------- effets liés au défilement ---------- */
  const bar = $(".progress i"), fab = $("#fab"), steps = $("#steps"), cards = $$(".svc");
  function onScroll() {
    const y = scrollY, vh = innerHeight, max = root.scrollHeight - vh;
    bar.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
    header.classList.toggle("scrolled", y > 24);
    const contact = $("#contact").getBoundingClientRect();
    fab.classList.toggle("show", y > vh * .8 && contact.top > vh * .5);

    const words = $$("#words span"), wr = $("#words").getBoundingClientRect();
    const wp = reduce ? 1 : clamp((vh * .9 - wr.top) / (vh * .45 + wr.height * .4));
    words.forEach((w, i) => w.style.opacity = .16 + .84 * clamp(wp * (words.length + 3) - i));

    const sr = steps.getBoundingClientRect();
    steps.style.setProperty("--p", clamp((vh * .72 - sr.top) / sr.height));
    $$("li", steps).forEach(li => li.classList.toggle("on", li.getBoundingClientRect().top < vh * .72));

    if (!reduce && innerWidth > 820) {
      const rects = cards.map(c => c.getBoundingClientRect());
      cards.forEach((c, i) => {
        let depth = 0;
        for (let j = i + 1; j < cards.length; j++) depth += clamp(1 - (rects[j].top - rects[i].top - 16 * (j - i)) / rects[i].height);
        c.style.transform = depth ? `scale(${1 - depth * .028})` : "";
        c.style.filter = depth ? `brightness(${1 - Math.min(depth, 2) * .09})` : "";
      });
    }
  }
  let ticking = false;
  const queue = () => { if (!ticking) { ticking = true; requestAnimationFrame(() => { onScroll(); ticking = false; }); } };
  addEventListener("scroll", queue, { passive: true });
  addEventListener("resize", queue);

  const reveal = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add("in"); reveal.unobserve(e.target); }
  }), { threshold: .2 });

  if (fine && !reduce) $$(".magnetic").forEach(el => {
    el.addEventListener("pointermove", e => {
      const r = el.getBoundingClientRect();
      el.style.setProperty("--x", `${(e.clientX - r.left - r.width / 2) * .14}px`);
      el.style.setProperty("--y", `${(e.clientY - r.top - r.height / 2) * .22}px`);
    });
    el.addEventListener("pointerleave", () => { el.style.setProperty("--x", "0px"); el.style.setProperty("--y", "0px"); });
  });

  /* ---------- contact ---------- */
  $("#phoneNo").textContent = KG.phoneDisplay;
  $("#copy").addEventListener("click", async () => {
    try { await navigator.clipboard.writeText(KG.phoneDisplay); $("#copyState").textContent = t("copied"); }
    catch { const r = document.createRange(); r.selectNodeContents($("#phoneNo")); getSelection().removeAllRanges(); getSelection().addRange(r); $("#copyState").textContent = t("selected"); }
  });
  if (KG.adminUrl) { const a = $("#admin"); a.href = KG.adminUrl; a.hidden = false; }
  $("#year").textContent = new Date().getFullYear();

  /* ---------- démarrage ---------- */
  drawShots(); drawServices();
  $("#qr").insertAdjacentHTML("afterbegin", qr(777));
  setLang(state.lang);
  go("cover");
  $$(".head h2,.real-head h3,.exp-head h2,.process h2,.about-text h2,.contact h2,.manifest h2,.faq h2,.svc-art,.emblem").forEach(el => {
    if (!el.matches(".svc-art,.emblem")) el.classList.add("rise");
    reveal.observe(el);
  });
  petals($("#petals"), 38);
  petals($("#petals2"), 28);
  requestAnimationFrame(() => root.classList.add("loaded"));
  if (reduce) openEnvelope();
  else setTimeout(() => { if (!touched) openEnvelope(); }, 1250);
})();
