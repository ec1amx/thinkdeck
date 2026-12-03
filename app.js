(() => {
  "use strict";

  const KEY = "thinkdeck.v1";
  const TOPICS = { econ: "Economics", philosophy: "Philosophy", other: "Other" };
  const $ = (s) => document.querySelector(s);
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  // ---------- state ----------
  const blank = () => ({ saved: [], seen: {}, days: [], mine: [] });
  function load() {
    try {
      const s = JSON.parse(localStorage.getItem(KEY));
      if (s && typeof s === "object") return Object.assign(blank(), s);
    } catch (e) { /* fall through */ }
    return blank();
  }
  let state = load();
  const persist = () => localStorage.setItem(KEY, JSON.stringify(state));

  let topic = "all";
  let feedStale = true;

  const allCards = () => CARDS.concat(state.mine);
  const byId = (id) => allCards().find((c) => c.id === id);
  const inTopic = (c) => topic === "all" || c.topic === topic;

  function dayKey(d) {
    const z = (n) => String(n).padStart(2, "0");
    return d.getFullYear() + "-" + z(d.getMonth() + 1) + "-" + z(d.getDate());
  }
  const today = () => dayKey(new Date());

  function streak() {
    const days = new Set(state.days);
    const d = new Date();
    if (!days.has(dayKey(d))) d.setDate(d.getDate() - 1); // today not started yet: streak still alive
    let n = 0;
    while (days.has(dayKey(d))) { n++; d.setDate(d.getDate() - 1); }
    return n;
  }
  const readToday = () => Object.values(state.seen).filter((v) => v === today()).length;

  function renderStats() {
    $("#streak").textContent = "🔥 " + streak();
    $("#today").textContent = readToday() + " today";
  }

  function shuffle(a) {
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  const paras = (body) => String(body).split(/\n\s*\n/).map((p) => "<p>" + esc(p.trim()) + "</p>").join("");

  // ---------- feed ----------
  function cardHTML(c) {
    const saved = state.saved.includes(c.id);
    return `<article class="slide" data-id="${esc(c.id)}">
      <div class="card t-${esc(c.topic)}">
        <div class="meta"><span class="tag">${esc(TOPICS[c.topic] || c.topic)}</span>${
          c.mine ? '<span class="dim">yours</span>' : ""}${
          state.seen[c.id] ? '<span class="dim">seen</span>' : ""}</div>
        <h2>${esc(c.title)}</h2>
        <div class="body">${paras(c.body)}</div>
        ${c.takeaway ? `<p class="takeaway">${esc(c.takeaway)}</p>` : ""}
        ${c.source ? `<p class="source">${esc(c.source)}</p>` : ""}
        <div class="actions">
          <button class="save${saved ? " on" : ""}" data-save="${esc(c.id)}">${saved ? "★ Saved" : "☆ Save"}</button>
          <span class="hint">swipe up ↑</span>
        </div>
      </div></article>`;
  }

  let io;
  function renderFeed() {
    const pool = allCards().filter(inTopic);
    const fresh = shuffle(pool.filter((c) => !state.seen[c.id]));
    const old = shuffle(pool.filter((c) => state.seen[c.id]));
    const feed = $("#view-feed");
    const intro = fresh.length
      ? `${fresh.length} new card${fresh.length === 1 ? "" : "s"} left here.`
      : "You have seen every card here.";
    feed.innerHTML = fresh.concat(old).map(cardHTML).join("") +
      `<article class="slide end"><div class="card"><h2>End of the deck</h2>
        <p>${intro} Seen cards come back in a new order next time, and you can write your own in the Add tab.</p>
        <button class="save" data-action="top">Back to top</button></div></article>`;
    feed.scrollTop = 0;
    feedStale = false;

    if (io) io.disconnect();
    io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) markSeen(e.target.dataset.id); });
    }, { root: feed, threshold: 0.6 });
    feed.querySelectorAll(".slide[data-id]").forEach((el) => io.observe(el));
  }

  function markSeen(id) {
    if (!id || state.seen[id]) return;
    state.seen[id] = today();
    if (!state.days.includes(today())) state.days.push(today());
    persist();
    renderStats();
  }

  function toggleSave(id) {
    const i = state.saved.indexOf(id);
    if (i >= 0) state.saved.splice(i, 1); else state.saved.push(id);
    persist();
    const on = i < 0;
    document.querySelectorAll(`#view-feed [data-save="${CSS.escape(id)}"]`).forEach((b) => {
      b.classList.toggle("on", on);
      b.textContent = on ? "★ Saved" : "☆ Save";
    });
    if (!$("#view-saved").hidden) renderSaved();
    toast(on ? "Saved" : "Removed from saved");
  }

  // ---------- saved ----------
  function renderSaved() {
    const items = state.saved.slice().reverse().map(byId).filter(Boolean).filter(inTopic);
    const el = $("#view-saved");
    if (!items.length) {
      el.innerHTML = `<p class="empty">Nothing saved${topic === "all" ? "" : " in " + TOPICS[topic]} yet.<br>Tap ☆ Save on a card in the feed.</p>`;
      return;
    }
    el.innerHTML = `<p class="note">${items.length} saved · tap a title to open</p>` + items.map((c) =>
      `<details class="item t-${esc(c.topic)}">
        <summary><span class="tag">${esc(TOPICS[c.topic] || c.topic)}</span>${esc(c.title)}</summary>
        <div class="body">${paras(c.body)}</div>
        ${c.takeaway ? `<p class="takeaway">${esc(c.takeaway)}</p>` : ""}
        ${c.source ? `<p class="source">${esc(c.source)}</p>` : ""}
        <button class="save on" data-save="${esc(c.id)}">Remove from saved</button>
      </details>`).join("");
  }

  // ---------- add / own cards ----------
  function renderMine() {
    const el = $("#mine");
    if (!state.mine.length) { el.innerHTML = '<p class="note">None yet.</p>'; return; }
    el.innerHTML = state.mine.slice().reverse().map((c) =>
      `<div class="mine-item"><span>${esc(c.title)} <span class="dim">· ${esc(TOPICS[c.topic] || c.topic)}</span></span>
       <button data-del="${esc(c.id)}">Delete</button></div>`).join("");
  }

  $("#add-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const f = e.target.elements;
    const card = {
      id: "m" + Date.now(), topic: f.ctopic.value, mine: true,
      title: f.ctitle.value.trim(), body: f.cbody.value.trim(),
      takeaway: f.ctake.value.trim(), source: f.csource.value.trim()
    };
    if (!card.title || !card.body) return;
    state.mine.push(card);
    persist();
    e.target.reset();
    renderMine();
    feedStale = true;
    toast("Card added to your feed");
  });

  function deleteMine(id) {
    if (!confirm("Delete this card?")) return;
    state.mine = state.mine.filter((c) => c.id !== id);
    state.saved = state.saved.filter((s) => s !== id);
    delete state.seen[id];
    persist();
    renderMine();
    feedStale = true;
  }

  // ---------- backup ----------
  function exportData() {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "thinkdeck-backup-" + today() + ".json";
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }

  $("#import").addEventListener("change", async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    try {
      const data = JSON.parse(await file.text());
      if (!data || !Array.isArray(data.saved) || !Array.isArray(data.mine)) throw new Error("bad file");
      state = Object.assign(blank(), data);
      persist();
      renderStats(); renderMine();
      feedStale = true;
      toast("Backup restored");
    } catch (err) {
      toast("That file isn't a Thinkdeck backup");
    }
    e.target.value = "";
  });

  function resetProgress() {
    if (!confirm("Clear seen cards, streak and saves? Your own cards are kept.")) return;
    state = Object.assign(blank(), { mine: state.mine });
    persist();
    renderStats();
    feedStale = true;
    toast("Progress cleared");
  }

  // ---------- navigation ----------
  function setTopic(t) {
    topic = t;
    document.querySelectorAll(".chip").forEach((c) => c.classList.toggle("on", c.dataset.topic === t));
    renderFeed();
    renderSaved();
  }

  function setView(v) {
    document.querySelectorAll(".tab").forEach((b) => b.classList.toggle("on", b.dataset.view === v));
    ["feed", "saved", "add"].forEach((name) => { $("#view-" + name).hidden = name !== v; });
    $("#chips").hidden = v === "add";
    if (v === "feed" && feedStale) renderFeed();
    if (v === "saved") renderSaved();
    if (v === "add") renderMine();
  }

  document.addEventListener("click", (e) => {
    const t = e.target;
    let el;
    if ((el = t.closest("[data-save]"))) { e.preventDefault(); toggleSave(el.dataset.save); return; }
    if ((el = t.closest(".chip"))) { setTopic(el.dataset.topic); return; }
    if ((el = t.closest(".tab"))) { setView(el.dataset.view); return; }
    if ((el = t.closest("[data-del]"))) { deleteMine(el.dataset.del); return; }
    if ((el = t.closest("[data-action]"))) {
      const a = el.dataset.action;
      if (a === "top") $("#view-feed").scrollTo({ top: 0, behavior: "smooth" });
      if (a === "export") exportData();
      if (a === "reset") resetProgress();
    }
  });

  let toastTimer;
  function toast(msg) {
    const el = $("#toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 1600);
  }

  // ---------- start ----------
  renderStats();
  renderFeed();

  if ("serviceWorker" in navigator &&
      (location.protocol === "https:" || location.hostname === "localhost" || location.hostname === "127.0.0.1")) {
    navigator.serviceWorker.register("sw.js").catch(() => {});
  }
})();
