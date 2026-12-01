/* Black Friday, Charted: data and custom SVG charts.
   All money is US dollars. Sources are listed in the page footer. */

const DATA = {
  timeline: [
    { year: "1869", kind: "name", title: "The first \"Black Friday\" is a market crash", text: "On September 24, Jay Gould and James Fisk's attempt to corner the gold market fails and gold prices crash." },
    { year: "1924", kind: "retail", title: "Macy's parade starts the season", text: "Macy's first Thanksgiving parade ends with Santa Claus, a signal that Christmas shopping can begin." },
    { year: "1939", kind: "retail", title: "\"Franksgiving\"", text: "Roosevelt moves Thanksgiving a week earlier to give stores a longer holiday season. In 1941 Congress sets it as the fourth Thursday of November." },
    { year: "1961", kind: "name", title: "\"Big Friday\" flops in Philadelphia", text: "Downtown merchants dislike police calling the jammed post-Thanksgiving shopping day \"Black Friday\" and try to rename it \"Big Friday.\" Nobody uses it." },
    { year: "1980s", kind: "name", title: "The \"in the black\" story", text: "The name spreads nationwide along with a friendlier explanation: it's the day stores start making a profit." },
    { year: "2005", kind: "online", title: "Cyber Monday gets its name", text: "The National Retail Federation coins \"Cyber Monday\" for the jump in online orders when people returned to fast office internet." },
    { year: "2008", kind: "retail", title: "A deadly doorbuster", text: "A Walmart worker on Long Island is killed when a crowd rushes in at opening time. Store safety for doorbuster sales becomes a national issue." },
    { year: "2011", kind: "retail", title: "Black Friday starts on Thursday", text: "Big chains open at midnight, and soon on Thanksgiving evening itself. Critics call it \"Gray Thursday\"." },
    { year: "2015", kind: "retail", title: "#OptOutside", text: "REI closes on Black Friday and pays staff to go outdoors. The same year, Amazon launches Prime Day in July." },
    { year: "2020", kind: "online", title: "The pandemic moves shopping online", text: "Walmart, Target, and other big chains close on Thanksgiving, and most never reopen that day. Online Black Friday sales jump 21.6% to $9.0B." },
    { year: "2021", kind: "online", title: "The first online dip", text: "Online Black Friday sales fall for the first time ($8.9B) as deals spread across all of November." },
    { year: "2025–26", kind: "online", title: "Online highs, longer season", text: "Thanksgiving weekend draws a record 202.9M US shoppers in 2025, and Black Friday online spending reaches $13.1B in 2026 as Cyber Monday stays ahead." },
  ],

  // NRF Nov–Dec holiday retail sales, $B. 2015–2024 as first reported; 2025 is NRF's final Census-based total (+3.1% over revised 2024); 2026 is NRF's Oct 2026 forecast (+4.2%).
  season: {
    years: ["2015", "2016", "2017", "2018", "2019", "2020", "2021", "2022", "2023", "2024", "2025", "2026"],
    values: [626.1, 658.3, 691.9, 707.5, 730.2, 789.4, 886.7, 936.3, 964.4, 994.1, 972, 1013],
    forecastFrom: 11,
  },

  // NRF / Prosper: people who shopped Thanksgiving Day through Cyber Monday, millions
  shoppers: {
    years: ["2017", "2018", "2019", "2020", "2021", "2022", "2023", "2024", "2025"],
    values: [174.0, 165.8, 189.6, 186.4, 179.8, 196.7, 200.4, 197.0, 202.9],
  },

  // Adobe Analytics US online spending, $B. 2026 Black Friday is actual ($13.1B); 2026 Cyber Monday is Adobe forecast ($15.1B).
  bfcm: {
    years: ["2017", "2018", "2019", "2020", "2021", "2022", "2023", "2024", "2025", "2026"],
    bf: [5.03, 6.22, 7.4, 9.0, 8.9, 9.12, 9.8, 10.8, 11.8, 13.1],
    cm: [6.59, 7.9, 9.4, 10.8, 10.7, 11.3, 12.4, 13.3, 14.25, 15.1],
    cmForecastFrom: 9,
  },

  h2h: [
    { label: "Online spending (Adobe)", unit: "$B", bf: 11.8, cm: 14.25, fmt: (v) => `$${v}B` },
    { label: "People shopping online (NRF / Prosper)", unit: "M", bf: 85.7, cm: 75.9, fmt: (v) => `${v}M` },
    { label: "Online spending growth vs. 2024 (Adobe)", unit: "%", bf: 9.1, cm: 7.1, fmt: (v) => `+${v}%` },
  ],

  cyberWeek: [
    { day: "Thanksgiving", value: 6.4, color: "var(--s-neutral)" },
    { day: "Black Friday", value: 11.8, color: "var(--s1)" },
    { day: "Sat + Sun", value: 11.75, color: "var(--s-neutral)", approx: true },
    { day: "Cyber Monday", value: 14.25, color: "var(--s2)" },
  ],

  global: [
    { name: "Singles' Day (Double 11)", place: "China", group: "cn", total: 238, days: 36, channel: "online, all platforms", scope: "Oct 7 – Nov 11 · all online platforms · research firm Syntun (CN¥1.695T)" },
    { name: "Black Friday, worldwide", place: "Global", group: "other", total: 79, days: 1, channel: "online, all countries", scope: "1 day · online, all countries · Salesforce" },
    { name: "Cyber Week", place: "United States", group: "us", total: 44.2, days: 5, channel: "online", scope: "Thanksgiving – Cyber Monday · online · Adobe" },
    { name: "Prime Day", place: "United States", group: "us", total: 24.1, days: 4, channel: "online, all US retailers", scope: "July 8–11 · online, all US retailers · Adobe" },
    { name: "Cyber Monday", place: "United States", group: "us", total: 14.25, days: 1, channel: "online", scope: "1 day · online · Adobe" },
    { name: "El Buen Fin", place: "Mexico", group: "other", total: 11.9, days: 5, channel: "stores + online", scope: "Nov 13–17 · stores + online · Mexico's Economy Ministry (MX$219.2B)" },
    { name: "Black Friday", place: "United States", group: "us", total: 11.8, days: 1, channel: "online", scope: "1 day · online · Adobe" },
    { name: "Black Friday", place: "United Kingdom", group: "other", total: 1.53, days: 1, channel: "online", scope: "1 day · online · Adobe (£1.16B)" },
  ],

  // Alibaba-reported Singles' Day GMV ($B); 2020+ is an 11-day event; not disclosed after 2021.
  alibaba: {
    years: ["2009", "2010", "2011", "2012", "2013", "2014", "2015", "2016", "2017", "2018", "2019", "2020", "2021", "2022", "2023", "2024", "2025"],
    ali: [0.008, 0.15, 0.8, 3.0, 5.8, 9.3, 14.3, 17.8, 25.3, 30.8, 38.4, 74.1, 84.5, null, null, null, null],
    us: [null, null, null, null, null, null, null, null, 11.62, 14.12, 16.8, 19.8, 19.6, 20.42, 22.2, 24.1, 26.05],
  },

  births: [
    { year: "2005", items: [{ t: "Cyber Monday", s: "United States", k: "bf" }] },
    { year: "2009", items: [{ t: "Singles' Day", s: "China", k: "local" }] },
    { year: "2010", items: [{ t: "Black Friday", s: "UK (Amazon)", k: "bf" }, { t: "Black Friday", s: "Brazil", k: "bf" }] },
    { year: "2011", items: [{ t: "El Buen Fin", s: "Mexico", k: "local" }] },
    { year: "2012", items: [{ t: "Click Frenzy", s: "Australia", k: "local" }] },
    { year: "2014", items: [{ t: "White Friday", s: "Gulf states", k: "local" }, { t: "Big Billion Days", s: "India", k: "local" }] },
    { year: "2015", items: [{ t: "Prime Day", s: "Amazon, global", k: "local" }, { t: "Korea Black Friday", s: "South Korea (now Sale Festa)", k: "local" }] },
    { year: "2016", items: [{ t: "Black Friday", s: "Japan (Aeon)", k: "bf" }] },
  ],

  countries: [
    { code: "CN", country: "China", event: "Singles' Day · 11.11", when: "Oct – Nov 11", text: "Chinese college students started 11.11 in 1993 as an anti-Valentine's Day; Alibaba turned it into a shopping festival in 2009. It is now the largest sales event in the world." },
    { code: "MX", country: "Mexico", event: "El Buen Fin", when: "Mid-Nov", text: "The government and business groups started it in 2011 and timed it to the Revolution Day long weekend. Sales reached $11.9B (MX$219.2B) in 2025." },
    { code: "GB", country: "United Kingdom", event: "Black Friday · Boxing Day", when: "Late Nov · Dec 26", text: "Amazon brought Black Friday to the UK in 2010. Boxing Day was the big sales day before that, and it still drew over $660M (£500M) online in 2025." },
    { code: "CA", country: "Canada", event: "Black Friday · Boxing Day", when: "Late Nov · Dec 26", text: "Retailers adopted Black Friday around 2008–2012 so shoppers wouldn't drive to US stores when the Canadian and US dollars were worth about the same." },
    { code: "AE", country: "Gulf states", event: "White Friday", when: "Late Nov", text: "Friday is the holy day of the week, so Souq.com (now Amazon) called it \"White Friday\" in 2014. Other retailers call it \"Yellow\" or \"Blue\" Friday." },
    { code: "BR", country: "Brazil", event: "Black Friday", when: "Late Nov", text: "Arrived in 2010. Shoppers call it \"Black Fraude\" because some stores raise prices before \"discounting\" them." },
    { code: "IN", country: "India", event: "Diwali festival sales", when: "Sep–Nov", text: "Flipkart's Big Billion Days (2014) and Amazon's Great Indian Festival run in the weeks before Diwali, India's biggest gift-buying season." },
    { code: "KR", country: "South Korea", event: "Korea Sale Festa", when: "Nov", text: "A government-backed sale that started in 2015 as \"Korea Black Friday\" and was renamed in 2016." },
    { code: "JP", country: "Japan", event: "Black Friday · Fukubukuro", when: "Nov · Jan 1", text: "Black Friday spread after retail chain Aeon held one in 2016. The older tradition is New Year \"lucky bags\" (fukubukuro) filled with surprise items." },
    { code: "AU", country: "Australia", event: "Click Frenzy · Boxing Day", when: "Nov · Dec 26", text: "Click Frenzy (2012) was an online-only sale. Black Friday has since become the bigger event." },
    { code: "FR", country: "France & Europe", event: "Green Friday", when: "Late Nov", text: "Instead of running Black Friday sales, some shops close or donate proceeds to charity. The idea goes back to Buy Nothing Day, which started in Canada in 1992." },
  ],
};

