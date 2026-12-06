"use strict";

/* ============ ДАННЫЕ: официальные рейтинги UFC ============ */
// Источник: https://www.ufc.com/rankings
// Префикс "=" означает делёж позиции с предыдущим бойцом.
let RANK_DATE = "21 ноября 2026";
let RANK_LIVE = false; // true, когда рейтинги получены автоматически с ufc.com
const SRC = "https://www.ufc.com/rankings";

const DIV = [
  { id: "flw", n: "Наилегчайший вес", g: "m", c: "Joshua Van", l: ["Alexandre Pantoja", "=Manel Kape", "Brandon Royval", "Tatsuro Taira", "Kyoji Horiguchi", "Lone’er Kavanagh", "Asu Almabayev", "Brandon Moreno", "Amir Albazi", "Ramazan Temirov", "Tim Elliott", "Steve Erceg", "=Sumudaerji", "Charles Johnson", "Tagir Ulanbekov"] },
  { id: "bw", n: "Легчайший вес", g: "m", c: "Petr Yan", l: ["Merab Dvalishvili", "Sean O'Malley", "Song Yadong", "Umar Nurmagomedov", "Mario Bautista", "Cory Sandhagen", "Payton Talbott", "David Martinez", "Aiemann Zahabi", "Raul Rosas Jr.", "Marlon Vera", "Marcus McGhee", "=Deiveson Figueiredo", "Raoni Barcelos", "Bryce Mitchell"] },
  { id: "fw", n: "Полулёгкий вес", g: "m", c: "Alexander Volkanovski", l: ["Movsar Evloev", "=Diego Lopes", "Lerone Murphy", "Jean Silva", "Kevin Vallejos", "Aljamain Sterling", "Arnold Allen", "Yair Rodriguez", "Youssef Zalal", "Steve Garcia", "Aaron Pico", "Patricio Pitbull", "Pat Sabatini", "David Onama", "Josh Emmett"] },
  { id: "lw", n: "Лёгкий вес", g: "m", c: "Justin Gaethje", l: ["Ilia Topuria", "Arman Tsarukyan", "Charles Oliveira", "Max Holloway", "Paddy Pimblett", "Benoît Saint Denis", "Quillan Salkilld", "Mauricio Ruffy", "Salahdine Parnasse", "Mateusz Gamrot", "Rafael Fiziev", "Tom Nolan", "Renato Moicano", "Dan Hooker", "Grant Dawson"] },
  { id: "ww", n: "Полусредний вес", g: "m", c: "Islam Makhachev", l: ["Ian Machado Garry", "Carlos Prates", "Michael Morales", "Jack Della Maddalena", "Gabriel Bonfim", "Sean Brady", "Belal Muhammad", "Leon Edwards", "Mike Malott", "Kamaru Usman", "Uroš Medić", "Yaroslav Amosov", "Joaquin Buckley", "Kevin Holland", "Daniel Rodriguez"] },
  { id: "mw", n: "Средний вес", g: "m", c: "Sean Strickland", l: ["Khamzat Chimaev", "Dricus Du Plessis", "Nassourdine Imavov", "Brendan Allen", "Caio Borralho", "Joe Pyfer", "Gregory Rodrigues", "Anthony Hernandez", "Israel Adesanya", "Christian Leroy Duncan", "Ikram Aliskerov", "Abus Magomedov", "Bo Nickal", "Shara Magomedov", "Jared Cannonier"] },
  { id: "lhw", n: "Полутяжёлый вес", g: "m", c: "Carlos Ulberg", l: ["Magomed Ankalaev", "Navajo Stirling", "Jiří Procházka", "Alex Pereira", "Khalil Rountree Jr.", "Dominick Reyes", "Paulo Costa", "Bogdan Guskov", "Azamat Murzakanov", "Robert Whittaker", "Jan Błachowicz", "Abdul Rakhman Yakhyaev", "Alonzo Menifield", "Reinier de Ridder", "Nikita Krylov"] },
  { id: "hw", n: "Тяжёлый вес", g: "m", c: "Ciryl Gane", l: ["Tom Aspinall", "Alexander Volkov", "Sergei Pavlovich", "Josh Hokit", "Curtis Blaydes", "Johnny Walker", "Rizvan Kuniev", "Waldo Cortes Acosta", "Vitor Petrino", "Serghei Spivac", "Ante Delija", "Valter Walker", "Tyrell Fortune", "Derrick Lewis", "Aleksandar Rakić"] },
  { id: "sw", n: "Женский минимальный вес", g: "w", c: "Mackenzie Dern", l: ["Zhang Weili", "Tatiana Suarez", "Denise Gomes", "Gillian Robertson", "Fatima Kline", "Yan Xiaonan", "Loopy Godinez", "Alexia Thainara", "Tabatha Ricci", "Amanda Lemos", "Jéssica Andrade", "Amanda Ribas", "Piera Rodriguez", "Angela Hill", "Mizuki"] },
  { id: "wflw", n: "Женский наилегчайший вес", g: "w", c: "Natalia Silva", l: ["Valentina Shevchenko", "Alexa Grasso", "Manon Fiorot", "Jasmine Jasudavicius", "Erin Blanchfield", "Rose Namajunas", "Maycee Barber", "Wang Cong", "Tracy Cortez", "Miranda Maverick", "Karine Silva", "Casey O'Neill", "Eduarda Moura", "Regina Tarin", "Gabriella Fernandes"] },
  { id: "wbw", n: "Женский легчайший вес", g: "w", c: "Kayla Harrison", l: ["Amanda Nunes", "Julianna Peña", "=Joselyne Edwards", "Ailin Perez", "Luana Santos", "Yana Santos", "Bia Mesquita", "Raquel Pennington", "Jacqueline Cavalcanti", "Karol Rosa", "Michelle Montague", "Macy Chiasson", "Nora Cornolle", "Alice Pereira", "Chelsea Chandler"] }
];

const P4P = {
  m: ["Islam Makhachev", "Alexander Volkanovski", "Petr Yan", "Justin Gaethje", "Ilia Topuria", "Joshua Van", "Sean Strickland", "Ciryl Gane", "Tom Aspinall", "Merab Dvalishvili", "Alex Pereira", "Khamzat Chimaev", "Arman Tsarukyan", "Alexandre Pantoja", "Carlos Ulberg"],
  w: ["Kayla Harrison", "Valentina Shevchenko", "Zhang Weili", "Natalia Silva", "Mackenzie Dern", "Alexa Grasso", "Amanda Nunes", "Manon Fiorot", "Tatiana Suarez", "Jasmine Jasudavicius", "Erin Blanchfield", "Julianna Peña", "Rose Namajunas", "Denise Gomes", "Joselyne Edwards"]
};

