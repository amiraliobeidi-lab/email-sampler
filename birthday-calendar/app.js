(function () {
  const C = window.CALENDAR;
  const screen = document.getElementById("screen");
  const params = new URLSearchParams(location.search);
  const UNLOCK_ALL = params.get("unlock") === "all";   // for testing: add ?unlock=all to the link
  const STORE = "gbc-advent-opened";

  // ---------- theme ----------
  document.documentElement.style.setProperty("--shell", C.shellColor);
  document.body.style.backgroundImage = "url(" + patternURL(C.backgroundSprites) + ")";

  // ---------- helpers ----------
  const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
  const ord = n => n + (["th","st","nd","rd"][(n % 100 > 10 && n % 100 < 14) ? 0 : (n % 10 < 4 ? n % 10 : 0)]);
  function dayDate(i) { const [y, m, d] = C.startDate.split("-").map(Number); return new Date(y, m - 1, d + i); }
  function isUnlocked(i) { if (UNLOCK_ALL || C.unlockMode === "all") return true; const t = new Date(); t.setHours(0,0,0,0); return t >= dayDate(i); }
  const fmt = d => d.toLocaleDateString("en-US", { month: "short", day: "numeric" }).toUpperCase();
  let opened = [];
  try { opened = JSON.parse(localStorage.getItem(STORE) || "[]"); } catch (e) {}
  function markOpened(i) { if (!opened.includes(i)) { opened.push(i); try { localStorage.setItem(STORE, JSON.stringify(opened)); } catch (e) {} } }

  // little 8-bit beeps
  let ac;
  function beep(freq, ms, delay) {
    try {
      ac = ac || new (window.AudioContext || window.webkitAudioContext)();
      const o = ac.createOscillator(), g = ac.createGain();
      o.type = "square"; o.frequency.value = freq; g.gain.value = 0.04;
      o.connect(g); g.connect(ac.destination);
      const t = ac.currentTime + (delay || 0);
      o.start(t); o.stop(t + ms / 1000);
    } catch (e) {}
  }
  const sfx = { move: () => beep(520, 40), ok: () => { beep(660, 70); beep(880, 90, 0.07); }, back: () => beep(330, 80), no: () => { beep(180, 120); }, win: () => [523,659,784,1047].forEach((f,i)=>beep(f,110,i*0.11)) };

  const COLS = C.days.length <= 9 ? 3 : 4;

  // ---------- state ----------
  const S = { view: "title", sel: 0, day: 0, step: 0, real: false };
  function steps(i) {
    const d = C.days[i], s = ["gift", "video"];
    if (d.photo) s.push("photo");
    return s;
  }

  // ---------- views ----------
  function frame(cls) { screen.innerHTML = ""; const f = el("div", "view " + cls); screen.appendChild(f); return f; }
  function hint(f, text) { f.appendChild(el("div", "hint", text)); }

  function title() {
    const f = frame("title");
    f.appendChild(el("div", "t1", C.titleLine1));
    f.appendChild(el("div", "t2", C.titleLine2));
    const row = el("div", "sprites");
    ["cake", "heart", "star"].forEach(n => row.appendChild(spriteCanvas(n, "spr")));
    f.appendChild(row);
    f.appendChild(el("div", "for", "FOR " + C.herName));
    f.appendChild(el("div", "small", C.introText));
    f.appendChild(el("div", "blink", "PRESS A"));
  }

  function grid() {
    const f = frame("grid");
    f.appendChild(el("div", "bar", C.days.length + " DAYS OF GIFTS"));
    const g = el("div", "tiles");
    g.style.gridTemplateColumns = "repeat(" + COLS + ",1fr)";
    if (COLS === 3) g.style.width = "64%";
    C.days.forEach((d, i) => {
      const t = el("button", "tile" + (i === S.sel ? " sel" : "") + (isUnlocked(i) ? "" : " locked"));
      t.appendChild(spriteCanvas(isUnlocked(i) ? d.sprite : "lock", "spr"));
      t.appendChild(el("span", "n", String(i + 1)));
      if (isUnlocked(i) && opened.includes(i)) t.appendChild(spriteCanvas("check", "tick"));
      t.addEventListener("click", () => { S.sel = i; press("a"); });
      g.appendChild(t);
    });
    f.appendChild(g);
    const d = C.days[S.sel];
    f.appendChild(el("div", "status", isUnlocked(S.sel) ? "DAY " + (S.sel + 1) + " - READY!" : "OPENS " + fmt(dayDate(S.sel))));
  }

  function slide() {
    const d = C.days[S.day], kind = steps(S.day)[S.step], n = S.day + 1;
    const total = steps(S.day).length;
    const f = frame(kind);
    f.appendChild(el("div", "bar", "DAY " + n + "   " + (S.step + 1) + "/" + total));
    if (kind === "gift") {
      f.appendChild(el("div", "verse", "ON THE " + ord(n).toUpperCase() + " DAY OF BIRTHDAY, MY LOVE GAVE TO ME"));
      f.appendChild(spriteCanvas(d.sprite, "spr big"));
      f.appendChild(el("div", "gname", d.title));
      f.appendChild(el("div", "blurb", d.blurb));
      hint(f, "A NEXT ► VIDEO");
    } else if (kind === "video") {
      const box = el("div", "videobox");
      const v = document.createElement("video");
      v.controls = true; v.playsInline = true; v.preload = "metadata";
      if (d.video) {
        v.src = d.video;
        v.addEventListener("error", () => { box.innerHTML = ""; box.appendChild(placeholder("VIDEO COMING SOON")); });
        box.appendChild(v);
      } else box.appendChild(placeholder("VIDEO COMING SOON"));
      f.appendChild(box);
      f.appendChild(el("div", "blurb", "WHY I GOT IT & HOW IT MADE ME THINK OF YOU"));
      hint(f, "B BACK  A NEXT");
    } else if (kind === "photo") {
      const box = el("div", "photobox");
      const img = new Image();
      img.alt = d.caption || "A special memory";
      img.addEventListener("load", () => {
        if (!C.pixelatePhotos) { box.appendChild(img); return; }
        const cv = document.createElement("canvas");
        cv.className = "pix";
        const W = 112, H = Math.round(W * img.naturalHeight / img.naturalWidth);
        cv.width = W; cv.height = H;
        cv.getContext("2d").drawImage(img, 0, 0, W, H);
        box.appendChild(cv);
        box._cv = cv; box._img = img; img.className = "real";
        box.addEventListener("click", () => {
          S.real = !S.real;
          if (S.real) { box.replaceChild(img, cv); } else { box.replaceChild(cv, img); }
          sfx.move();
        });
      });
      img.addEventListener("error", () => { box.innerHTML = ""; box.appendChild(placeholder("PHOTO COMING SOON")); });
      img.src = d.photo;
      f.appendChild(box);
      f.appendChild(el("div", "blurb", d.caption || "A MEMORY OF US"));
      hint(f, "TAP PHOTO: PIXEL/REAL");
    }
  }
  function placeholder(text) { const p = el("div", "placeholder"); p.appendChild(spriteCanvas("heart", "spr")); p.appendChild(el("div", "", text)); return p; }

  function finale() {
    const f = frame("title");
    f.appendChild(el("div", "t2", "YOU OPENED"));
    f.appendChild(el("div", "t1", "DAY " + (S.day + 1) + "!"));
    const row = el("div", "sprites");
    ["heart", "heart", "heart"].forEach(n => row.appendChild(spriteCanvas(n, "spr")));
    f.appendChild(row);
    f.appendChild(el("div", "small", opened.length >= C.days.length ? C.endText + " - " + C.fromName : "SEE YOU TOMORROW ♥"));
    f.appendChild(el("div", "blink", "PRESS A"));
    sfx.win();
  }

  function render() {
    if (S.view === "title") title();
    else if (S.view === "grid") grid();
    else if (S.view === "slide") slide();
    else if (S.view === "finale") finale();
  }

  // ---------- sharing ----------
  function toast(msg) {
    const t = el("div", "toast", msg); screen.appendChild(t);
    setTimeout(() => t.remove(), 2200);
  }
  async function share() {
    const base = location.origin + location.pathname;
    const url = base;
    const data = { title: "12 Days of Birthday", text: "A little Game Boy birthday calendar ♥", url };
    try {
      if (navigator.share) { await navigator.share(data); return; }
      await navigator.clipboard.writeText(url);
      toast("LINK COPIED!");
    } catch (e) {
      if (e && e.name === "AbortError") return;
      try { prompt("Copy this link:", url); } catch (_) {}
    }
  }

  // ---------- input ----------
  function press(k) {
    if (k === "select") { share(); return; }
    if (k === "start") { S.view = S.view === "title" ? "grid" : "grid"; S.step = 0; sfx.back(); render(); return; }
    if (S.view === "title") { if (k === "a") { S.view = "grid"; sfx.ok(); render(); } return; }
    if (S.view === "finale") { if (k === "a" || k === "b") { S.view = "grid"; sfx.ok(); render(); } return; }
    if (S.view === "grid") {
      const cols = COLS, n = C.days.length;
      if (k === "left") S.sel = (S.sel + n - 1) % n;
      else if (k === "right") S.sel = (S.sel + 1) % n;
      else if (k === "up") S.sel = (S.sel - cols + n) % n;
      else if (k === "down") S.sel = (S.sel + cols) % n;
      else if (k === "a") {
        if (!isUnlocked(S.sel)) { sfx.no(); toast("OPENS " + fmt(dayDate(S.sel)) + "!"); return; }
        S.day = S.sel; S.step = 0; S.view = "slide"; S.real = false; sfx.ok(); render(); return;
      } else return;
      sfx.move(); render(); return;
    }
    if (S.view === "slide") {
      const total = steps(S.day).length;
      if (k === "a" || k === "right") {
        if (S.step < total - 1) { S.step++; S.real = false; sfx.ok(); }
        else { markOpened(S.day); S.view = "finale"; }
        render();
      } else if (k === "b" || k === "left") {
        if (S.step > 0) { S.step--; S.real = false; sfx.back(); } else { S.view = "grid"; sfx.back(); }
        render();
      }
    }
  }
  document.querySelectorAll("[data-k]").forEach(b => b.addEventListener("click", () => press(b.dataset.k)));
  const keymap = { ArrowUp:"up", ArrowDown:"down", ArrowLeft:"left", ArrowRight:"right", Enter:"a", " ":"a", z:"a", x:"b", Escape:"b", Backspace:"b" };
  window.addEventListener("keydown", e => {
    if (e.target && e.target.tagName === "VIDEO" && e.key === " ") return;
    const k = keymap[e.key]; if (k) { e.preventDefault(); press(k); }
  });

  // open a day directly from a shared link like ?day=3
  const want = parseInt(params.get("day"), 10);
  if (want >= 1 && want <= C.days.length && isUnlocked(want - 1)) { S.sel = want - 1; S.day = want - 1; S.view = "slide"; }
  render();
})();
