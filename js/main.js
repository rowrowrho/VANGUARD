(() => {
  const C = window.VANGUARD || {};
  const $$ = s => document.querySelectorAll(s);
  const el = (tag, cls, text) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text) n.textContent = text;
    return n;
  };
  const parse = u => { try { const x = new URL(u); return x.protocol === "https:" ? x : null; } catch { return null; } };
  const link = (url, cls, text) => {
    const a = el("a", cls, text);
    a.href = url; a.target = "_blank"; a.rel = "noopener noreferrer";
    return a;
  };

  // 回答用のフォームURLだけを通す（編集画面のURLは通さない）
  const formUrl = (() => {
    const u = parse(C.formUrl);
    if (!u) return "";
    if (u.hostname === "forms.gle" && u.pathname.length > 1) return u.href;
    if (u.hostname === "docs.google.com" && /^\/forms\/d\/e\/[^/]+\/viewform\/?$/.test(u.pathname)) return u.href;
    return "";
  })();

  if (formUrl) $$("[data-apply]").forEach(n => n.replaceChildren(link(formUrl, "btn", "出演に応募する")));
  const x = parse(C.xUrl);
  if (x) $$("[data-x]").forEach(n => n.replaceChildren(link(x.href, "textlink", "公式X")));

  if (C.logo) $$("[data-logo]").forEach(n => {
    const img = new Image();
    img.alt = "VANGUARD";
    img.onload = () => n.replaceChildren(img);
    img.src = (document.body.dataset.root || "") + C.logo;
  });

  // 公演情報
  const d = new Date();
  const today = [d.getFullYear(), d.getMonth() + 1, d.getDate()].map(v => String(v).padStart(2, "0")).join("-");
  const jaDate = s => {
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s || "");
    if (!m) return "";
    const w = "日月火水木金土"[new Date(+m[1], m[2] - 1, +m[3]).getDay()];
    return `${m[1]}年${+m[2]}月${+m[3]}日（${w}）`;
  };
  const card = (e, past) => {
    const a = el("article", "event");
    const head = el("div", "event-head");
    head.append(el("p", "event-status", past ? "終了" : e.status || "開催予定"), el("h3", "", e.title));
    a.append(head, el("p", "event-when", jaDate(e.date) || e.when || "日程調整中"));
    const rows = [["会場", e.venue], ["時間", e.time], ["料金", e.price], ["出演", (e.performers || []).join("／")]].filter(r => r[1]);
    if (rows.length) {
      const dl = el("dl");
      rows.forEach(([k, v]) => { const r = el("div"); r.append(el("dt", "", k), el("dd", "", v)); dl.append(r); });
      a.append(dl);
    }
    if (e.note && !past) a.append(el("p", "event-note", e.note));
    const t = parse(e.ticketUrl);
    if (t && !past) a.append(link(t.href, "btn", "チケットを見る"));
    return a;
  };
  if (Array.isArray(C.events) && document.getElementById("events")) {
    const key = e => e.date || "9999";
    const next = C.events.filter(e => !e.date || e.date >= today).sort((a, b) => key(a).localeCompare(key(b)));
    const past = C.events.filter(e => e.date && e.date < today).sort((a, b) => b.date.localeCompare(a.date));
    document.getElementById("events").replaceChildren(...(next.length ? next.map(e => card(e)) : [el("p", "event-note", "次回の公演は、決まりしだいお知らせします。")]));
    if (past.length) {
      document.getElementById("past").hidden = false;
      document.getElementById("past-list").replaceChildren(...past.map(e => card(e, true)));
    }
  }
})();