// Список позиций с учётом разделённых мест
function ranked(list) {
  let prev = 0;
  return list.map((s, i) => {
    const tie = s[0] === "=";
    const r = tie ? prev : i + 1;
    prev = r;
    return { name: tie ? s.slice(1) : s, r };
  });
}

// Где встречается каждый боец (для профиля и поиска)
const M = {};
let ALL = [];
const addM = (n, label, r) => (M[n] = M[n] || []).push({ label, r });
function buildM() {
  Object.keys(M).forEach(k => delete M[k]);
  DIV.forEach(d => {
    addM(d.c, d.n, "C");
    ranked(d.l).forEach(x => addM(x.name, d.n, x.r));
  });
  P4P.m.forEach((n, i) => addM(n, "P4P, мужчины", i + 1));
  P4P.w.forEach((n, i) => addM(n, "P4P, женщины", i + 1));
  ALL = Object.keys(M).sort();
}
buildM();

/* ============ УТИЛИТЫ ============ */
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const ini = n => n.split(" ").filter(w => /^[A-Za-zÀ-ž]/.test(w)).map(w => w[0]).slice(0, 2).join("").toUpperCase();

const SLUG_X = { "Patricio Pitbull": "patricio-freire", "Sumudaerji": "su-mudaerji", "Regina Tarin": "regina-malpica-rivera", "Mizuki": "mizuki-inoue", "Abdul Rakhman Yakhyaev": "abdulrakhman-yakhyaev", "Jan Błachowicz": "jan-blachowicz" };
const SLUGS = {}; // адреса профилей, полученные с ufc.com
const slug = n => SLUGS[n] || SLUG_X[n] || n.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[’']/g, "").replace(/\./g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

/* ============ ДАННЫЕ ИЗ ВИКИПЕДИИ: фото, рекорд, биография ============ */
const TITLE_X = { "Mizuki": "Mizuki Inoue", "Sumudaerji": "Su Mudaerji", "Patricio Pitbull": "Patrício Freire" };
const KEY = "ufcF9", TTL = 12 * 3600e3;
let F = {};
try { F = JSON.parse(localStorage.getItem(KEY) || "{}"); } catch (e) { F = {}; }
const tried = new Set();
const saveF = () => { try { localStorage.setItem(KEY, JSON.stringify(F)); } catch (e) { } };

async function wapi(p) {
  const u = new URL("https://en.wikipedia.org/w/api.php");
  Object.entries({ format: "json", formatversion: 2, origin: "*", ...p }).forEach(([k, v]) => u.searchParams.set(k, v));
  const r = await fetch(u);
  if (!r.ok) throw new Error("wiki");
  return r.json();
}

function parsePage(pg) {
  const txt = (pg.revisions && pg.revisions[0] && pg.revisions[0].slots.main.content) || "";
  const num = (...ks) => {
    for (const k of ks) {
      const m = txt.match(new RegExp("\\|\\s*" + k + "\\s*=\\s*(\\d+)"));
      if (m) return +m[1];
    }
    return null;
  };
  const has = /\|\s*mma_(win|loss|ko|sub|dec|kowin|subwin|decwin|dqwin|otherwin|koloss|subloss|decloss|dqloss|otherloss|lossko|losssub|lossdec)\s*=/i.test(txt);
  const sum = ks => ks.reduce((a, k) => a + (num(k) || 0), 0);
  const ko = num("mma_kowin", "mma_ko"), sb = num("mma_subwin", "mma_sub"), dc = num("mma_decwin", "mma_dec");
  const win = num("mma_win") !== null ? num("mma_win") : sum(["mma_kowin", "mma_subwin", "mma_decwin", "mma_dqwin", "mma_otherwin", "mma_ko", "mma_sub", "mma_dec", "mma_dq", "mma_other"]);
  const loss = num("mma_loss") !== null ? num("mma_loss") : sum(["mma_koloss", "mma_subloss", "mma_decloss", "mma_dqloss", "mma_otherloss", "mma_lossko", "mma_losssub", "mma_lossdec", "mma_lossdq", "mma_lossother"]);
  let nick = (txt.match(/\|\s*nickname\s*=\s*([^\n]+)/) || [])[1] || "";
  nick = nick.replace(/\[\[(?:[^\]|]*\|)?([^\]]*)\]\]/g, "$1").replace(/<[^>]*>|\{\{[^}]*\}\}|''+|"/g, "").trim();
  if (nick.length > 40) nick = "";
  const ft = num("height_ft"), inch = num("height_in") || 0, reach = num("reach_in");
  return {
    ok: has,
    img: (pg.thumbnail && pg.thumbnail.source) || "",
    desc: pg.description || "",
    bio: pg.extract || "",
    title: pg.title,
    win, loss, draw: num("mma_draw") || 0, nc: num("mma_nc") || 0,
    ko, sub: sb, dec: dc,
    nick,
    h: ft ? Math.round((ft * 12 + inch) * 2.54) : null,
    reach: reach ? Math.round(reach * 2.54) : null,
    t: Date.now()
  };
}

async function fetchTitles(map) {
  const titles = [...new Set(Object.values(map))];
  const d = await wapi({
    action: "query", redirects: 1, titles: titles.join("|"),
    prop: "revisions|pageimages|extracts|description",
    rvprop: "content", rvslots: "main",
    piprop: "thumbnail", pithumbsize: 500,
    exintro: 1, explaintext: 1, exsentences: 3, exlimit: "max"
  });
  const q = d.query || {}, alias = {}, byT = {}, res = {};
  [...(q.normalized || []), ...(q.redirects || [])].forEach(x => (alias[x.from] = x.to));
  (q.pages || []).forEach(p => (byT[p.title] = p));
  for (const [n, t] of Object.entries(map)) {
    let x = t;
    for (let i = 0; i < 3 && alias[x]; i++) x = alias[x];
    const p = byT[x];
    if (p && !p.missing) res[n] = parsePage(p);
  }
  return res;
}