/* ---------------- helpers ---------------- */
const NS = "http://www.w3.org/2000/svg";
const $ = (sel, root = document) => root.querySelector(sel);

function svgEl(tag, attrs = {}, parent) {
  const el = document.createElementNS(NS, tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (v === undefined || v === null) continue;
    el.setAttribute(k, v);
  }
  if (parent) parent.appendChild(el);
  return el;
}

function niceTicks(min, max, count = 4) {
  const span = max - min;
  const raw = span / count;
  const mag = 10 ** Math.floor(Math.log10(raw));
  const step = [1, 2, 2.5, 5, 10].map((m) => m * mag).find((s) => span / s <= count) || raw;
  const ticks = [];
  for (let v = Math.ceil(min / step) * step; v <= max + 1e-9; v += step) ticks.push(+v.toFixed(6));
  return ticks;
}

const money = (v) => {
  if (v == null) return "—";
  if (v >= 1000) return `$${+(v / 1000).toFixed(2)}T`;
  if (v >= 100) return `$${Math.round(v)}B`;
  if (v >= 1) return `$${+v.toFixed(2)}B`;
  return `$${Math.round(v * 1000)}M`;
};

/* ---------------- tooltip & keyboard announcements ---------------- */
const tip = $("#tip");
const srStatus = $("#sr-status");
function announce(text) {
  if (!srStatus) return;
  srStatus.textContent = "";
  requestAnimationFrame(() => {
    srStatus.textContent = text;
  });
}
function showTip(html, x, y) {
  tip.innerHTML = html;
  tip.hidden = false;
  const pad = 14;
  const r = tip.getBoundingClientRect();
  let left = x + pad;
  let top = y - r.height - pad;
  if (left + r.width > window.innerWidth - 8) left = x - r.width - pad;
  if (left < 8) left = 8;
  if (top < 8) top = y + pad;
  tip.style.left = `${left}px`;
  tip.style.top = `${top}px`;
}
function hideTip() {
  tip.hidden = true;
}
const tipRow = (color, name, value) =>
  `<div class="tip-row"><span><i class="sw" style="background:${color}"></i>${name}</span><b>${value}</b></div>`;

