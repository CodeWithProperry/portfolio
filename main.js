(() => {
  "use strict";
  const D = window.PORTFOLIO;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isMac = /Mac|iPhone|iPad/.test(navigator.platform);
  const fullName = [D.name, D.surname].filter(Boolean).join(" ");
  const SECTIONS = ["about", "skills", "projects", "experience", "terminal", "contact"];
  const THEMES = ["mint", "ocean", "paper"];
  const LABEL = (s) => (s === "experience" ? "Journey" : s[0].toUpperCase() + s.slice(1));

  /* ── Render content ─────────────────────────────────── */
  document.title = `${fullName} · ${D.roles[0]}`;
  $("#navlinks").innerHTML = SECTIONS.map((s) => `<a href="#${s}">${LABEL(s)}</a>`).join("");
  $("#hero-loc").textContent = `${D.location} · open to interesting problems`;
  $("#hero-tag").textContent = D.tagline;
  $("#mod-key").textContent = isMac ? "⌘" : "Ctrl";
  const resumeBtn = $("#resume-btn");
  if (D.resume) resumeBtn.href = D.resume; else resumeBtn.remove();

  $("#about-text").innerHTML = D.about.map((p) => `<p>${esc(p)}</p>`).join("");
  $("#now-list").innerHTML = D.now.map((n) => `<li>${esc(n)}</li>`).join("");

  $("#skills-grid").innerHTML = Object.entries(D.skills)
    .map(([g, list]) => `<div class="skill-group card reveal"><h3>${esc(g)}</h3><div class="chips">${list.map((s) => `<span class="chip">${esc(s)}</span>`).join("")}</div></div>`)
    .join("");
  const allSkills = Object.values(D.skills).flat();
  const mq = allSkills.map((s) => `<span>${esc(s)}</span>`).join("");
  $("#marquee").innerHTML = mq + mq; // duplicated for a seamless loop

  const tags = ["All", ...new Set(D.projects.flatMap((p) => p.tags))];
  $("#filters").innerHTML = tags.map((t, i) => `<button class="${i ? "" : "on"}" data-tag="${esc(t)}">${esc(t)}</button>`).join("");
  $("#projects-grid").innerHTML = D.projects
    .map((p, i) => {
      const links = [p.live && `<a href="${esc(p.live)}" target="_blank" rel="noopener">Live ↗</a>`, p.code && `<a href="${esc(p.code)}" target="_blank" rel="noopener">Code ↗</a>`].filter(Boolean).join("");
      return `<article class="project card reveal" style="--h:${p.hue ?? 180}" data-tags="${esc(p.tags.join("|"))}">
        <div class="art"><span class="idx">${String(i + 1).padStart(2, "0")}</span><span class="glyph-big">${esc(p.glyph || "✦")}</span></div>
        <div class="project-body"><h3>${esc(p.title)}</h3><p>${esc(p.blurb)}</p>
          ${links ? `<div class="links">${links}</div>` : ""}
          <div class="tags">${p.tags.map((t) => `<span>#${esc(t.toLowerCase())}</span>`).join("")}</div></div>
      </article>`;
    })
    .join("");

  $("#timeline").innerHTML = D.experience
    .map((e) => {
      const list = (pts) => `<ul>${pts.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>`;
      const body = (e.groups || [{ points: e.points || [] }])
        .map((g) => (g.title ? `<h4>${esc(g.title)}</h4>` : "") + list(g.points))
        .join("");
      return `<li class="reveal"><p class="when">${esc(e.when)}</p><h3>${esc(e.role)} <span>@ ${esc(e.org)}</span></h3>${e.note ? `<p class="note">${esc(e.note)}</p>` : ""}${body}</li>`;
    })
    .join("");

  $("#copy-email").textContent = `${D.email}  ⧉`;
  $("#socials").innerHTML = D.socials.map((s) => `<a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.label)} ↗</a>`).join("");
  $("#year").textContent = new Date().getFullYear();
  $("#foot-name").textContent = fullName;

  /* ── Helpers ────────────────────────────────────────── */
  let toastTimer;
  function toast(msg) {
    const t = $("#toast");
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove("show"), 2000);
  }
  async function copyEmail() {
    try { await navigator.clipboard.writeText(D.email); toast("Email copied ✓"); }
    catch { location.href = `mailto:${D.email}`; }
  }
  $("#copy-email").addEventListener("click", copyEmail);
  const go = (id) => document.getElementById(id)?.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });

  /* ── Theme ──────────────────────────────────────────── */
  const colors = {};
  function readColors() {
    const cs = getComputedStyle(document.documentElement);
    for (const k of ["a1", "a2", "text", "muted"]) colors[k] = cs.getPropertyValue(`--${k}`).trim();
  }
  function setTheme(t) {
    if (!THEMES.includes(t)) return false;
    document.documentElement.dataset.theme = t;
    localStorage.setItem("theme", t);
    readColors();
    return true;
  }
  const nextTheme = () => {
    const i = THEMES.indexOf(document.documentElement.dataset.theme);
    setTheme(THEMES[(i + 1) % THEMES.length]);
    toast(`Theme: ${document.documentElement.dataset.theme}`);
  };
  $("#theme-btn").addEventListener("click", nextTheme);
  readColors();

  /* ── Hero: scramble name + typewriter roles ─────────── */
  function scramble(el, text) {
    const chars = "!<>-_\\/[]{}=+*^?#01";
    const q = [...text].map((ch, i) => ({ ch, start: (Math.random() * 15) | 0, end: 18 + i * 3 + ((Math.random() * 12) | 0) }));
    let frame = 0;
    (function step() {
      let out = "", done = 0;
      for (const c of q) {
        if (frame >= c.end || c.ch === " ") { out += c.ch === " " ? " " : esc(c.ch); done++; }
        else if (frame >= c.start) out += `<span class="glyph">${esc(chars[(Math.random() * chars.length) | 0])}</span>`;
        else out += `<span class="glyph">·</span>`;
      }
      el.innerHTML = out;
      if (done < q.length) { frame++; requestAnimationFrame(step); }
    })();
  }
  const nameEl = $("#hero-name");
  nameEl.classList.add("grad");
  if (reduce) nameEl.textContent = fullName; else scramble(nameEl, fullName);
  nameEl.addEventListener("mouseenter", () => !reduce && scramble(nameEl, fullName));

  const roleEl = $("#role");
  (async function typeRoles() {
    const wait = (ms) => new Promise((r) => setTimeout(r, ms));
    if (reduce) { roleEl.textContent = D.roles.join(" · "); return; }
    for (let i = 0; ; i = (i + 1) % D.roles.length) {
      const r = D.roles[i];
      for (let k = 1; k <= r.length; k++) { roleEl.textContent = r.slice(0, k); await wait(55); }
      await wait(1800);
      for (let k = r.length; k >= 0; k--) { roleEl.textContent = r.slice(0, k); await wait(25); }
      await wait(300);
    }
  })();

  /* ── Hero: interactive constellation field ──────────── */
  const field = $("#field"), fctx = field.getContext("2d");
  let W = 0, H = 0, pts = [], heroVisible = true;
  const mouse = { x: -1e4, y: -1e4, down: false };
  function resizeField() {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    W = field.clientWidth; H = field.clientHeight;
    field.width = W * dpr; field.height = H * dpr;
    fctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const n = Math.max(50, Math.min(220, Math.round((W * H) / 11000)));
    pts = Array.from({ length: n }, () => ({
      x: Math.random() * W, y: Math.random() * H,
      vx: (Math.random() - 0.5) * 0.35, vy: (Math.random() - 0.5) * 0.35,
      r: Math.random() * 1.8 + 0.6, c: Math.random() < 0.6 ? "a1" : "a2",
    }));
  }
  const hero = $(".hero");
  hero.addEventListener("pointermove", (e) => { const r = field.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; });
  hero.addEventListener("pointerleave", () => { mouse.x = mouse.y = -1e4; });
  hero.addEventListener("pointerdown", (e) => { // click = shockwave
    if (e.target.closest("a,button")) return;
    for (const p of pts) {
      const dx = p.x - mouse.x, dy = p.y - mouse.y, d = Math.hypot(dx, dy) || 1;
      if (d < 320) { p.vx += (dx / d) * (6 * (1 - d / 320)); p.vy += (dy / d) * (6 * (1 - d / 320)); }
    }
  });
  new IntersectionObserver(([e]) => { heroVisible = e.isIntersecting; }).observe(hero);
  const LINK = 150, LINK2 = LINK * LINK;
  function drawField() {
    requestAnimationFrame(drawField);
    if (!heroVisible) return;
    fctx.clearRect(0, 0, W, H);
    for (const p of pts) {
      const dx = mouse.x - p.x, dy = mouse.y - p.y, d2 = dx * dx + dy * dy;
      if (d2 < 220 * 220) { p.vx += dx * 0.00004; p.vy += dy * 0.00004; } // gentle pull toward the cursor
      p.vx *= 0.985; p.vy *= 0.985;
      const sp = Math.hypot(p.vx, p.vy);
      if (sp < 0.15) { p.vx += (Math.random() - 0.5) * 0.05; p.vy += (Math.random() - 0.5) * 0.05; }
      p.x += p.vx; p.y += p.vy;
      if (p.x < -10) p.x = W + 10; else if (p.x > W + 10) p.x = -10;
      if (p.y < -10) p.y = H + 10; else if (p.y > H + 10) p.y = -10;
    }
    fctx.lineWidth = 1;
    fctx.strokeStyle = colors.a1;
    for (let i = 0; i < pts.length; i++) {
      const a = pts[i];
      for (let j = i + 1; j < pts.length; j++) {
        const b = pts[j], dx = a.x - b.x, dy = a.y - b.y, d2 = dx * dx + dy * dy;
        if (d2 < LINK2) {
          fctx.globalAlpha = (1 - d2 / LINK2) * 0.35;
          fctx.beginPath(); fctx.moveTo(a.x, a.y); fctx.lineTo(b.x, b.y); fctx.stroke();
        }
      }
      const mx = a.x - mouse.x, my = a.y - mouse.y, md = mx * mx + my * my;
      if (md < 200 * 200) {
        fctx.globalAlpha = (1 - md / (200 * 200)) * 0.7;
        fctx.strokeStyle = colors.a2;
        fctx.beginPath(); fctx.moveTo(a.x, a.y); fctx.lineTo(mouse.x, mouse.y); fctx.stroke();
        fctx.strokeStyle = colors.a1;
      }
    }
    for (const p of pts) {
      fctx.globalAlpha = 0.9;
      fctx.fillStyle = colors[p.c];
      fctx.beginPath(); fctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); fctx.fill();
    }
    fctx.globalAlpha = 1;
  }
  resizeField();
  addEventListener("resize", () => { resizeField(); resizeFx(); });
  if (!reduce) drawField();

  /* ── Confetti / sparks overlay (party mode) ─────────── */
  const fx = $("#fx"), xctx = fx.getContext("2d");
  let sparks = [], fxRunning = false;
  function resizeFx() {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    fx.width = innerWidth * dpr; fx.height = innerHeight * dpr;
    xctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resizeFx();
  function party(x = innerWidth / 2, y = innerHeight / 2, n = 220) {
    if (reduce) { toast("🎉"); return; }
    const hues = [colors.a1, colors.a2, colors.text];
    for (let i = 0; i < n; i++) {
      const a = Math.random() * Math.PI * 2, s = Math.random() * 11 + 3;
      sparks.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s - 4, life: 1, c: hues[i % 3], w: Math.random() * 8 + 4, rot: Math.random() * 6, vr: (Math.random() - 0.5) * 0.4 });
    }
    if (!fxRunning) { fxRunning = true; requestAnimationFrame(drawFx); }
  }
  function drawFx() {
    xctx.clearRect(0, 0, innerWidth, innerHeight);
    sparks = sparks.filter((s) => s.life > 0);
    for (const s of sparks) {
      s.vy += 0.25; s.vx *= 0.99; s.x += s.vx; s.y += s.vy; s.rot += s.vr; s.life -= 0.008;
      xctx.save(); xctx.globalAlpha = Math.max(0, s.life); xctx.translate(s.x, s.y); xctx.rotate(s.rot);
      xctx.fillStyle = s.c; xctx.fillRect(-s.w / 2, -s.w / 4, s.w, s.w / 2); xctx.restore();
    }
    if (sparks.length) requestAnimationFrame(drawFx); else { fxRunning = false; xctx.clearRect(0, 0, innerWidth, innerHeight); }
  }

  /* ── Scroll: progress bar, nav state, reveal ────────── */
  const nav = $("#nav"), bar = $("#progress");
  function onScroll() {
    const max = document.documentElement.scrollHeight - innerHeight;
    bar.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
    nav.classList.toggle("scrolled", scrollY > 30);
  }
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  const revealObs = new IntersectionObserver((entries) => {
    for (const e of entries) if (e.isIntersecting) {
      const sibs = [...e.target.parentElement.children].filter((c) => c.classList.contains("reveal"));
      e.target.style.transitionDelay = `${Math.min(sibs.indexOf(e.target), 6) * 70}ms`;
      e.target.classList.add("in");
      revealObs.unobserve(e.target);
    }
  }, { threshold: 0.12 });
  $$(".reveal").forEach((el) => revealObs.observe(el));

  const navObs = new IntersectionObserver((entries) => {
    for (const e of entries) if (e.isIntersecting)
      $$("#navlinks a").forEach((a) => a.classList.toggle("active", a.getAttribute("href") === `#${e.target.id}`));
  }, { rootMargin: "-45% 0px -50% 0px" });
  SECTIONS.forEach((id) => navObs.observe(document.getElementById(id)));

  /* ── Cards: tilt + spotlight; magnetic buttons ──────── */
  $$(".project").forEach((c) => {
    c.addEventListener("pointermove", (e) => {
      const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      c.style.setProperty("--mx", `${x * 100}%`);
      c.style.setProperty("--my", `${y * 100}%`);
      if (!reduce) c.style.transform = `perspective(1000px) rotateX(${(0.5 - y) * 7}deg) rotateY(${(x - 0.5) * 9}deg) translateY(-4px)`;
    });
    c.addEventListener("pointerleave", () => { c.style.transform = ""; });
  });
  if (!reduce) $$(".magnetic").forEach((b) => {
    b.addEventListener("pointermove", (e) => {
      const r = b.getBoundingClientRect();
      b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.25}px, ${(e.clientY - r.top - r.height / 2) * 0.35}px)`;
    });
    b.addEventListener("pointerleave", () => { b.style.transform = ""; });
  });

  function filterProjects(tag) {
    $$("#filters button").forEach((b) => b.classList.toggle("on", b.dataset.tag === tag));
    $$(".project").forEach((p) => p.classList.toggle("hide", tag !== "All" && !p.dataset.tags.split("|").includes(tag)));
  }
  $("#filters").addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) filterProjects(b.dataset.tag); });

  /* ── Terminal ───────────────────────────────────────── */
  const tBody = $("#term-body"), tIn = $("#term-in");
  const prompt = `${D.handle}@portfolio:~$`;
  $("#term-prompt").textContent = prompt;
  $("#term-title").textContent = `${D.handle} — zsh — 120×40`;
  const hist = []; let hIdx = 0;
  const print = (html) => { tBody.insertAdjacentHTML("beforeend", html + "\n"); tBody.scrollTop = tBody.scrollHeight; };
  const link = (url, label) => `<a href="${esc(url)}" target="_blank" rel="noopener">${esc(label || url)}</a>`;

  const CMDS = {
    help: ["list commands", () => Object.entries(CMDS).map(([k, [d]]) => `  <span class="c">${k.padEnd(11)}</span><span class="m">${d}</span>`).join("\n")],
    whoami: ["who is this?", () => `<span class="k">${esc(fullName)}</span> — ${esc(D.roles.join(" · "))}\n<span class="m">${esc(D.location)}</span>`],
    about: ["the short story", () => D.about.map(esc).join("\n\n")],
    now: ["what I'm up to", () => D.now.map((n) => `  <span class="c">→</span> ${esc(n)}`).join("\n")],
    skills: ["tech I use", () => Object.entries(D.skills).map(([g, l]) => `<span class="k">${esc(g)}</span>\n  ${l.map(esc).join(", ")}`).join("\n")],
    projects: ["list projects", () => D.projects.map((p, i) => `  <span class="c">[${i + 1}]</span> ${esc(p.glyph || "")} <span class="k">${esc(p.title)}</span> <span class="m">— ${esc(p.blurb)}</span>`).join("\n") + `\n<span class="m">Try: open 1</span>`],
    open: ["open &lt;n&gt; — jump to a project", (a) => {
      const i = parseInt(a[0], 10) - 1, p = D.projects[i];
      if (!p) return `<span class="m">usage: open &lt;1-${D.projects.length}&gt;</span>`;
      if (p.live) { window.open(p.live, "_blank", "noopener"); return `Opening ${esc(p.title)}…`; }
      filterProjects("All"); go("projects");
      const card = $$(".project")[i]; card.animate([{ outline: `3px solid ${colors.a1}` }, { outline: "3px solid transparent" }], { duration: 1600 });
      return `${esc(p.title)} has no live link yet; scrolled to its card.`;
    }],
    experience: ["where I've been", () => D.experience.map((e) => `<span class="c">${esc(e.when)}</span>  <span class="k">${esc(e.role)}</span> @ ${esc(e.org)}`).join("\n")],
    contact: ["how to reach me", () => [`  email     ${link(`mailto:${D.email}`, D.email)}`, ...D.socials.map((s) => `  ${esc(s.label.toLowerCase().padEnd(9))} ${link(s.url)}`)].join("\n")],
    theme: ["theme [mint|ocean|paper]", (a) => a[0] ? (setTheme(a[0]) ? `Theme set to <span class="c">${esc(a[0])}</span>` : `<span class="m">Unknown theme. Pick: ${THEMES.join(", ")}</span>`) : (nextTheme(), `Theme: ${document.documentElement.dataset.theme}`)],
    party: ["🎉", () => { party(); return "Woohoo!"; }],
    ls: ["list files", () => `<span class="c">about.md  skills.json  projects/  journey.log  contact.txt  secret.txt</span>`],
    cat: ["cat &lt;file&gt;", (a) => ({ "about.md": CMDS.about[1], "skills.json": CMDS.skills[1], "journey.log": CMDS.experience[1], "contact.txt": CMDS.contact[1], "secret.txt": () => "There is no secret. Okay, there is: try <span class=\"c\">sudo hire-me</span>." })[a[0]]?.() ?? `<span class="m">cat: ${esc(a[0] || "")}: No such file</span>`],
    sudo: ["try it", (a) => a.join(" ") === "hire-me" ? (party(), `Permission granted ✓  Let's talk: ${link(`mailto:${D.email}`, D.email)}`) : `<span class="m">${esc(D.handle)} is not in the sudoers file. This incident will be reported. 👀</span>`],
    echo: ["echo text", (a) => esc(a.join(" "))],
    date: ["current date", () => new Date().toString()],
    clear: ["clear screen", () => { tBody.innerHTML = ""; return null; }],
  };
  function run(line) {
    const [cmd, ...args] = line.trim().split(/\s+/);
    print(`<span class="k">${esc(prompt)}</span> ${esc(line)}`);
    if (!cmd) return;
    const c = CMDS[cmd.toLowerCase()];
    const out = c ? c[1](args) : `<span class="m">command not found: ${esc(cmd)}. Type <span class="c">help</span>.</span>`;
    if (out != null) print(out);
  }
  print(`<span class="c">Welcome!</span> <span class="m">Last login: ${new Date().toDateString()}</span>\nType <span class="c">help</span> to see what I can do.\n`);
  $("#term-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const v = tIn.value;
    if (v.trim()) hist.push(v);
    hIdx = hist.length; tIn.value = "";
    run(v);
  });
  tIn.addEventListener("keydown", (e) => {
    if (e.key === "ArrowUp" && hIdx > 0) { tIn.value = hist[--hIdx]; e.preventDefault(); }
    else if (e.key === "ArrowDown") { hIdx = Math.min(hist.length, hIdx + 1); tIn.value = hist[hIdx] ?? ""; e.preventDefault(); }
    else if (e.key === "Tab") {
      e.preventDefault();
      const m = Object.keys(CMDS).filter((k) => k.startsWith(tIn.value.trim()));
      if (m.length === 1) tIn.value = m[0] + " "; else if (m.length) print(`<span class="m">${m.join("  ")}</span>`);
    }
  });
  $("#term").addEventListener("click", () => { if (!getSelection().toString()) tIn.focus({ preventScroll: true }); });

  /* ── Command palette (⌘K / Ctrl+K) ──────────────────── */
  const pal = $("#palette"), pIn = $("#palette-in"), pList = $("#palette-list");
  const actions = [
    ...SECTIONS.map((s) => ({ label: `Go to ${LABEL(s)}`, hint: "navigate", run: () => go(s) })),
    { label: "Go to top", hint: "navigate", run: () => go("top") },
    ...THEMES.map((t) => ({ label: `Theme: ${t}`, hint: "theme", run: () => setTheme(t) })),
    { label: "Copy email address", hint: "contact", run: copyEmail },
    ...D.socials.map((s) => ({ label: `Open ${s.label}`, hint: "link", run: () => window.open(s.url, "_blank", "noopener") })),
    ...D.projects.map((p) => ({ label: `Project: ${p.title}`, hint: "project", run: () => { filterProjects("All"); go("projects"); } })),
    { label: "Open terminal", hint: "fun", run: () => { go("terminal"); setTimeout(() => tIn.focus({ preventScroll: true }), 500); } },
    { label: "Party mode 🎉", hint: "fun", run: () => party() },
  ];
  let shown = [], sel = 0;
  function renderPalette() {
    const q = pIn.value.toLowerCase().trim();
    shown = actions.filter((a) => q.split(/\s+/).every((w) => a.label.toLowerCase().includes(w) || a.hint.includes(w)));
    sel = Math.min(sel, Math.max(0, shown.length - 1));
    pList.innerHTML = shown.length
      ? shown.map((a, i) => `<li class="${i === sel ? "sel" : ""}" data-i="${i}">${esc(a.label)}<small>${esc(a.hint)}</small></li>`).join("")
      : `<li class="muted">No matches</li>`;
    pList.querySelector(".sel")?.scrollIntoView({ block: "nearest" });
  }
  function openPalette() { pal.hidden = false; pIn.value = ""; sel = 0; renderPalette(); pIn.focus(); }
  function closePalette() { pal.hidden = true; }
  function choose(i) { const a = shown[i]; if (!a) return; closePalette(); a.run(); }
  $("#open-palette").addEventListener("click", openPalette);
  pIn.addEventListener("input", () => { sel = 0; renderPalette(); });
  pIn.addEventListener("keydown", (e) => {
    if (e.key === "ArrowDown") { sel = (sel + 1) % Math.max(1, shown.length); renderPalette(); e.preventDefault(); }
    else if (e.key === "ArrowUp") { sel = (sel - 1 + shown.length) % Math.max(1, shown.length); renderPalette(); e.preventDefault(); }
    else if (e.key === "Enter") choose(sel);
  });
  pList.addEventListener("click", (e) => { const li = e.target.closest("li[data-i]"); if (li) choose(+li.dataset.i); });
  pal.addEventListener("click", (e) => { if (e.target === pal) closePalette(); });

  addEventListener("keydown", (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); pal.hidden ? openPalette() : closePalette(); }
    else if (e.key === "Escape" && !pal.hidden) closePalette();
  });

  // Konami code easter egg
  const KONAMI = ["ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown", "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight", "b", "a"];
  let kPos = 0;
  addEventListener("keydown", (e) => {
    kPos = e.key === KONAMI[kPos] ? kPos + 1 : e.key === KONAMI[0] ? 1 : 0;
    if (kPos === KONAMI.length) { kPos = 0; party(); toast("You found the secret ✦"); }
  });
})();