async function loadF(names) {
  const todo = [...new Set(names)].filter(n => !(F[n] && F[n].ok && Date.now() - F[n].t < TTL) && !tried.has(n));
  todo.forEach(n => tried.add(n));
  for (let i = 0; i < todo.length; i += 10) {
    const part = todo.slice(i, i + 10), map = {};
    part.forEach(n => (map[n] = TITLE_X[n] || n));
    let r = {};
    try { r = await fetchTitles(map); } catch (e) { }
    // Если страница не найдена или это не страница бойца, ищем через поиск Википедии
    const bad = part.filter(n => !(r[n] && r[n].ok));
    const m2 = {};
    await Promise.all(bad.map(async n => {
      try {
        const s = await wapi({ action: "query", list: "search", srsearch: n + " mixed martial artist", srlimit: 1 });
        if (s.query.search[0]) m2[n] = s.query.search[0].title;
      } catch (e) { }
    }));
    if (Object.keys(m2).length) {
      try {
        const r2 = await fetchTitles(m2);
        Object.entries(r2).forEach(([n, v]) => { if (v.ok) r[n] = v; });
      } catch (e) { }
    }
    part.forEach(n => {
      if (!r[n]) return;
      const o = F[n] || {};
      F[n] = Object.assign(r[n], { img2: o.img2, imgs: o.imgs, imgU: o.imgU, bioRu: o.bioRu, descRu: o.descRu });
      if (!r[n].ok && o.ok) Object.assign(F[n], { ok: true, win: o.win, loss: o.loss, draw: o.draw, nc: o.nc });
    });
    saveF();
    hydrate();
    await Promise.all(part.map(fightImg));
    saveF();
    hydrate();
  }
  const all = [...new Set(names)];
  for (let pass = 0; pass < 2; pass++) {
    const need = all.filter(n => !(F[n] && F[n].imgU && F[n].ok));
    for (let i = 0; i < need.length; i += 3) {
      await Promise.all(need.slice(i, i + 3).map(ufcImg));
      saveF();
      hydrate();
    }
  }
}

// Свои фото: вставьте ссылку на нужный снимок, например "Islam Makhachev": "https://...jpg"
const UFC_IMG = "https://ufc.com/images/styles/athlete_profile_listing_medium_1x/s3/";
// Запасные фото чемпионов с поясом (ссылки взяты со страницы ufc.com/rankings).
// Свои ссылки на фото вписывайте в IMG_X выше, они главнее всего остального.
const IMG_X = {};
const BELT = {
  "Joshua Van": UFC_IMG + "2026-09/VAN_JOSHUA_09-19.png?itok=Zhbgup7G",
  "Petr Yan": UFC_IMG + "2026-10/YAN_PETR_BELT_10-24.png?itok=VXX_SY8V",
  "Alexander Volkanovski": UFC_IMG + "2026-10/VOLKANOVSKI_ALEXANDER_BELT_10-24.png?itok=xqXnL1IC",
  "Justin Gaethje": UFC_IMG + "2026-06/GAETHJE_JUSTIN_BELT_06-14.png?itok=r5l8fHhx",
  "Islam Makhachev": UFC_IMG + "2025-01/7/MAKHACHEV_ISLAM_BELT_01-18.png?itok=KMGlSaHY",
  "Sean Strickland": UFC_IMG + "2024-01/STRICKLAND_SEAN_BELT_01-20.png?itok=PjOtBXPc",
  "Carlos Ulberg": UFC_IMG + "2026-04/ULBERG_CARLOS_BELTMOCK.png?itok=xSKIusH5",
  "Ciryl Gane": UFC_IMG + "2026-11/GANE_CIRYL_BELT_11-14.png?itok=iomPoBqS",
  "Mackenzie Dern": UFC_IMG + "2026-08/DERN_MACKENZIE_BELT_08-15.png?itok=epfCIvse",
  "Natalia Silva": UFC_IMG + "2026-10/SILVA_NATALIA_BELT.png?itok=jbLQY7_n",
  "Kayla Harrison": UFC_IMG + "2025-06/HARRISON_KAYLA_BELTMOCK.png?itok=RxWeeczC"
};
const norm = t => t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
const BAD = /interview|press|conference|headshot|portrait|signing|expo|autograph|podcast|logo|flag|poster|premiere|wedding/i;

// Ищет на Wikimedia Commons снимки с боёв и из октагона
async function fightImg(n) {
  const f = (F[n] = F[n] || { ok: false, t: Date.now() });
  if (f.img2 !== undefined) return;
  f.img2 = "";
  try {
    const sur = norm(n).split(" ").filter(w => w.length > 2 && !/^(jr\.?|de|da|du)$/.test(w)).pop();
    const d = await wapi({ action: "query", generator: "search", gsrnamespace: 6, gsrlimit: 25, gsrsearch: n + " UFC", prop: "imageinfo", iiprop: "url|mime", iiurlwidth: 1000 });
    const c = [];
    ((d.query && d.query.pages) || []).forEach(p => {
      const t = norm(p.title), ii = p.imageinfo && p.imageinfo[0];
      if (!ii || !/jpe?g|png|webp/.test(ii.mime || "") || BAD.test(t) || !t.includes(sur)) return;
      let sc = 0;
      if (/octagon/.test(t)) sc += 4;
      if (/ufc/.test(t)) sc += 3;
      if (/ vs|versus|fight|bout/.test(t)) sc += 2;
      if (/knockout|strik|kick|punch|takedown|submission/.test(t)) sc += 1;
      if (sc >= 3) c.push({ sc, u: ii.thumburl || ii.url });
    });
    c.sort((a, b) => b.sc - a.sc);
    f.imgs = c.slice(0, 6).map(x => x.u);
    if (f.imgs[0]) f.img2 = f.imgs[0];
  } catch (e) { }
}

const PROXY = ["https://api.allorigins.win/raw?url=", "https://corsproxy.io/?", "https://api.codetabs.com/v1/proxy?quest="];
const triedU = {};