/* ---------------- generic category x/y chart (bars + lines, one axis) ---------------- */
function xyChart(el, cfg) {
  const draw = () => {
    el.innerHTML = "";
    const W = el.clientWidth;
    const H = el.clientHeight;
    if (!W || !H) return;
    const n = cfg.categories.length;
    const m = { top: 18, right: cfg.rightPad ?? 16, bottom: 28, left: 46 };
    const iw = W - m.left - m.right;
    const ih = H - m.top - m.bottom;
    const { min = 0, max } = cfg.y;
    const y = (v) => m.top + (1 - (v - min) / (max - min)) * ih;
    const step = iw / n;
    const cx = (i) => m.left + step * (i + 0.5);

    const svg = svgEl("svg", { viewBox: `0 0 ${W} ${H}`, role: "img", "aria-label": cfg.aria, tabindex: 0 }, el);

    // grid + y axis
    const axis = svgEl("g", { class: "axis" }, svg);
    for (const t of niceTicks(min, max, cfg.y.ticks ?? 4)) {
      svgEl("line", { class: t === min ? "baseline" : "gridline", x1: m.left, x2: W - m.right, y1: y(t), y2: y(t) }, axis);
      const lab = svgEl("text", { x: m.left - 8, y: y(t) + 4, "text-anchor": "end" }, axis);
      lab.textContent = cfg.y.fmt(t);
    }
    // x labels (thin out when crowded)
    const every = Math.max(1, Math.ceil(38 / step));
    cfg.categories.forEach((c, i) => {
      if ((n - 1 - i) % every !== 0) return;
      const lab = svgEl("text", { x: cx(i), y: H - 8, "text-anchor": "middle" }, axis);
      lab.textContent = c;
    });

    // reference line
    if (cfg.ref) {
      const ry = y(cfg.ref.value);
      svgEl("line", { class: "ref-line", x1: m.left, x2: W - m.right, y1: ry, y2: ry }, svg);
      const t = svgEl("text", { class: "ref-label", x: m.left + 6, y: ry - 7 }, svg);
      t.textContent = cfg.ref.label;
    }

    // vertical series break divider
    if (cfg.seriesBreak) {
      const bx = m.left + step * cfg.seriesBreak.before;
      svgEl("line", { class: "crosshair", x1: bx, x2: bx, y1: m.top, y2: m.top + ih }, svg);
      const t = svgEl("text", { class: "ref-label", x: bx - 5, y: m.top + 11, "text-anchor": "end" }, svg);
      t.textContent = cfg.seriesBreak.label;
    }

    // annotation bracket
    for (const a of cfg.annotations || []) {
      const x1 = cx(a.from) - step / 2 + 3;
      const x2 = cx(a.to) + step / 2 - 3;
      const ay = y(a.at);
      svgEl("path", { d: `M${x1},${ay + 5} V${ay} H${x2} V${ay + 5}`, fill: "none", class: "crosshair", style: "stroke-dasharray:none" }, svg);
      const t = svgEl("text", { class: "ref-label", x: (x1 + x2) / 2, y: ay - 6, "text-anchor": "middle" }, svg);
      t.textContent = a.text;
    }

    const crosshair = svgEl("line", { class: "crosshair", y1: m.top, y2: m.top + ih, visibility: "hidden" }, svg);
    const marks = svgEl("g", {}, svg);
    const barEls = [];

    // bars
    const barSeries = cfg.series.filter((s) => s.type === "bar");
    const bw = Math.max(3, Math.min(step * 0.64 - 2, 42));
    barSeries.forEach((s) => {
      s.values.forEach((v, i) => {
        if (v == null) return;
        const x = cx(i) - bw / 2;
        const top = y(v);
        const base = y(min);
        const r = Math.min(4, bw / 2, base - top);
        const d = `M${x},${base} V${top + r} Q${x},${top} ${x + r},${top} H${x + bw - r} Q${x + bw},${top} ${x + bw},${top + r} V${base} Z`;
        const fc = i >= (s.forecastFrom ?? Infinity);
        const color = s.highlight?.includes(i) ? s.highlightColor : s.color;
        const style = fc ? `fill:var(--card);stroke:${color};stroke-width:2;stroke-dasharray:4 3` : `fill:${color}`;
        barEls[i] = svgEl("path", { d, class: "bar", style }, marks);
      });
      for (const i of s.labelAt || []) {
        if (s.labelMinWidth && W < s.labelMinWidth) continue;
        const t = svgEl("text", { class: "dlabel", x: cx(i), y: y(s.values[i]) - 7, "text-anchor": "middle" }, marks);
        t.textContent = s.labelFmt ? s.labelFmt(s.values[i], i) : cfg.fmt(s.values[i]);
      }
    });

    // lines
    const lineSeries = cfg.series.filter((s) => s.type === "line");
    const endLabels = [];
    lineSeries.forEach((s) => {
      const pts = s.values.map((v, i) => (v == null ? null : [cx(i), y(v), i])).filter(Boolean);
      const ff = s.forecastFrom ?? Infinity;
      const solid = pts.filter((p) => p[2] < ff);
      const dashed = pts.filter((p) => p[2] >= ff - 1);
      const toD = (arr) => arr.map((p, k) => `${k ? "L" : "M"}${p[0]},${p[1]}`).join("");
      if (solid.length > 1) svgEl("path", { d: toD(solid), fill: "none", style: `stroke:${s.color}`, "stroke-width": 2, "stroke-linejoin": "round", "stroke-linecap": "round" }, marks);
      if (ff !== Infinity && dashed.length > 1) svgEl("path", { d: toD(dashed), fill: "none", style: `stroke:${s.color}`, "stroke-width": 2, "stroke-dasharray": "5 5" }, marks);
      pts.forEach(([px, py, i]) => {
        const fc = i >= ff;
        svgEl("circle", { cx: px, cy: py, r: 4.5, style: `fill:${fc ? "var(--card)" : s.color};stroke:${fc ? s.color : "var(--card)"}`, "stroke-width": 2 }, marks);
      });
      const last = pts[pts.length - 1];
      if (cfg.endLabels && last) endLabels.push({ x: last[0], y: last[1], text: s.endLabel ? s.endLabel(s.values[last[2]]) : cfg.fmt(s.values[last[2]]) });
    });
    // de-collide end labels
    endLabels.sort((a, b) => a.y - b.y);
    for (let k = 1; k < endLabels.length; k++) {
      if (endLabels[k].y - endLabels[k - 1].y < 15) endLabels[k].y = endLabels[k - 1].y + 15;
    }
    for (const l of endLabels) {
      const t = svgEl("text", { class: "dlabel", x: l.x + 10, y: l.y + 4 }, marks);
      t.textContent = l.text;
    }

    // hover layer
    let active = -1;
    const setActive = (i, clientX, clientY, fromKeyboard = false) => {
      active = i;
      if (i < 0) {
        crosshair.setAttribute("visibility", "hidden");
        el.classList.remove("is-hovering");
        barEls.forEach((b) => b && b.classList.remove("is-active"));
        hideTip();
        return;
      }
      el.classList.add("is-hovering");
      barEls.forEach((b, k) => b && b.classList.toggle("is-active", k === i));
      if (lineSeries.length) {
        crosshair.setAttribute("x1", cx(i));
        crosshair.setAttribute("x2", cx(i));
        crosshair.setAttribute("visibility", "visible");
      }
      const title = `${cfg.categories[i]}${cfg.tipTitle ? cfg.tipTitle(i) : ""}`;
      let html = `<strong>${title}</strong>`;
      const parts = [title];
      for (const s of cfg.series) {
        const v = s.values[i];
        const formatted = v == null ? (s.missing || "—") : cfg.fmt(v);
        html += tipRow(s.highlight?.includes(i) ? s.highlightColor : s.color, s.name, formatted);
        parts.push(`${s.name}: ${formatted}`);
      }
      if (cfg.tipNote) {
        const note = cfg.tipNote(i);
        if (note) {
          html += `<div class="tip-note">${note}</div>`;
          parts.push(note);
        }
      }
      if (clientX == null) {
        const r = svg.getBoundingClientRect();
        clientX = r.left + (cx(i) / W) * r.width;
        clientY = r.top + r.height * 0.35;
      }
      showTip(html, clientX, clientY);
      if (fromKeyboard) announce(parts.join(". "));
    };
    cfg.categories.forEach((_, i) => {
      const hit = svgEl("rect", { class: "hit", x: m.left + step * i, y: m.top, width: step, height: ih }, svg);
      hit.addEventListener("pointermove", (e) => setActive(i, e.clientX, e.clientY));
      hit.addEventListener("pointerleave", () => setActive(-1));
    });
    svg.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
        e.preventDefault();
        const next = active < 0 ? n - 1 : Math.min(n - 1, Math.max(0, active + (e.key === "ArrowRight" ? 1 : -1)));
        setActive(next, null, null, true);
      } else if (e.key === "Escape") setActive(-1);
    });
    svg.addEventListener("focus", () => {
      if (svg.matches(":focus-visible")) setActive(n - 1, null, null, true);
    });
    svg.addEventListener("blur", () => setActive(-1));
  };
  new ResizeObserver(draw).observe(el);
}