// Берёт фото бойца (без пояса, высокого качества) и рекорд с его страницы на ufc.com.
// Браузер не пускает прямые запросы к ufc.com, поэтому идём через бесплатные прокси.
async function ufcImg(n) {
  const f = (F[n] = F[n] || { ok: false, t: Date.now() });
  triedU[n] = triedU[n] || 0;
  if ((f.imgU && f.ok) || triedU[n] >= 3) return;
  triedU[n]++;
  const page = "https://www.ufc.com/athlete/" + slug(n);
  for (const px of PROXY) {
    try {
      const c = new AbortController(), tm = setTimeout(() => c.abort(), 12000);
      const r = await fetch(px + encodeURIComponent(page), { signal: c.signal });
      clearTimeout(tm);
      if (!r.ok) continue;
      const h = await r.text();
      const rm = h.replace(/<[^>]+>/g, " ").match(/(\d+)-(\d+)-(\d+)\s*\(W-L-D\)/);
      if (rm && !f.ok) { f.win = +rm[1]; f.loss = +rm[2]; f.draw = +rm[3]; f.nc = f.nc || 0; f.ok = true; }
      const m = h.match(/[^"'\s()=]+\/styles\/athlete_bio_full_body\/[^"'\s()]+/) ||
                h.match(/[^"'\s()=]+\/styles\/athlete_profile_listing_medium_1x\/[^"'\s()]+/);
      if (m && !f.imgU) {
        let u = m[0].replace(/&amp;/g, "&");
        if (u.startsWith("//")) u = "https:" + u;
        else if (u.startsWith("/")) u = "https://www.ufc.com" + u;
        f.imgU = u;
      }
      if (m || rm) return;
    } catch (e) { }
  }
}

let MY = {};
try { MY = JSON.parse(localStorage.getItem("ufcMy") || "{}"); } catch (e) { MY = {}; }

// Все варианты фото по порядку: если один не загрузился, пробуем следующий.
// Своё фото из папки photos (имя файла = имя бойца латиницей через дефис) главнее автоподбора.
const srcList = n => {
  const f = F[n] || {}, sl = slug(n);
  return [MY[n], PICK[n], IMG_X[n], "photos/" + sl + ".jpg", "photos/" + sl + ".png", "photos/" + sl + ".webp", f.imgU, BELT[n], f.img2, f.img].filter(Boolean);
};

const srcOf = n => {
  const f = F[n] || {};
  return MY[n] || PICK[n] || IMG_X[n] || f.imgU || BELT[n] || f.img2 || f.img || "";
};

let PICK = {};
try { PICK = JSON.parse(localStorage.getItem("ufcPick") || "{}"); } catch (e) { PICK = {}; }

const recStr = f => f.win + "-" + f.loss + "-" + f.draw + (f.nc ? " (" + f.nc + " NC)" : "");

// Подставляет фото и рекорды в уже нарисованные карточки
function hydrate() {
  $$("[data-ph]").forEach(el => {
    const list = srcList(el.dataset.ph), key = list.join("|");
    if (el.dataset.done === key) return;
    el.dataset.done = key;
    const name = el.dataset.ph;
    const tryAt = i => {
      if (i >= list.length) return;
      const im = new Image();
      im.alt = name;
      im.onload = () => { el.innerHTML = ""; el.appendChild(im); };
      im.onerror = () => tryAt(i + 1);
      im.src = list[i];
    };
    tryAt(0);
  });
  $$("[data-rec]").forEach(el => {
    const f = F[el.dataset.rec];
    if (f && f.ok) el.textContent = recStr(f);
  });
}

/* ============ КАРТОЧКИ ============ */
function card(n, r, sub, gold) {
  const f = F[n];
  return `<article class="card${gold ? " gold" : ""}" data-n="${esc(n)}" tabindex="0">
    <div class="ph" data-ph="${esc(n)}"><b>${esc(ini(n))}</b></div>
    <span class="rk">${gold ? "Чемпион" : "#" + r}</span>
    <div class="ci"><h3>${esc(n)}</h3><p>${esc(sub)}</p>
    <em data-rec="${esc(n)}">${f && f.ok ? recStr(f) : "рекорд загружается"}</em></div></article>`;
}

function fill(sel, html, names) {
  $(sel).innerHTML = html;
  hydrate();
  loadF(names);
}

/* ============ СТРАНИЦЫ ============ */
const R = {
  home() {
    const champs = DIV.map(d => d.c);
    fill("#homeChamps", DIV.map(d => card(d.c, 0, d.n, true)).join(""), champs);
    const top = P4P.m.slice(0, 5);
    fill("#homeP4P", top.map((n, i) => card(n, i + 1, "P4P")).join(""), top);
    const hero = P4P.m[0];
    $("#heroBg").dataset.ph = hero;
    $("#heroWho").dataset.open = hero;
    $("#heroWho").innerHTML = `<span>№1 P4P, мужчины</span><strong>${esc(hero)}</strong>`;
    $("#heroWho").classList.add("on");
    hydrate();
    loadF([hero]);
    const line = DIV.map(d => `<span>${esc(d.c)}, ${d.n.toLowerCase()}</span>`).join("");
    $("#ticker").innerHTML = line + line;
    $("#homeDivs").innerHTML = DIV.map(d => `<button class="tile" data-div="${d.id}"><h3>${d.n}</h3><p>Чемпион: ${esc(d.c)}</p></button>`).join("");
    $("#dateNote").textContent = "Рейтинги UFC по состоянию на " + RANK_DATE + (RANK_LIVE ? " (обновлено автоматически)." : ".");
  },
  rankings() { showDiv(curDiv); },
  p4p() { showP4P(curG); },
  champions() {
    fill("#champGrid", DIV.map(d => card(d.c, 0, d.n, true)).join(""), DIV.map(d => d.c));
  },
  compare() {
    if (!$("#allNames").children.length)
      $("#allNames").innerHTML = ALL.map(n => `<option value="${esc(n)}">`).join("");
  },
  quiz() { startQuiz(); },
  favs() {
    const fav = getFav();
    if (!fav.length) { $("#favGrid").innerHTML = '<p class="empty">Пока никого нет. Откройте профиль бойца и нажмите «В избранное».</p>'; return; }
    fill("#favGrid", fav.map(n => card(n, 0, (M[n] && M[n][0].label) || "UFC")).join(""), fav);
  }
};

/* ============ НАВИГАЦИЯ ============ */
function go(p) {
  if (!document.getElementById(p)) p = "home";
  $$(".pg").forEach(s => s.classList.toggle("on", s.id === p));
  $$("#nav button").forEach(b => b.classList.toggle("on", b.dataset.go === p));
  if (R[p]) R[p]();
  if (location.hash !== "#" + p) history.replaceState(null, "", "#" + p);
  window.scrollTo({ top: 0 });
}

/* ============ РЕЙТИНГИ ============ */
let curDiv = "lw", curG = "m";

function showDiv(id) {
  curDiv = id;
  const d = DIV.find(x => x.id === id);
  $("#divPills").innerHTML = DIV.map(x => `<button data-div="${x.id}" class="${x.id === id ? "on" : ""}">${x.n}</button>`).join("");
  $("#divTitle").textContent = d.n;
  $("#fSearch").value = "";
  const rows = ranked(d.l);
  const html = card(d.c, 0, "Чемпион · " + d.n, true) + rows.map(x => card(x.name, x.r, d.n)).join("");
  fill("#divGrid", html, [d.c, ...rows.map(x => x.name)]);
  $("#divNote").innerHTML = `Позиции по официальному рейтингу UFC на ${RANK_DATE}${RANK_LIVE ? " (обновлено автоматически)" : ""}. Проверить актуальные данные: <a href="${SRC}" target="_blank" rel="noopener" style="color:var(--gold)">ufc.com/rankings</a>.`;
}

function showP4P(g) {
  curG = g;
  $$("#p4pPills button").forEach(b => b.classList.toggle("on", b.dataset.g === g));
  const names = P4P[g];
  fill("#p4pGrid", names.map((n, i) => card(n, i + 1, "P4P")).join(""), names);
}

/* ============ ПРОФИЛЬ БОЙЦА ============ */
let openName = null;
let modalView = "profile";
const getFav = () => { try { return JSON.parse(localStorage.getItem("ufcFav") || "[]"); } catch (e) { return []; } };
const setFav = a => { try { localStorage.setItem("ufcFav", JSON.stringify(a)); } catch (e) { } };

async function trRu(text) {
  if (!text) return "";
  try {
    const r = await fetch("https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=ru&dt=t&q=" + encodeURIComponent(text));
    const j = await r.json();
    const out = j[0].map(x => x[0]).join("");
    if (out) return out;
  } catch (e) { }
  try {
    const r = await fetch("https://api.mymemory.translated.net/get?langpair=en|ru&q=" + encodeURIComponent(text.slice(0, 480)));
    const j = await r.json();
    return (j.responseData && j.responseData.translatedText) || "";
  } catch (e) { return ""; }
}

// Переводит биографию и описание бойца на русский (один раз, результат сохраняется)
async function ruInfo(n) {
  const f = F[n];
  if (!f) return;
  if (f.bio && !f.bioRu) f.bioRu = await trRu(f.bio);
  if (f.desc && !f.descRu) f.descRu = await trRu(f.desc);
  saveF();
}

function profile(n) {
  const f = F[n] || {};
  const chips = (M[n] || []).map(x => `<span class="${x.r === "C" ? "g" : ""}">${esc(x.label)}: ${x.r === "C" ? "чемпион" : "#" + x.r}</span>`).join("");
  const total = (f.ko || 0) + (f.sub || 0) + (f.dec || 0);
  const meth = f.ok && total ? [["Нокаутом", f.ko || 0], ["Сабмишеном", f.sub || 0], ["Решением", f.dec || 0]]
    .map(([l, v]) => `<div><span>${l}</span><i style="width:${Math.round(v / total * 100)}%"></i><b>${v}</b></div>`).join("") : "";
  const isFav = getFav().includes(n);
  const fact = (l, v) => v ? `<div><span>${l}</span>${v}</div>` : "";
  return `<div class="mgrid">
    <div class="ph" data-ph="${esc(n)}"><b>${esc(ini(n))}</b></div>
    <div class="mi">
      <h2>${esc(n)}</h2>
      ${f.nick ? `<p class="nick">«${esc(f.nick)}»</p>` : ""}
      <div class="chips">${chips}</div>
      <div class="mrec">${f.ok ? recStr(f) : "…"}<small>${f.ok ? "рекорд: победы – поражения – ничьи" : "рекорд загружается или не найден"}</small></div>
      <div class="meth">${meth}</div>
      <div class="facts">
        ${fact("Страна и род занятий", esc(f.descRu || ""))}
        ${fact("Рост", f.h ? f.h + " см" : "")}
        ${fact("Размах рук", f.reach ? f.reach + " см" : "")}
      </div>
      ${f.bioRu ? `<p class="bio">${esc(f.bioRu)}</p>` : f.bio ? '<p class="bio">Описание на русском загружается…</p>' : ""}
      <div class="macts">
        <button class="btn red" id="careerBtn">Карьера</button>
        <button class="btn ${isFav ? "on" : ""}" id="favBtn">${isFav ? "В избранном" : "В избранное"}</button>
        <a class="btn" target="_blank" rel="noopener" href="https://www.ufc.com/athlete/${slug(n)}">Профиль на UFC.com</a>
        ${f.title ? `<a class="btn" target="_blank" rel="noopener" href="https://en.wikipedia.org/wiki/${encodeURIComponent(f.title.replace(/ /g, "_"))}">Википедия</a>` : ""}
      </div>
    </div></div>`;
}

function openF(n) {
  openName = n;
  modalView = "profile";
  $("#mBody").innerHTML = profile(n);
  $("#modal").classList.add("on");
  $("#modal").setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  hydrate();
  const redraw = () => { if (openName === n && modalView === "profile") { $("#mBody").innerHTML = profile(n); hydrate(); } };
  loadF([n]).then(() => { redraw(); return ruInfo(n); }).then(redraw);
}

function closeF() {
  openName = null;
  $("#modal").classList.remove("on");
  $("#modal").setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

/* ============ КАРЬЕРА: ВСЕ БОИ В UFC ============ */
const MONTH_RU = { January: "янв.", February: "февр.", March: "марта", April: "апр.", May: "мая", June: "июня", July: "июля", August: "авг.", September: "сент.", October: "окт.", November: "нояб.", December: "дек." };
const RES_RU = { win: "Победа", loss: "Поражение", draw: "Ничья", nc: "Бой не состоялся" };
const DETAIL_RU = [["arm-triangle choke", "удушение «рука-треугольник»"], ["rear-naked choke", "удушение сзади"], ["guillotine choke", "гильотина"], ["triangle choke", "треугольник"], ["d'arce choke", "удушение д'арс"], ["anaconda choke", "анаконда"], ["north-south choke", "удушение север-юг"], ["neck crank", "перелом шеи"], ["armbar", "рычаг локтя"], ["kimura", "кимура"], ["heel hook", "болевой на пятку"], ["ankle lock", "болевой на лодыжку"], ["keylock", "кимура"], ["head kick", "удар ногой в голову"], ["body kick", "удар ногой в корпус"], ["leg kick", "лоу-кик"], ["knees", "удары коленями"], ["knee", "удар коленом"], ["elbows", "удары локтями"], ["elbow", "удар локтем"], ["punches", "удары руками"], ["punch", "удар рукой"], ["strikes", "удары"], ["slam", "слэм"], ["kick", "удар ногой"], ["doctor stoppage", "остановка врачом"], ["corner stoppage", "отказ угла"], ["retirement", "отказ бойца"], ["ground and pound", "добивание в партере"]];

function methodRu(m) {
  const t = (m || "").trim();
  if (!t) return "";
  const low = t.toLowerCase();
  let main;
  if (/unanimous/.test(low)) main = "Единогласное решение судей";
  else if (/split/.test(low)) main = "Раздельное решение судей";
  else if (/majority/.test(low)) main = "Решение судей большинством";
  else if (/decision/.test(low)) main = "Решение судей";
  else if (/^dq|disqualif/.test(low)) main = "Дисквалификация";
  else if (/no contest|^nc/.test(low)) main = "Бой не состоялся";
  else if (/^draw/.test(low)) main = "Ничья";
  else if (/^tko/.test(low)) main = "Технический нокаут";
  else if (/^ko/.test(low)) main = "Нокаут";
  else if (/^sub/.test(low)) main = "Сабмишен";
  else return t;
  const d = t.match(/\(([^)]*)\)/);
  if (!d || /unanimous|split|majority/i.test(d[1])) return main;
  let det = d[1].toLowerCase();
  DETAIL_RU.forEach(([en, ru]) => { det = det.split(en).join(ru); });
  det = det.replace(/\band\b/g, "и");
  return main + " (" + det + ")";
}

// Раскладывает таблицу в сетку с учётом объединённых ячеек
function tableGrid(t) {
  const g = [];
  [...t.rows].forEach((tr, ri) => {
    g[ri] = g[ri] || [];
    let ci = 0;
    [...tr.cells].forEach(c => {
      while (g[ri][ci]) ci++;
      const rs = c.rowSpan || 1, cs = c.colSpan || 1;
      for (let a = 0; a < rs; a++) {
        g[ri + a] = g[ri + a] || [];
        for (let b = 0; b < cs; b++) g[ri + a][ci + b] = c;
      }
      ci += cs;
    });
  });
  return g;
}

const cellTxt = c => {
  if (!c) return "";
  const x = c.cloneNode(true);
  x.querySelectorAll("sup,style").forEach(e => e.remove());
  return x.textContent.replace(/\s+/g, " ").trim();
};

// Берёт таблицу «Mixed martial arts record» из статьи Википедии и оставляет бои UFC
async function loadFights(n) {
  const f = F[n];
  if (!f || !f.title) return null;
  if (f.fights && Date.now() - (f.fightsT || 0) < TTL) return f.fights;
  const d = await wapi({ action: "parse", page: f.title, prop: "text", redirects: 1, disableeditsection: 1, disablelimitreport: 1 });
  const doc = new DOMParser().parseFromString(d.parse.text, "text/html");
  const tbl = [...doc.querySelectorAll("table")].find(t => {
    const h = cellTxt(t.rows[0]).toLowerCase();
    return h.includes("opponent") && h.includes("method");
  });
  if (!tbl) return null;
  const g = tableGrid(tbl), head = g[0].map(c => cellTxt(c).toLowerCase());
  const ix = k => head.findIndex(h => h.startsWith(k));
  const I = { res: ix("res"), rec: ix("record"), opp: ix("opponent"), met: ix("method"), ev: ix("event"), date: ix("date"), rnd: ix("round"), time: ix("time") };
  const out = [];
  for (let r = 1; r < g.length; r++) {
    const row = g[r];
    if (!row) continue;
    const res = cellTxt(row[I.res]).toLowerCase();
    const key = /^win/.test(res) ? "win" : /^loss/.test(res) ? "loss" : /^draw/.test(res) ? "draw" : /^nc|no contest/.test(res) ? "nc" : "";
    const ev = cellTxt(row[I.ev]);
    if (!key || !/UFC|Ultimate Fighter/i.test(ev)) continue;
    const dm = cellTxt(row[I.date]).match(/([A-Z][a-z]+)\s+(\d{1,2}),\s*(\d{4})/);
    out.push({
      k: key, ev,
      date: dm ? dm[2] + " " + (MONTH_RU[dm[1]] || dm[1]) + " " + dm[3] : "",
      opp: cellTxt(row[I.opp]), met: cellTxt(row[I.met]),
      rnd: cellTxt(row[I.rnd]), time: cellTxt(row[I.time]), rec: cellTxt(row[I.rec])
    });
  }
  f.fights = out;
  f.fightsT = Date.now();
  saveF();
  return out;
}

function careerHTML(n, fights) {
  const link = `<a class="btn" target="_blank" rel="noopener" href="https://www.ufc.com/athlete/${slug(n)}">Бои на UFC.com</a>`;
  const head = `<div class="career"><button class="btn" id="backBtn">&larr; К профилю</button><h2>Карьера: ${esc(n)}</h2>`;
  if (!fights || !fights.length) return head + `<p class="note">Список боёв UFC не найден в Википедии для этого бойца.</p><div class="macts">${link}</div></div>`;
  const cnt = k => fights.filter(x => x.k === k).length;
  const sum = `<p class="note">Боёв в UFC: ${fights.length}. Побед: ${cnt("win")}, поражений: ${cnt("loss")}${cnt("draw") ? ", ничьих: " + cnt("draw") : ""}${cnt("nc") ? ", не состоялось: " + cnt("nc") : ""}.</p>`;
  const av = name => {
    const f = F[name];
    return f && (f.img || f.imgU) ? `<div class="ph" data-ph="${esc(name)}"><b>${esc(ini(name))}</b></div>` : `<div class="ph"><b>${esc(ini(name))}</b></div>`;
  };
  const rows = fights.map(x => {
    const detail = [RES_RU[x.k], methodRu(x.met), x.rnd ? "Р" + x.rnd + (x.time ? " " + x.time : "") : ""].filter(Boolean).join(" · ");
    return `<article class="fight ${x.k}">
      <div class="fd">${esc(x.date)}${x.date && x.ev ? " · " : ""}${esc(x.ev)}</div>
      <div class="fm">
        <div class="fs">${av(n)}<div><strong>${esc(n)}</strong><small>${esc(x.rec ? "рекорд после боя: " + x.rec : "")}</small></div></div>
        <div class="fs right"><div><strong>${esc(x.opp)}</strong></div>${av(x.opp)}</div>
      </div>
      <div class="fr">${esc(detail)}</div></article>`;
  }).join("");
  return head + sum + `<div class="macts">${link}</div><div class="flist">${rows}</div></div>`;
}

async function openCareer(n) {
  modalView = "career";
  const body = $("#mBody");
  body.innerHTML = `<div class="career"><button class="btn" id="backBtn">&larr; К профилю</button><h2>Карьера: ${esc(n)}</h2><p class="note">Загружаем бои…</p></div>`;
  $(".mbox").scrollTop = 0;
  for (let i = 0; i < 20 && !(F[n] && F[n].title); i++) await new Promise(r => setTimeout(r, 500));
  let fights = null;
  try { fights = await loadFights(n); } catch (e) { }
  if (openName !== n || modalView !== "career") return;
  body.innerHTML = careerHTML(n, fights);
  hydrate();
}

/* ============ СРАВНЕНИЕ ============ */
function sideHTML(n, o) {
  const f = F[n] || {};
  const best = (k, hi = true) => {
    const a = f[k], b = o[k];
    if (a == null || b == null || a === b) return "";
    return (hi ? a > b : a < b) ? "win" : "";
  };
  const row = (l, k, suf = "", hi = true) => `<div class="crow"><span>${l}</span><strong class="${best(k, hi)}">${f[k] != null ? f[k] + suf : "—"}</strong></div>`;
  return `<div class="cside"><div class="ph" data-ph="${esc(n)}"><b>${esc(ini(n))}</b></div>
    <h3>${esc(n)}</h3>
    <div class="crow"><span>Рекорд</span><strong>${f.ok ? recStr(f) : "—"}</strong></div>
    ${row("Победы", "win")}${row("Поражения", "loss", "", false)}
    ${row("Победы нокаутом", "ko")}${row("Победы сабмишеном", "sub")}${row("Победы решением", "dec")}
    ${row("Рост", "h", " см")}${row("Размах рук", "reach", " см")}</div>`;
}

async function compare() {
  const a = $("#cA").value.trim(), b = $("#cB").value.trim();
  const out = $("#cmpOut");
  if (!M[a] || !M[b]) { out.innerHTML = '<p class="empty">Выберите обоих бойцов из выпадающего списка: в нём все бойцы из рейтингов.</p>'; return; }
  if (a === b) { out.innerHTML = '<p class="empty">Выберите двух разных бойцов.</p>'; return; }
  out.innerHTML = '<p class="empty">Загружаем данные…</p>';
  await loadF([a, b]);
  out.innerHTML = sideHTML(a, F[b] || {}) + sideHTML(b, F[a] || {});
  hydrate();
}

/* ============ ВИКТОРИНА ============ */
const QZ = [
  ["Сколько раундов в титульном бою UFC?", ["3", "4", "5", "6"], 2],
  ["Сколько минут длится один раунд?", ["3", "5", "7", "10"], 1],
  ["Как называется клетка, в которой проходят бои UFC?", ["Ринг", "Октагон", "Арена", "Татами"], 1],
  ["Какой верхний лимит веса в тяжёлом дивизионе (в фунтах)?", ["205", "225", "265", "300"], 2],
  ["В каком году прошёл первый турнир UFC?", ["1988", "1993", "1999", "2005"], 1],
  ["Что означает P4P?", ["Point for point", "Pound for pound", "Power for power", "Fight for fight"], 1],
  ["По какой системе судьи оценивают раунд?", ["5 очков", "«10 очков обязательно»", "100 баллов", "По времени контроля"], 1],
  ["Какой лимит веса в наилегчайшем дивизионе (в фунтах)?", ["115", "125", "135", "145"], 1]
];
let qi = 0, qs = 0;

function startQuiz() { qi = 0; qs = 0; renderQ(); }

function renderQ() {
  const box = $("#quizBox");
  if (qi >= QZ.length) {
    box.innerHTML = `<p class="cnt">Результат</p><p class="big">${qs} / ${QZ.length}</p>
      <p class="note">${qs >= 7 ? "Отличный результат, вы настоящий знаток." : qs >= 4 ? "Неплохо, но есть что повторить в разделах «Правила» и «История»." : "Загляните в разделы «Правила» и «История» и попробуйте ещё раз."}</p>
      <div class="btns"><button class="btn red" id="qAgain">Пройти заново</button></div>`;
    return;
  }
  const [q, opts] = QZ[qi];
  box.innerHTML = `<p class="cnt">Вопрос ${qi + 1} из ${QZ.length}</p><h3>${esc(q)}</h3>` +
    opts.map((o, i) => `<button class="opt" data-i="${i}">${esc(o)}</button>`).join("");
}

function answer(i) {
  const right = QZ[qi][2];
  $$("#quizBox .opt").forEach((b, k) => {
    b.disabled = true;
    if (k === right) b.classList.add("ok");
    else if (k === i) b.classList.add("bad");
  });
  if (i === right) qs++;
  setTimeout(() => { qi++; renderQ(); }, 900);
}

/* ============ ГЛОБАЛЬНЫЙ ПОИСК ============ */
function globalSearch(v) {
  const box = $("#gsr");
  v = v.trim().toLowerCase();
  if (v.length < 2) { box.classList.remove("on"); return; }
  const found = ALL.filter(n => n.toLowerCase().includes(v)).slice(0, 8);
  box.innerHTML = found.length
    ? found.map(n => `<button data-open="${esc(n)}">${esc(n)}<small>${esc(M[n][0].label)}</small></button>`).join("")
    : '<button disabled>Никого не найдено</button>';
  box.classList.add("on");
}

/* ============ СОБЫТИЯ ============ */
document.addEventListener("click", e => {
  const t = e.target;
  const go_ = t.closest("[data-go]");
  if (go_) { go(go_.dataset.go); return; }
  const dv = t.closest("[data-div]");
  if (dv) { curDiv = dv.dataset.div; if ($("#rankings").classList.contains("on")) showDiv(curDiv); else go("rankings"); return; }
  const g = t.closest("#p4pPills button");
  if (g) { showP4P(g.dataset.g); return; }
  const op = t.closest("[data-open]");
  if (op) { $("#gsr").classList.remove("on"); $("#gs").value = ""; openF(op.dataset.open); return; }
  const c = t.closest(".card[data-n]");
  if (c) { openF(c.dataset.n); return; }
  const opt = t.closest("#quizBox .opt");
  if (opt) { answer(+opt.dataset.i); return; }
  if (t.id === "qAgain") { startQuiz(); return; }
  if (t.id === "favBtn") {
    let a = getFav();
    a = a.includes(openName) ? a.filter(x => x !== openName) : [...a, openName];
    setFav(a);
    $("#mBody").innerHTML = profile(openName);
    hydrate();
    return;
  }
  if (t.id === "careerBtn") { openCareer(openName); return; }
  if (t.id === "backBtn") { modalView = "profile"; $("#mBody").innerHTML = profile(openName); hydrate(); $(".mbox").scrollTop = 0; return; }
  if (t.id === "cGo") { compare(); return; }
  if (t.id === "mx" || t.id === "modal") { closeF(); return; }
  if (!t.closest(".gsearch")) $("#gsr").classList.remove("on");
});

document.addEventListener("keydown", e => {
  if (e.key === "Escape") closeF();
  if (e.key === "Enter" && e.target.classList && e.target.classList.contains("card")) openF(e.target.dataset.n);
});

$("#gs").addEventListener("input", e => globalSearch(e.target.value));
$("#fSearch").addEventListener("input", e => {
  const v = e.target.value.toLowerCase();
  $$("#divGrid .card").forEach(c => { c.style.display = c.dataset.n.toLowerCase().includes(v) ? "" : "none"; });
});
window.addEventListener("hashchange", () => go(location.hash.slice(1) || "home"));

/* ============ АВТООБНОВЛЕНИЕ РЕЙТИНГОВ С UFC.COM ============ */
const RK = "ufcRank1";
const LINK = 'a[href*="/athlete/"]';

function classify(t) {
  t = (t || "").toLowerCase().replace(/\s+/g, " ");
  if (/pound/.test(t)) return /women/.test(t) ? "p4pw" : "p4pm";
  if (/women/.test(t)) {
    if (/straw/.test(t)) return "sw";
    if (/fly/.test(t)) return "wflw";
    if (/bantam/.test(t)) return "wbw";
    return null;
  }
  if (/light heavy/.test(t)) return "lhw";
  if (/heavyweight/.test(t)) return "hw";
  if (/middleweight/.test(t)) return "mw";
  if (/welterweight/.test(t)) return "ww";
  if (/lightweight/.test(t)) return "lw";
  if (/featherweight/.test(t)) return "fw";
  if (/bantamweight/.test(t)) return "bw";
  if (/flyweight/.test(t)) return "flw";
  return null;
}

const clean = x => x.textContent.replace(/\s+/g, " ").trim();

// Разбирает страницу ufc.com/rankings. Если структура не та, что ожидается, возвращает null.
function parseRank(html) {
  const doc = new DOMParser().parseFromString(html, "text/html");
  const out = {}, slugs = {};
  doc.querySelectorAll("table").forEach(t => {
    const box = t.closest(".view-grouping") || t.parentElement, cap = t.querySelector("caption");
    const h4 = box.querySelector("h4");
    const id = [cap && cap.textContent, h4 && h4.textContent, box.textContent.slice(0, 100)].map(classify).find(Boolean);
    if (!id || out[id]) return;
    const names = [], ranks = [];
    t.querySelectorAll("tr").forEach(tr => {
      const a = tr.querySelector(LINK);
      const r = parseInt(tr.cells && tr.cells[0] ? tr.cells[0].textContent : "", 10);
      if (!a || isNaN(r)) return;
      const name = clean(a);
      if (!name || names.includes(name)) return;
      const m = a.getAttribute("href").match(/athlete\/([^/?#]+)/);
      if (m) slugs[name] = m[1];
      names.push(name); ranks.push(r);
    });
    let champ = "";
    const ca = [...(cap ? cap.querySelectorAll(LINK) : []), ...box.querySelectorAll(LINK)].find(x => !t.contains(x) && clean(x));
    if (ca) {
      champ = clean(ca);
      const m = ca.getAttribute("href").match(/athlete\/([^/?#]+)/);
      if (m) slugs[champ] = m[1];
    }
    out[id] = { names, ranks, champ };
  });
  const res = { DIV: [], P4P: {}, slugs };
  for (const d of DIV) {
    const x = out[d.id];
    if (!x || !x.champ || x.names.length < 10) return null;
    res.DIV.push({ id: d.id, c: x.champ, l: x.names.map((n, i) => (i && x.ranks[i] === x.ranks[i - 1] ? "=" : "") + n) });
  }
  if (!out.p4pm || !out.p4pw || out.p4pm.names.length < 10 || out.p4pw.names.length < 10) return null;
  res.P4P = { m: out.p4pm.names, w: out.p4pw.names };
  const dm = html.match(/Last updated:?\s*(?:\w+,\s*)?([A-Za-z]+)\.?\s+(\d{1,2})/i);
  const MON = { jan: "января", feb: "февраля", mar: "марта", apr: "апреля", may: "мая", jun: "июня", jul: "июля", aug: "августа", sep: "сентября", oct: "октября", nov: "ноября", dec: "декабря" };
  if (dm && MON[dm[1].slice(0, 3).toLowerCase()]) res.date = dm[2] + " " + MON[dm[1].slice(0, 3).toLowerCase()] + " " + new Date().getFullYear();
  return res;
}

function applyRank(d) {
  d.DIV.forEach(x => {
    const t = DIV.find(y => y.id === x.id);
    if (t) { t.c = x.c; t.l = x.l; }
  });
  P4P.m = d.P4P.m;
  P4P.w = d.P4P.w;
  Object.assign(SLUGS, d.slugs || {});
  if (d.date) RANK_DATE = d.date;
  RANK_LIVE = true;
  buildM();
  $("#allNames").innerHTML = "";
}

async function refreshRank() {
  for (const px of PROXY) {
    try {
      const c = new AbortController(), tm = setTimeout(() => c.abort(), 20000);
      const r = await fetch(px + encodeURIComponent("https://www.ufc.com/rankings"), { signal: c.signal });
      clearTimeout(tm);
      if (!r.ok) continue;
      const d = parseRank(await r.text());
      if (!d) continue;
      d.t = Date.now();
      try { localStorage.setItem(RK, JSON.stringify(d)); } catch (e) { }
      applyRank(d);
      const cur = $(".pg.on");
      if (cur && R[cur.id]) R[cur.id]();
      return true;
    } catch (e) { }
  }
  return false;
}

let rankAge = Infinity;
try {
  const c = JSON.parse(localStorage.getItem(RK) || "null");
  if (c && c.DIV) { applyRank(c); rankAge = Date.now() - c.t; }
} catch (e) { }

/* ============ ЗАПУСК ============ */
go(location.hash.slice(1) || "home");
if (rankAge > 6 * 3600e3) refreshRank(); // обновляем рейтинги не чаще раза в 6 часов