/* ---------------- tables ---------------- */
function table(key, caption, head, rows) {
  const host = document.querySelector(`[data-table="${key}"]`);
  if (!host) return;
  host.className = "table-wrap";
  host.innerHTML = `<table><caption class="sr-only">${caption}</caption><thead><tr>${head.map((h) => `<th scope="col">${h}</th>`).join("")}</tr></thead><tbody>${rows
    .map((r) => `<tr>${r.map((c, k) => (k ? `<td>${c}</td>` : `<th scope="row">${c}</th>`)).join("")}</tr>`)
    .join("")}</tbody></table>`;
}

/* ---------------- timeline ---------------- */
function renderTimeline() {
  const kinds = { name: "The name", retail: "In stores", online: "Online" };
  $("#timeline").innerHTML = DATA.timeline
    .map(
      (e) => `<li>
        <span class="tl-year">${e.year}</span>
        <span class="tl-kind" data-kind="${e.kind}">${kinds[e.kind]}</span>
        <span class="tl-title">${e.title}</span>
        <span class="tl-text">${e.text}</span>
      </li>`,
    )
    .join("");
}

/* ---------------- nested squares ---------------- */
function renderNest() {
  const items = [
    { name: "Holiday retail sales", sub: "Nov–Dec, stores + online (NRF)", value: 972, show: "$972B", fill: "var(--nest-1)", share: "About $15.9B a day for 61 days" },
    { name: "Online holiday sales", sub: "Nov–Dec (Adobe)", value: 257.8, show: "$257.8B", fill: "var(--nest-2)", share: "About 26.5% of holiday retail—just over 1 in 4 dollars" },
    { name: "Cyber Week", sub: "Thanksgiving – Cyber Monday, online (Adobe)", value: 44.2, show: "$44.2B", fill: "var(--nest-3)", share: "17.1% of online holiday sales in 5 of 61 days" },
    { name: "Black Friday", sub: "One day, online (Adobe)", value: 11.8, show: "$11.8B", fill: "var(--nest-4)", share: "4.6% of online holiday sales; 1.2% of all holiday sales" },
  ];
  const S = 400;
  const svg = svgEl("svg", { viewBox: `-2 -2 ${S + 4} ${S + 4}`, role: "img", "aria-label": "Nested squares: 2025 holiday retail $972B contains online $257.8B, which contains Cyber Week $44.2B, which contains Black Friday online $11.8B." });
  items.forEach((it) => {
    const side = S * Math.sqrt(it.value / items[0].value);
    it.side = side;
    const r = svgEl("rect", { x: 0, y: S - side, width: side, height: side, rx: 4, style: `fill:${it.fill};stroke:var(--card)`, "stroke-width": 2 }, svg);
    r.addEventListener("pointermove", (e) => {
      e.stopPropagation();
      showTip(`<strong>${it.name}</strong>${tipRow(it.fill, it.sub, it.show)}<div class="tip-note">${it.share}</div>`, e.clientX, e.clientY);
    });
    r.addEventListener("pointerleave", hideTip);
  });
  const label = (x, yy, text, cls, anchor = "start") => {
    const t = svgEl("text", { x, y: yy, "text-anchor": anchor, class: cls, style: "pointer-events:none" }, svg);
    t.textContent = text;
  };
  label(16, 34, "$972B holiday retail", "nest-l nest-l-1");
  label(14, S - items[1].side + 28, "$257.8B online", "nest-l nest-l-2");
  label(8, S - items[2].side + 19, "$44.2B", "nest-l nest-l-3 nest-l-sm");
  label(8, S - items[2].side + 33, "Cyber Week", "nest-l nest-l-3 nest-l-xs");
  // Black Friday: two-line callout tucked cleanly inside the $257.8B square
  const bf = items[3].side;
  const cw = items[2].side;
  svgEl("path", { d: `M${bf},${S - bf / 2} H${cw + 12}`, style: "stroke:var(--ink);pointer-events:none", "stroke-width": 2 }, svg);
  label(cw + 16, S - bf / 2 - 2, "$11.8B", "nest-l nest-l-sm");
  label(cw + 16, S - bf / 2 + 13, "Black Friday", "nest-l nest-l-xs");
  $("#nest").appendChild(svg);

  $("#nest-legend").innerHTML = items
    .map(
      (it) => `<li><i class="sw" style="background:${it.fill}"></i>
        <span class="nest-name">${it.name}<span class="hb-sub">${it.sub}</span></span>
        <span class="nest-val">${it.show}</span>
        <span class="nest-share">${it.share}</span></li>`,
    )
    .join("");
}

/* ---------------- head to head ---------------- */
function renderH2H() {
  const host = $("#h2h");
  let html = `<div class="h2h-head" aria-hidden="true"><span>Black Friday</span><span>Cyber Monday</span></div>`;
  for (const r of DATA.h2h) {
    const mx = Math.max(r.bf, r.cm);
    const side = (cls, v, name) =>
      `<div class="h2h-side ${cls}" title="${name}: ${r.fmt(v)}"><span class="h2h-bar" style="width:calc(${v / mx} * (100% - 74px))"></span><span class="h2h-val"><span class="sr-only">${name}: </span>${r.fmt(v)}</span></div>`;
    html += `<div><div class="h2h-row-label">${r.label}</div><div class="h2h-bars">${side("left", r.bf, "Black Friday")}${side("right", r.cm, "Cyber Monday")}</div></div>`;
  }
  host.innerHTML = html;
}

/* ---------------- cyber week stack ---------------- */
function renderStack() {
  const total = DATA.cyberWeek.reduce((a, d) => a + d.value, 0);
  const segs = DATA.cyberWeek
    .map(
      (d) =>
        `<div class="stack-seg" role="img" tabindex="0" style="flex:${d.value} 1 0;background:${d.color}" data-day="${d.day}" data-val="${d.value}" data-approx="${!!d.approx}" aria-label="${d.day}: ${d.approx ? "about " : ""}$${d.value}B"></div>`,
    )
    .join("");
  const labels = DATA.cyberWeek
    .map(
      (d) =>
        `<div><b>${d.approx ? "≈" : ""}$${d.value}B</b><span><i class="sw" style="background:${d.color}" aria-hidden="true"></i>${d.day}</span></div>`,
    )
    .join("");
  $("#stack").innerHTML = `<div class="stack-bar">${segs}</div><div class="stack-labels">${labels}</div>`;
  $("#stack").querySelectorAll(".stack-seg").forEach((seg) => {
    const html = () => {
      const v = +seg.dataset.val;
      return `<strong>${seg.dataset.day}</strong>${tipRow(seg.style.background, "Online spending", `${seg.dataset.approx === "true" ? "≈" : ""}$${v}B`)}<div class="tip-note">${Math.round((v / total) * 100)}% of Cyber Week</div>`;
    };
    seg.addEventListener("pointermove", (e) => showTip(html(), e.clientX, e.clientY));
    seg.addEventListener("pointerleave", hideTip);
    seg.addEventListener("focus", () => {
      const r = seg.getBoundingClientRect();
      showTip(html(), r.left + r.width / 2, r.top);
    });
    seg.addEventListener("blur", hideTip);
  });
}

/* ---------------- global horizontal bars ---------------- */
function renderGlobal(mode = "total") {
  const host = $("#hbars");
  const rows = DATA.global
    .map((d) => ({ ...d, v: mode === "total" ? d.total : d.total / d.days }))
    .sort((a, b) => b.v - a.v);
  const mx = rows[0].v;
  host.innerHTML = rows
    .map(
      (d, i) => `<div class="hb-row" data-group="${d.group}" data-i="${i}">
        <div class="hb-name">${d.name} <span class="hb-sub">${d.place} · ${d.days === 1 ? "1 day" : `${d.days} days`} · ${d.channel}</span></div>
        <div class="hb-track"><span class="hb-bar" style="width:0"></span><span class="hb-val">${money(d.v)}${mode === "day" ? " / day" : ""}</span></div>
      </div>`,
    )
    .join("");
  requestAnimationFrame(() =>
    host.querySelectorAll(".hb-bar").forEach((b, i) => {
      b.style.width = `calc(${rows[i].v / mx} * (100% - 110px))`;
    }),
  );
  host.querySelectorAll(".hb-row").forEach((row) => {
    const d = rows[+row.dataset.i];
    const color = d.group === "us" ? "var(--s1)" : d.group === "cn" ? "var(--s2)" : "var(--s-neutral)";
    row.addEventListener("pointermove", (e) => {
      host.classList.add("is-hovering");
      row.classList.add("is-active");
      showTip(
        `<strong>${d.name} · ${d.place}</strong>${tipRow(color, "Event total", money(d.total))}${tipRow(color, "Per day", money(d.total / d.days))}<div class="tip-note">${d.scope}</div>`,
        e.clientX,
        e.clientY,
      );
    });
    row.addEventListener("pointerleave", () => {
      host.classList.remove("is-hovering");
      row.classList.remove("is-active");
      hideTip();
    });
  });
}

function setupGlobal() {
  const legend = document.createElement("div");
  legend.className = "legend hb-legend";
  legend.setAttribute("aria-hidden", "true");
  legend.innerHTML = `<span><i class="sw sw-1"></i>United States</span><span><i class="sw sw-2"></i>China</span><span><i class="sw" style="background:var(--s-neutral)"></i>Global / Other</span>`;
  $("#hbars").before(legend);
  renderGlobal("total");
  document.querySelectorAll(".seg button").forEach((btn) =>
    btn.addEventListener("click", () => {
      document.querySelectorAll(".seg button").forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
      renderGlobal(btn.dataset.mode);
      announce(btn.dataset.mode === "day" ? "Sorted by per-day spending" : "Sorted by event total");
    }),
  );
}

/* ---------------- births strip ---------------- */
function renderBirths() {
  const kindLabel = { bf: "Black Friday or Cyber Monday", local: "New rival sales event" };
  const cols = DATA.births
    .map(
      (b) => `<div class="b-col has"><span class="b-year">${b.year}</span>${b.items
        .map((it) => `<span class="b-chip" data-kind="${it.k}">${it.t}<small>${it.s}</small><span class="sr-only"> (${kindLabel[it.k]})</span></span>`)
        .join("")}</div>`,
    )
    .join("");
  $("#births").innerHTML = `<div class="births-axis" style="--cols:${DATA.births.length}">${cols}</div>
    <div class="legend births-legend" aria-hidden="true"><span><i class="sw sw-chip-bf"></i>Black Friday / Cyber Monday</span><span><i class="sw sw-chip-local"></i>New rival sales event</span></div>`;
}

/* ---------------- countries ---------------- */
function renderCountries() {
  $("#countries").innerHTML = DATA.countries
    .map(
      (c) => `<article class="country">
        <div class="country-top"><span class="country-code" aria-hidden="true">${c.code}</span><span class="country-when">${c.when}</span></div>
        <h4 class="country-name">${c.country}</h4>
        <span class="country-event">${c.event}</span>
        <p>${c.text}</p>
      </article>`,
    )
    .join("");
}

/* ---------------- charts ---------------- */
function renderCharts() {
  const s = DATA.season;
  xyChart($("#chart-season"), {
    aria: "Column chart of US holiday retail sales from 2015 to 2026 forecast. Sales reached $972 billion in 2025 on revised Census data (+3.1% vs. revised 2024) and are forecast to reach $1.01 trillion in 2026.",
    categories: s.years,
    y: { max: 1100, ticks: 5, fmt: (v) => (v === 0 ? "$0" : v >= 1000 ? `$${v / 1000}T` : `$${v}B`) },
    fmt: (v) => money(v),
    ref: { value: 1000, label: "$1 trillion" },
    seriesBreak: { before: 10, label: "Census revision" },
    series: [
      { name: "Holiday sales", type: "bar", color: "var(--s1)", values: s.values, highlight: [11], highlightColor: "var(--s2)", forecastFrom: s.forecastFrom, labelAt: [0, 11], labelFmt: (v) => money(v) },
    ],
    tipTitle: (i) => (i === s.forecastFrom ? " (forecast)" : ""),
    tipNote: (i) =>
      i === 5
        ? "Pandemic year: online sales surged"
        : i === 9
          ? "First-reported total; Census later revised earlier years lower"
          : i === 10
            ? "Final Census-based total (+3.1% vs. revised 2024)"
            : i === 11
              ? "NRF forecast (+4.2%, $1.013T), projected first $1T holiday season"
              : null,
  });
  table(
    "season",
    "US holiday retail sales, November through December (2015–2026)",
    ["Year", "Holiday sales", "Note"],
    s.years.map((y, i) => [
      y,
      i === 11 ? "$1.013T" : money(s.values[i]),
      i === 9
        ? "First-reported (pre-Census revision)"
        : i === 10
          ? "Final Census-based (+3.1% vs. revised 2024)"
          : i === 11
            ? "NRF forecast (+4.2%)"
            : "—",
    ]),
  );

  const sh = DATA.shoppers;
  xyChart($("#chart-shoppers"), {
    aria: "Line chart of US Thanksgiving weekend shoppers from 2017 to 2025, from 174.0 million to a record 202.9 million since five-day tracking began in 2017.",
    categories: sh.years,
    y: { min: 140, max: 210, ticks: 4, fmt: (v) => `${v}M` },
    fmt: (v) => `${v.toFixed(1)}M`,
    rightPad: 60,
    endLabels: true,
    series: [{ name: "Shoppers", type: "line", color: "var(--s1)", values: sh.values }],
    tipNote: (i) => (i === 3 ? "Many stores closed or limited crowds" : i === 8 ? "Highest since 5-day tracking began in 2017 (prev. 200.4M in 2023)" : null),
  });
  table(
    "shoppers",
    "US Thanksgiving weekend shoppers, 2017–2025",
    ["Year", "Shoppers"],
    sh.years.map((y, i) => [y, `${sh.values[i].toFixed(1)}M`]),
  );

  const b = DATA.bfcm;
  xyChart($("#chart-bfcm"), {
    aria: "Line chart of US online spending on Black Friday and Cyber Monday, 2017 to 2026. Cyber Monday is higher every year: $14.25 billion versus $11.8 billion in 2025; Black Friday 2026 reached $13.1 billion while Cyber Monday 2026 is forecast at $15.1 billion.",
    categories: b.years,
    y: { max: 16, ticks: 4, fmt: (v) => (v === 0 ? "$0" : `$${v}B`) },
    fmt: (v) => money(v),
    rightPad: 62,
    endLabels: true,
    series: [
      { name: "Black Friday", type: "line", color: "var(--s1)", values: b.bf, endLabel: (v) => money(v) },
      { name: "Cyber Monday", type: "line", color: "var(--s2)", values: b.cm, forecastFrom: b.cmForecastFrom, endLabel: (v) => money(v) },
    ],
    tipTitle: (i) => (i === b.cmForecastFrom ? " (Cyber Monday forecast)" : ""),
    tipNote: (i) =>
      i === 3
        ? "Pandemic: Black Friday +21.6%"
        : i === 4
          ? "First-ever drop in online Black Friday sales"
          : i === 9
            ? "Black Friday actual (+11.1%); Cyber Monday is Adobe's forecast (+6.2%)"
            : `Gap: Cyber Monday is ${money(b.cm[i] - b.bf[i])} higher`,
  });
  table(
    "bfcm",
    "US online spending on Black Friday and Cyber Monday, 2017–2026",
    ["Year", "Black Friday", "Cyber Monday"],
    b.years.map((y, i) => [y, money(b.bf[i]), money(b.cm[i]) + (i === b.cmForecastFrom ? " (forecast)" : "")]),
  );

  const a = DATA.alibaba;
  xyChart($("#chart-alibaba"), {
    aria: "Columns for Alibaba Singles' Day sales from 2009 to 2021, reaching $84.5 billion, with a line for US Black Friday plus Cyber Monday online sales from 2017 to 2025, reaching $26.05 billion.",
    categories: a.years,
    y: { max: 100, ticks: 4, fmt: (v) => (v === 0 ? "$0" : `$${v}B`) },
    fmt: (v) => money(v),
    rightPad: 64,
    endLabels: true,
    annotations: [{ from: 11, to: 12, at: 93, text: "11-day event" }],
    series: [
      { name: "Alibaba Singles' Day", type: "bar", color: "var(--s2)", values: a.ali, labelAt: [10, 12], labelMinWidth: 520, labelFmt: (v) => money(v), missing: "Not disclosed" },
      { name: "US Black Friday + Cyber Monday", type: "line", color: "var(--s1)", values: a.us, endLabel: (v) => money(v) },
    ],
    tipNote: (i) => (i === 0 ? "The first 11.11: 27 merchants on Alibaba's Tmall" : i === 10 ? "Last single-day total: 2.3× the US pair" : i >= 11 && i <= 12 ? "Alibaba stretched the event to 11 days" : i > 12 ? "Alibaba no longer publishes a total" : null),
  });
  table(
    "alibaba",
    "Alibaba Singles' Day vs. US Black Friday and Cyber Monday online sales, 2009–2025",
    ["Year", "Alibaba Singles' Day", "US Black Friday + Cyber Monday"],
    a.years.map((y, i) => [y, a.ali[i] == null ? "Not disclosed" : money(a.ali[i]), money(a.us[i])]),
  );

  table(
    "global",
    "Biggest global shopping events in 2025",
    ["Event", "Days", "Total", "Per day", "Scope"],
    DATA.global.map((d) => [`${d.name} (${d.place})`, d.days, money(d.total), money(d.total / d.days), d.scope]),
  );
}

document.addEventListener("DOMContentLoaded", () => {
  renderTimeline();
  renderNest();
  renderCharts();
  renderH2H();
  renderStack();
  setupGlobal();
  renderBirths();
  renderCountries();
  window.addEventListener("scroll", hideTip, { passive: true });
});
