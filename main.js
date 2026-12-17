/* =========================================================
   ANURAG PANDEY — main.js
   Works with or without GSAP / Lenis (CDN). If they fail to
   load, the site still renders and stays usable.
   ========================================================= */
(function () {
  "use strict";

  const D = window.SITE_DATA;
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));
  const hasGSAP = typeof window.gsap !== "undefined";
  const hasST = hasGSAP && typeof window.ScrollTrigger !== "undefined";
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const projBySlug = Object.fromEntries(D.projects.map((p) => [p.slug, p]));
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  if (hasST) gsap.registerPlugin(ScrollTrigger);
  const idleTweens = [];
  if (!hasGSAP || reduce) document.body.classList.add("no-gsap");
  $("#year").textContent = new Date().getFullYear();

  /* ------------------------------------------------------------
     RENDER: expertise
  ------------------------------------------------------------ */
  const ICONS = {
    perf: '<svg viewBox="0 0 60 60" fill="none"><defs><linearGradient id="gi1" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#5EEAD4"/><stop offset="1" stop-color="#FF8A3D"/></linearGradient></defs><circle cx="30" cy="30" r="26" stroke="url(#gi1)" stroke-width="2"/><circle cx="30" cy="30" r="16" stroke="url(#gi1)" stroke-width="2" opacity=".6"/><circle cx="30" cy="30" r="5" fill="url(#gi1)"/><path d="M30 30 L52 8" stroke="#fff" stroke-width="2"/></svg>',
    growth: '<svg viewBox="0 0 60 60" fill="none"><defs><linearGradient id="gi2" x1="0" y1="1" x2="1" y2="0"><stop stop-color="#C6F432"/><stop offset="1" stop-color="#C6F432"/></linearGradient></defs><path d="M6 48 L22 32 L32 40 L54 14" stroke="url(#gi2)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path d="M40 14 H54 V28" stroke="url(#gi2)" stroke-width="3" stroke-linecap="round"/><path d="M6 54 H54" stroke="#fff" opacity=".25"/></svg>',
    social: '<svg viewBox="0 0 60 60" fill="none"><defs><linearGradient id="gi3"><stop stop-color="#FF8A3D"/><stop offset="1" stop-color="#FFC14D"/></linearGradient></defs><circle cx="14" cy="30" r="7" stroke="url(#gi3)" stroke-width="2.5"/><circle cx="44" cy="14" r="7" stroke="url(#gi3)" stroke-width="2.5"/><circle cx="44" cy="46" r="7" stroke="url(#gi3)" stroke-width="2.5"/><path d="M20 27 L38 17 M20 33 L38 43" stroke="#fff" opacity=".6" stroke-width="2"/></svg>',
    brand: '<svg viewBox="0 0 60 60" fill="none"><defs><linearGradient id="gi4" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#FFC14D"/><stop offset="1" stop-color="#C6F432"/></linearGradient></defs><path d="M30 4 L54 18 V42 L30 56 L6 42 V18 Z" stroke="url(#gi4)" stroke-width="2.5"/><path d="M30 4 V56 M6 18 L54 42 M54 18 L6 42" stroke="#fff" opacity=".18"/><circle cx="30" cy="30" r="6" fill="url(#gi4)"/></svg>',
    content: '<svg viewBox="0 0 60 60" fill="none"><defs><linearGradient id="gi5"><stop stop-color="#5EEAD4"/><stop offset="1" stop-color="#C6F432"/></linearGradient></defs><rect x="6" y="8" width="34" height="44" rx="6" stroke="url(#gi5)" stroke-width="2.5"/><rect x="20" y="16" width="34" height="38" rx="6" fill="#131311" stroke="url(#gi5)" stroke-width="2.5"/><path d="M27 28 H47 M27 36 H43 M27 44 H38" stroke="#fff" opacity=".55" stroke-width="2" stroke-linecap="round"/></svg>',
    ecom: '<svg viewBox="0 0 60 60" fill="none"><defs><linearGradient id="gi6" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#C6F432"/><stop offset="1" stop-color="#5EEAD4"/></linearGradient></defs><path d="M8 20 H52 L48 52 H12 Z" stroke="url(#gi6)" stroke-width="2.5" stroke-linejoin="round"/><path d="M21 26 V16 a9 9 0 0 1 18 0 V26" stroke="#fff" opacity=".6" stroke-width="2.5"/></svg>'
  };

  $("#xpGrid").innerHTML = D.expertise.map((x) => `
    <article class="xp tilt reveal" data-tilt-max="5" data-go="${esc(x.link)}" tabindex="0" role="button" aria-label="${esc(x.title)} — see proof: ${esc(x.proof)}">
      <div class="xp__top"><span class="xp__no">${x.no}</span><span class="xp__icon">${ICONS[x.icon] || ""}</span></div>
      <h3>${esc(x.title)}</h3>
      <p>${esc(x.body)}</p>
      <div class="xp__tags">${x.tags.map((t) => `<span>${esc(t)}</span>`).join("")}</div>
      <div class="xp__proof"><span>${esc(x.proof)} →</span><em>Proof</em></div>
    </article>`).join("");

  /* ------------------------------------------------------------
     RENDER: work cards
  ------------------------------------------------------------ */
  $("#workTrack").innerHTML = D.projects.map((p) => `
    <article class="pcard tilt" data-tilt-max="4" data-case="${p.slug}" data-cursor="Open" style="--acc:${p.accent}" tabindex="0" role="button" aria-label="Open ${esc(p.name)} case study">
      <div class="pcard__media">
        ${p.cover ? `<img src="${p.cover}" alt="" loading="lazy" decoding="async" />` : `<div class="pcard__glyph"><i></i><b>${esc(p.glyph || p.name[0])}</b></div>`}
      </div>
      <div class="pcard__sheen"></div>
      <div class="pcard__top"><span class="pcard__idx">${p.index} / 0${D.projects.length}</span><span class="pcard__kind">${esc(p.kind)}</span></div>
      <div class="pcard__body">
        <span class="pcard__period">${esc(p.period)} · ${esc(p.role.split("/")[0].trim())}</span>
        <h3>${esc(p.name)}</h3>
        <p>${esc(p.description)}</p>
        <div class="pcard__hl">${p.highlights.slice(0, 3).map((h) => `<div><b>${esc(h.v)}</b><span>${esc(h.l)}</span></div>`).join("")}</div>
      </div>
      <span class="pcard__open" aria-hidden="true">↗</span>
    </article>`).join("") + `
    <article class="pcard pcard--end">
      <span class="mono dim">Next chapter</span>
      <h3>Your brand <span class="holo-text">could be here.</span></h3>
      <p>Open for full-time roles, part-time and freelance growth work.</p>
      <a href="#contact" class="btn btn--holo magnetic">Start a conversation <span class="arr">↘</span></a>
    </article>`;

  /* ------------------------------------------------------------
     RENDER: archive
  ------------------------------------------------------------ */
  const masonry = $("#masonry");
  masonry.innerHTML = D.creatives.map((c, i) => `
    <figure class="cr tilt reveal" data-tilt-max="4" data-i="${i}" data-cats="${esc(c.cats.join("|"))}" data-cursor="Open" tabindex="0" role="button" aria-label="${esc(c.title)} — view details">
      <img src="${c.src}" alt="${esc(c.title)} — ${esc(c.brand)}" width="${c.w}" height="${c.h}" loading="lazy" decoding="async" />
      <div class="cr__holo"></div>
      <figcaption class="cr__info"><span class="mono">${esc(c.brand)}</span><h3>${esc(c.title)}</h3></figcaption>
    </figure>`).join("");

  const filters = $("#filters");
  const cats = ["All", ...D.categories];
  filters.innerHTML = cats.map((c, i) => {
    const n = c === "All" ? D.creatives.length : D.creatives.filter((x) => x.cats.includes(c)).length;
    return `<button role="tab" aria-selected="${i === 0}" data-f="${esc(c)}">${esc(c)}<sup>${n}</sup></button>`;
  }).join("");
  let visibleCreatives = D.creatives.map((_, i) => i);
  filters.addEventListener("click", (e) => {
    const b = e.target.closest("button"); if (!b) return;
    $$("button", filters).forEach((x) => x.setAttribute("aria-selected", x === b));
    const f = b.dataset.f;
    visibleCreatives = [];
    $$(".cr", masonry).forEach((el) => {
      const show = f === "All" || el.dataset.cats.split("|").includes(f);
      el.classList.toggle("hidden", !show);
      if (show) { visibleCreatives.push(+el.dataset.i); el.classList.add("in"); }
    });
    if (hasGSAP && !reduce) gsap.fromTo($$(".cr:not(.hidden)", masonry), { opacity: 0, y: 30, scale: .96 }, { opacity: 1, y: 0, scale: 1, duration: .6, stagger: .05, ease: "power3.out", clearProps: "transform" });
    refreshST();
  });

  /* ------------------------------------------------------------
     RENDER: timeline
  ------------------------------------------------------------ */
  $("#timeline").insertAdjacentHTML("beforeend", D.experience.map((r) => `
    <div class="role">
      <div class="role__when"><span class="mono">${esc(r.period)}</span>${r.current ? '<span class="now mono">Now</span>' : ""}</div>
      <span class="role__dot" aria-hidden="true"></span>
      <div class="role__card tilt" data-tilt-max="2.5">
        <h3>${esc(r.company)}</h3>
        <h4>${esc(r.title)}</h4>
        <ul>${r.points.map((p) => `<li>${esc(p)}</li>`).join("")}</ul>
        ${r.project ? `<button class="role__link" data-case="${r.project}">Open case study ↗</button>` : ""}
      </div>
    </div>`).join(""));

  /* ------------------------------------------------------------
     RENDER: lab
  ------------------------------------------------------------ */
  $("#labGrid").innerHTML = D.experiments.map((e) => `
    <article class="exp tilt reveal" data-tilt-max="4" data-no="${e.no}">
      <div class="exp__head mono"><span>Experiment ${e.no}</span><b>● Logged</b></div>
      <h3>${esc(e.title)}</h3>
      <p>${esc(e.subject)} ${e.project ? `<button class="role__link" data-case="${e.project}" style="margin:0 0 0 6px">${esc(projBySlug[e.project].name)} ↗</button>` : ""}</p>
      <div class="exp__explore">${e.explore.map((x) => `<span>${esc(x)}</span>`).join("")}</div>
      <div class="exp__lesson"><span class="mono">The lesson</span><q>${esc(e.lesson)}</q></div>
    </article>`).join("");

  /* ------------------------------------------------------------
     TOOLKIT — 3D tag sphere (CSS 3D, JS-driven)
  ------------------------------------------------------------ */
  (function sphere() {
    const stage = $("#sphereStage"), root = $("#sphere");
    const tools = D.tools;
    const btns = tools.map((t, i) => {
      const b = document.createElement("button");
      b.textContent = t.name; b.style.setProperty("--tc", t.color); b.dataset.i = i;
      root.appendChild(b); return b;
    });
    const N = tools.length;
    const pts = tools.map((_, i) => {
      const y = 1 - (i / (N - 1)) * 2, r = Math.sqrt(1 - y * y), th = Math.PI * (3 - Math.sqrt(5)) * i;
      return [Math.cos(th) * r, y, Math.sin(th) * r];
    });
    let R = 200, ax = 0.25, ay = 0, vx = 0.0025, vy = 0.004, drag = false, lx = 0, ly = 0, running = false;
    const size = () => { R = Math.min(stage.clientWidth, stage.clientHeight) * 0.36; };
    size(); window.addEventListener("resize", size);

    const show = (i) => {
      const t = tools[i];
      $("#tdCat").textContent = t.cat; $("#tdName").textContent = t.name; $("#tdDesc").textContent = t.desc;
      $("#tdUsed").innerHTML = t.used.map((u) => `<li>${esc(u)}</li>`).join("");
      btns.forEach((b) => b.classList.toggle("active", +b.dataset.i === i));
    };
    show(0);
    root.addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) show(+b.dataset.i); });
    root.addEventListener("mouseover", (e) => { const b = e.target.closest("button"); if (b && finePointer) show(+b.dataset.i); });

    stage.addEventListener("pointerdown", (e) => { drag = true; lx = e.clientX; ly = e.clientY; });
    window.addEventListener("pointerup", () => (drag = false));
    window.addEventListener("pointermove", (e) => {
      if (!drag) return;
      vy = (e.clientX - lx) * 0.0006; vx = -(e.clientY - ly) * 0.0006; lx = e.clientX; ly = e.clientY;
    });

    function frame() {
      if (!running) return;
      ay += vy; ax += vx;
      if (!drag) { vy += (0.004 - vy) * 0.02; vx += (0.0015 - vx) * 0.02; }
      const cx = Math.cos(ax), sx = Math.sin(ax), cy = Math.cos(ay), sy = Math.sin(ay);
      for (let i = 0; i < N; i++) {
        let [x, y, z] = pts[i];
        let x1 = x * cy + z * sy, z1 = -x * sy + z * cy;
        let y1 = y * cx - z1 * sx, z2 = y * sx + z1 * cx;
        const s = (z2 + 2) / 3;
        const b = btns[i];
        b.style.transform = `translate(-50%,-50%) translate3d(${x1 * R}px,${y1 * R}px,${z2 * R}px) scale(${0.7 + s * 0.4})`;
        b.style.opacity = 0.25 + s * 0.75;
        b.style.zIndex = Math.round(s * 100);
      }
      requestAnimationFrame(frame);
    }
    new IntersectionObserver(([en]) => {
      const was = running; running = en.isIntersecting;
      if (running && !was) requestAnimationFrame(frame);
    }).observe(stage);
  })();

  /* ------------------------------------------------------------
     SMOOTH SCROLL (Lenis)
  ------------------------------------------------------------ */
  let lenis = null;
  if (typeof window.Lenis !== "undefined" && !reduce) {
    lenis = new Lenis({ duration: 1.15, smoothWheel: true, wheelMultiplier: 1 });
    if (hasST) {
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add((t) => lenis.raf(t * 1000));
      gsap.ticker.lagSmoothing(0);
    } else {
      const raf = (t) => { lenis.raf(t); requestAnimationFrame(raf); };
      requestAnimationFrame(raf);
    }
  }
  const scrollTo = (target) => {
    const el = typeof target === "string" ? $(target) : target;
    if (!el) return;
    if (lenis) lenis.scrollTo(el, { offset: -10, duration: 1.4 });
    else el.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
  };
  function refreshST() { if (hasST) requestAnimationFrame(() => ScrollTrigger.refresh()); }

  document.addEventListener("click", (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const id = a.getAttribute("href");
    if (id.length < 2) return;
    e.preventDefault();
    closeMenu();
    scrollTo(id === "#top" ? document.body : id);
  });

  /* ------------------------------------------------------------
     NAV: hide on scroll, active link, progress, burger
  ------------------------------------------------------------ */
  const nav = $("#nav"), prog = $("#scrollProgress");
  let lastY = 0, docH = 1;
  const measureDoc = () => { docH = Math.max(1, document.documentElement.scrollHeight - innerHeight); };
  measureDoc(); window.addEventListener("resize", measureDoc); window.addEventListener("load", measureDoc);
  if (hasST) ScrollTrigger.addEventListener("refresh", measureDoc);

  // ONE scroll handler, throttled to one run per animation frame (no layout thrash)
  const scrollJobs = [];
  let scrollQueued = false;
  function runScrollJobs() { scrollQueued = false; for (const job of scrollJobs) job(); }
  window.addEventListener("scroll", () => { if (!scrollQueued) { scrollQueued = true; requestAnimationFrame(runScrollJobs); } }, { passive: true });

  scrollJobs.push(() => {
    const y = window.scrollY;
    prog.style.transform = `scaleX(${Math.min(1, y / docH)})`;
    if (!document.body.classList.contains("menu-open")) nav.classList.toggle("hide", y > lastY && y > 300);
    lastY = y;
  });

  const navLinks = $$(".nav__links a");
  const secObs = new IntersectionObserver((ents) => {
    ents.forEach((en) => {
      if (en.isIntersecting) navLinks.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + en.target.id));
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  ["about", "work", "numbers", "archive", "experience", "lab"].forEach((id) => { const s = document.getElementById(id); if (s) secObs.observe(s); });

  const burger = $("#burger"), menu = $("#menu");
  function closeMenu() {
    menu.classList.remove("open"); burger.setAttribute("aria-expanded", "false"); menu.setAttribute("aria-hidden", "true");
    document.body.classList.remove("menu-open"); if (lenis) lenis.start();
  }
  burger.addEventListener("click", () => {
    const open = !menu.classList.contains("open");
    if (!open) return closeMenu();
    menu.classList.add("open"); burger.setAttribute("aria-expanded", "true"); menu.setAttribute("aria-hidden", "false");
    document.body.classList.add("menu-open"); if (lenis) lenis.stop();
  });

  /* ------------------------------------------------------------
     CURSOR + MAGNETIC + TILT
  ------------------------------------------------------------ */
  if (finePointer) {
    const cur = $("#cursor"), dot = $("#cursorDot"), lab = $("#cursorLabel");
    let mx = innerWidth / 2, my = innerHeight / 2, cx = mx, cy = my, cursorIdle = true;
    function cursorLoop() {
      cx += (mx - cx) * 0.2; cy += (my - cy) * 0.2;
      cur.style.transform = `translate3d(${cx}px,${cy}px,0)`;
      dot.style.transform = `translate3d(${mx}px,${my}px,0)`;
      // stop the loop once the ring has caught up — no work while the mouse is still
      if (Math.abs(mx - cx) < 0.1 && Math.abs(my - cy) < 0.1) { cursorIdle = true; return; }
      requestAnimationFrame(cursorLoop);
    }
    document.addEventListener("pointerover", (e) => {
      const l = e.target.closest("[data-cursor]");
      const h = e.target.closest("a, button, .xp, input, textarea, select");
      cur.classList.toggle("label", !!l);
      cur.classList.toggle("hover", !l && !!h);
      lab.textContent = l ? l.dataset.cursor : "";
    });

    // ONE pointermove listener; the work (magnetic + tilt) runs at most once per frame
    let lastEvt = null, ptrQueued = false, magEl = null, tiltEl = null;
    window.addEventListener("pointermove", (e) => {
      mx = e.clientX; my = e.clientY; lastEvt = e;
      if (cursorIdle) { cursorIdle = false; requestAnimationFrame(cursorLoop); }
      if (!ptrQueued) { ptrQueued = true; requestAnimationFrame(pointerFrame); }
    }, { passive: true });

    function pointerFrame() {
      ptrQueued = false;
      const e = lastEvt; if (!e || !e.target || !e.target.closest) return;

      // magnetic buttons (gentle)
      const m = e.target.closest(".magnetic");
      if (magEl && magEl !== m) { magEl.style.transform = ""; }
      magEl = m;
      if (m) {
        const r = m.getBoundingClientRect();
        m.style.transform = `translate3d(${(e.clientX - (r.left + r.width / 2)) * 0.12}px, ${(e.clientY - (r.top + r.height / 2)) * 0.16}px, 0)`;
      }

      // 3D tilt
      const t = e.target.closest(".tilt");
      if (tiltEl && tiltEl !== t) resetTilt(tiltEl);
      tiltEl = t;
      if (!t) return;
      const r = t.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
      const max = +(t.dataset.tiltMax || 5);
      t.classList.add("tilting");
      t.style.transform = `perspective(1100px) rotateX(${((0.5 - py) * max).toFixed(2)}deg) rotateY(${((px - 0.5) * max).toFixed(2)}deg)`;
      const st = t.style, fx = (px * 100).toFixed(1) + "%", fy = (py * 100).toFixed(1) + "%";
      st.setProperty("--mx", fx); st.setProperty("--my", fy); st.setProperty("--fx", fx); st.setProperty("--fy", fy);
      st.setProperty("--px", (px - 0.5).toFixed(3)); st.setProperty("--py", (py - 0.5).toFixed(3));
    }
    document.addEventListener("pointerleave", () => { if (tiltEl) resetTilt(tiltEl); tiltEl = null; });
    function resetTilt(el) { el.classList.remove("tilting"); el.style.transform = ""; el.style.setProperty("--px", 0); el.style.setProperty("--py", 0); }
  }

  // id card: gyro on phones
  if (!finePointer && window.DeviceOrientationEvent) {
    const card = $("#idCard");
    window.addEventListener("deviceorientation", (e) => {
      if (e.gamma == null) return;
      const gx = Math.max(-20, Math.min(20, e.gamma)), gy = Math.max(-20, Math.min(20, e.beta - 40));
      card.style.transform = `perspective(1000px) rotateY(${gx * 0.6}deg) rotateX(${-gy * 0.4}deg)`;
      card.style.setProperty("--fx", 50 + gx * 2 + "%"); card.style.setProperty("--fy", 50 + gy * 2 + "%");
      card.style.setProperty("--px", (gx / 40).toFixed(3)); card.style.setProperty("--py", (gy / 40).toFixed(3));
    });
  }

  /* ------------------------------------------------------------
     REVEALS, COUNTERS, IN-VIEW
  ------------------------------------------------------------ */
  const revObs = new IntersectionObserver((ents) => {
    ents.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); revObs.unobserve(en.target); } });
  }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
  $$(".reveal").forEach((el, i) => { el.style.transitionDelay = (i % 3) * 0.08 + "s"; revObs.observe(el); });

  function animateCount(el) {
    const to = parseFloat(el.dataset.to), dec = +(el.dataset.dec || 0), sep = el.dataset.sep;
    const fmt = (v) => { const s = v.toFixed(dec); return sep ? Number(s).toLocaleString("en-IN") : s; };
    if (reduce || to === 0) { el.textContent = fmt(to); return; }
    const dur = 1800, t0 = performance.now();
    (function step(t) {
      const p = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - p, 4);
      el.textContent = fmt(to * e);
      if (p < 1) requestAnimationFrame(step);
    })(t0);
  }
  const cntObs = new IntersectionObserver((ents) => {
    ents.forEach((en) => { if (en.isIntersecting) { animateCount(en.target); cntObs.unobserve(en.target); } });
  }, { threshold: 0.6 });
  $$(".count").forEach((el) => cntObs.observe(el));

  // dashboard: line chart, bars, donut
  const C = 2 * Math.PI * 46;
  const dashObs = new IntersectionObserver((ents) => {
    ents.forEach((en) => {
      if (!en.isIntersecting) return;
      en.target.classList.add("in-view");
      $$(".donut__seg", en.target).forEach((s, i) => {
        const p = +s.dataset.p / 100, o = +s.dataset.o / 100;
        setTimeout(() => { s.style.strokeDasharray = `${Math.max(0, p * C - 1.5)} ${C}`; s.style.strokeDashoffset = `${-o * C}`; }, 150 * i);
      });
      dashObs.unobserve(en.target);
    });
  }, { threshold: 0.3 });
  $$(".kpi, .panel").forEach((el) => dashObs.observe(el));

  // about: word-by-word scrub
  const scrub = $(".scrub-text");
  if (scrub) {
    scrub.innerHTML = scrub.textContent.trim().split(/\s+/).map((w) => `<span class="w">${esc(w)}</span>`).join(" ");
    const words = $$(".w", scrub);
    let lastN = -1, near = false;
    new IntersectionObserver(([en]) => (near = en.isIntersecting), { rootMargin: "20% 0px" }).observe(scrub);
    const update = () => {
      if (!near) return;
      const r = scrub.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (innerHeight * 0.85 - r.top) / (r.height + innerHeight * 0.35)));
      const n = Math.round(p * words.length);
      if (n === lastN) return; // only touch the DOM when something changes
      const lo = Math.min(n, lastN < 0 ? 0 : lastN), hi = Math.max(n, lastN < 0 ? words.length : lastN);
      for (let i = lo; i < hi; i++) words[i].classList.toggle("on", i < n);
      lastN = n;
    };
    if (reduce) words.forEach((w) => w.classList.add("on"));
    else { scrollJobs.push(update); near = true; update(); }
  }

  // timeline rail — read everything first, then write (no forced layouts)
  const tl = $("#timeline"), rail = $("#railFill"), roles = $$(".role", tl);
  let tlNear = false;
  new IntersectionObserver(([en]) => (tlNear = en.isIntersecting), { rootMargin: "30% 0px" }).observe(tl);
  function tlUpdate() {
    if (!tlNear) return;
    const vh = innerHeight * 0.6;
    const r = tl.getBoundingClientRect();
    const tops = roles.map((ro) => ro.getBoundingClientRect().top);
    const p = Math.min(1, Math.max(0, (vh - r.top) / r.height));
    rail.style.transform = `scaleY(${p.toFixed(4)})`;
    roles.forEach((ro, i) => ro.classList.toggle("lit", tops[i] < vh));
  }
  scrollJobs.push(tlUpdate);

  /* ------------------------------------------------------------
     HORIZONTAL WORK SCROLL
  ------------------------------------------------------------ */
  const track = $("#workTrack");
  if (hasST && !reduce) {
    const mm = gsap.matchMedia();
    mm.add("(min-width: 861px)", () => {
      const dist = () => Math.max(0, track.scrollWidth - innerWidth);
      const tween = gsap.to(track, {
        x: () => -dist(), ease: "none",
        scrollTrigger: { trigger: "#work", pin: "#workPin", scrub: 1, start: "top top", end: () => "+=" + dist(), invalidateOnRefresh: true, anticipatePin: 1 }
      });
      // inner parallax on card media while the track moves
      $$(".pcard__media", track).forEach((m) => {
        gsap.fromTo(m, { xPercent: -7 }, {
          xPercent: 7, ease: "none",
          scrollTrigger: { trigger: m.parentElement, containerAnimation: tween, start: "left right", end: "right left", scrub: true }
        });
      });
      return () => tween.scrollTrigger && tween.scrollTrigger.kill();
    });
  } else if (innerWidth > 860) {
    track.style.width = "100%"; track.style.overflowX = "auto"; track.style.paddingBottom = "20px";
  }

  /* ------------------------------------------------------------
     PARALLAX bits (GSAP)
  ------------------------------------------------------------ */
  if (hasST && !reduce) {
    const pm = gsap.matchMedia();
    pm.add("(min-width: 961px)", () => {
      gsap.to(".hero__left", { yPercent: 22, opacity: 0.15, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });
      // portrait: card tips back in 3D and drifts away as you scroll
      gsap.to("#idWrap", { y: 140, rotateX: 26, rotateY: -18, scale: 0.84, transformPerspective: 1200, ease: "none",
        scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: 1 } });
    });
    pm.add("(max-width: 960px)", () => {
      gsap.fromTo("#idWrap", { rotateX: 0 }, { rotateX: 22, rotateY: -10, scale: 0.9, y: 40, transformPerspective: 1000, ease: "none",
        scrollTrigger: { trigger: "#idWrap", start: "center 55%", end: "bottom top", scrub: 1 } });
    });
    // photo inside the card: parallax while scrolling
    gsap.to("#idKB", { y: 34, ease: "none", scrollTrigger: { trigger: "#idWrap", start: "top 40%", end: "bottom top", scrub: true } });
    gsap.to(".hero__aura", { yPercent: 30, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });

    // more scroll motion through the page
    gsap.from(".stat", { y: 80, rotateX: -30, opacity: 0, transformPerspective: 900, stagger: 0.1, duration: 1.1, ease: "power3.out", clearProps: "transform",
      scrollTrigger: { trigger: ".stats", start: "top 85%" } });
    gsap.from(".kpi", { y: 60, scale: 0.9, opacity: 0, stagger: 0.08, duration: 0.9, ease: "back.out(1.4)", clearProps: "transform",
      scrollTrigger: { trigger: ".dash", start: "top 85%" } });
    gsap.fromTo("#dashShot", { rotateX: 28, y: 60, scale: 0.92, transformPerspective: 1200 }, { rotateX: 0, y: 0, scale: 1, ease: "none",
      scrollTrigger: { trigger: "#dashShot", start: "top bottom", end: "center 60%", scrub: 1 } });
    $$(".role__card").forEach((c) => gsap.from(c, { x: 70, opacity: 0, rotateY: -14, transformPerspective: 1000, duration: 1, ease: "power3.out", clearProps: "transform",
      scrollTrigger: { trigger: c, start: "top 86%" } }));
    gsap.from(".about__quote", { x: -60, opacity: 0, duration: 1.1, ease: "power3.out", scrollTrigger: { trigger: ".about__quote", start: "top 85%" } });
    gsap.from(".clink", { x: 50, opacity: 0, stagger: 0.08, duration: 0.8, ease: "power3.out", scrollTrigger: { trigger: ".contact__links", start: "top 85%" } });
    gsap.from(".sphere-stage", { scale: 0.6, opacity: 0, duration: 1.4, ease: "expo.out", scrollTrigger: { trigger: ".sphere-stage", start: "top 80%" } });
    gsap.from(".footer__big", { xPercent: 12, ease: "none", scrollTrigger: { trigger: ".footer", start: "top bottom", end: "bottom bottom", scrub: true } });
    $$(".sec-title").forEach((t) => {
      gsap.from(t, { y: 60, opacity: 0, rotateX: -35, transformOrigin: "50% 100%", duration: 1.1, ease: "power3.out", scrollTrigger: { trigger: t, start: "top 88%" } });
    });
    gsap.from(".contact__title .line__in", { yPercent: 110, duration: 1.1, stagger: 0.12, ease: "power4.out", scrollTrigger: { trigger: ".contact__title", start: "top 85%" } });
  }

  /* ------------------------------------------------------------
     CASE STUDY MODAL
  ------------------------------------------------------------ */
  const caseModal = $("#caseModal"), casePanel = $("#casePanel");
  casePanel.setAttribute("data-lenis-prevent", "");
  let lastFocus = null;

  function openCase(slug) {
    const p = projBySlug[slug]; if (!p) return;
    lastFocus = document.activeElement;
    casePanel.style.setProperty("--acc", p.accent);
    casePanel.innerHTML = `
      <button class="x-btn" data-close aria-label="Close">✕</button>
      <header class="case__hero">
        <span class="mono">${esc(p.kind)} · ${esc(p.period)}</span>
        <h2 id="caseTitle">${esc(p.name)}</h2>
        <p>${esc(p.description)}</p>
        <div class="case__meta"><span>${esc(p.role)}</span>${p.url ? `<a href="${p.url}" target="_blank" rel="noopener">Visit ${esc(p.url.replace(/^https?:\/\//, ""))} ↗</a>` : ""}</div>
      </header>
      <div class="case__hl">${p.highlights.map((h) => `<div><b>${esc(h.v)}</b><span>${esc(h.l)}</span></div>`).join("")}</div>
      <div class="case__body">
        <div>${p.sections.map((s) => `<section class="case__sec"><h3>${esc(s.t)}</h3>${s.b ? `<p>${esc(s.b)}</p>` : ""}${s.l ? `<ul>${s.l.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}</section>`).join("")}</div>
        <aside class="case__aside">
          <span class="mono label">Scope</span><ul class="chips">${p.scope.map((s) => `<li>${esc(s)}</li>`).join("")}</ul>
          <span class="mono label">Tools</span><ul class="chips">${p.tools.map((s) => `<li>${esc(s)}</li>`).join("")}</ul>
          ${p.milestone ? `<figure class="case__milestone" data-img="${p.milestone.image}"><img src="${p.milestone.image}" alt="${esc(p.milestone.label)}" loading="lazy" decoding="async"/><figcaption><b>${esc(p.milestone.label)}</b><br>${esc(p.milestone.detail)}</figcaption></figure>` : ""}
        </aside>
      </div>
      ${p.gallery.length ? `<div class="case__gallery">${p.gallery.map((g) => `<figure data-img="${g.src}"><img src="${g.src}" alt="${esc(g.c)}" loading="lazy" decoding="async"/><figcaption>${esc(g.c)}</figcaption></figure>`).join("")}</div>` : ""}
    `;
    caseModal.hidden = false; casePanel.scrollTop = 0;
    lockScroll(true);
    $(".x-btn", casePanel).focus();
  }
  function closeCase() { caseModal.hidden = true; lockScroll(false); if (lastFocus) lastFocus.focus(); }
  function lockScroll(on) {
    const anyOpen = !caseModal.hidden || !lightbox.hidden;
    document.body.classList.toggle("modal-open", on || anyOpen);
    if (lenis) (on || anyOpen) ? lenis.stop() : lenis.start();
  }

  /* ------------------------------------------------------------
     LIGHTBOX (creative details / plain image)
  ------------------------------------------------------------ */
  const lightbox = $("#lightbox"), lbPanel = $("#lbPanel");
  lbPanel.setAttribute("data-lenis-prevent", "");
  let lbIndex = -1;

  function openCreative(i) {
    const c = D.creatives[i]; lbIndex = i;
    lbPanel.classList.remove("img-only");
    lbPanel.innerHTML = `
      <button class="x-btn" data-close aria-label="Close">✕</button>
      <div class="lb__img"><img src="${c.src}" alt="${esc(c.title)}"/></div>
      <div class="lb__info">
        <span class="mono">${esc(c.brand)} · ${esc(c.format)}</span>
        <h3>${esc(c.title)}</h3>
        <dl>
          <div><dt>Objective</dt><dd>${esc(c.objective)}</dd></div>
          <div><dt>Concept</dt><dd>${esc(c.concept)}</dd></div>
          <div><dt>My contribution</dt><dd>${esc(c.role)}</dd></div>
        </dl>
        <div class="lb__think"><span class="mono">Creative thinking</span><ol>${c.thinking.map((t) => `<li>${esc(t)}</li>`).join("")}</ol></div>
        <div class="lb__nav">
          <button data-lb="-1">← Prev</button>
          ${c.project ? `<button data-case="${c.project}">Case study ↗</button>` : ""}
          <button data-lb="1">Next →</button>
        </div>
      </div>`;
    showLB();
  }
  function openImage(src, alt) {
    lbIndex = -1;
    lbPanel.classList.add("img-only");
    lbPanel.innerHTML = `<button class="x-btn" data-close aria-label="Close">✕</button><div class="lb__img"><img src="${src}" alt="${esc(alt || "")}"/></div>`;
    showLB();
  }
  function showLB() { if (lightbox.hidden) lastFocus = document.activeElement; lightbox.hidden = false; lockScroll(true); $(".x-btn", lbPanel).focus(); }
  function closeLB() { lightbox.hidden = true; lockScroll(false); if (caseModal.hidden && lastFocus) lastFocus.focus(); }
  function stepLB(d) {
    if (lbIndex < 0) return;
    const pos = visibleCreatives.indexOf(lbIndex);
    const n = visibleCreatives.length;
    openCreative(visibleCreatives[((pos < 0 ? 0 : pos) + d + n) % n]);
  }

  /* ------------------------------------------------------------
     GLOBAL CLICK / KEY ROUTING
  ------------------------------------------------------------ */
  document.addEventListener("click", (e) => {
    const t = e.target;
    if (t.closest("[data-close]")) { if (!lightbox.hidden) closeLB(); else closeCase(); return; }
    const lb = t.closest("[data-lb]"); if (lb) return stepLB(+lb.dataset.lb);
    const cs = t.closest("[data-case]");
    if (cs) { if (!lightbox.hidden) closeLB(); return openCase(cs.dataset.case); }
    const go = t.closest("[data-go]");
    if (go) { const v = go.dataset.go; return v.startsWith("#") ? scrollTo(v) : openCase(v); }
    const cr = t.closest(".cr"); if (cr) return openCreative(+cr.dataset.i);
    const im = t.closest("[data-img]"); if (im) return openImage(im.dataset.img, im.querySelector("img")?.alt);
    const oi = t.closest("[data-open-img]"); if (oi) return openImage(oi.dataset.openImg, "Flipkart Gold Seller certificate");
    if (t.closest("#dashShot")) return openImage($("#dashShot img").src, $("#dashShot img").alt);
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") { if (!lightbox.hidden) closeLB(); else if (!caseModal.hidden) closeCase(); else closeMenu(); }
    if (!lightbox.hidden && lbIndex >= 0 && (e.key === "ArrowRight" || e.key === "ArrowLeft")) stepLB(e.key === "ArrowRight" ? 1 : -1);
    if ((e.key === "Enter" || e.key === " ") && e.target.matches('[role="button"]')) { e.preventDefault(); e.target.click(); }
  });

  /* ------------------------------------------------------------
     CONTACT FORM → mailto (no backend needed on GitHub Pages)
  ------------------------------------------------------------ */
  $("#contactForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const f = e.target; let ok = true;
    ["name", "email", "message"].forEach((n) => {
      const el = f.elements[n]; const bad = !el.value.trim() || (n === "email" && !/^\S+@\S+\.\S+$/.test(el.value));
      el.classList.toggle("invalid", bad); if (bad) ok = false;
    });
    const note = $("#formNote");
    if (!ok) { note.textContent = "Please fill in your name, a valid email and a message."; return; }
    const subject = `${f.elements.topic.value} — from ${f.elements.name.value.trim()}`;
    const body = `${f.elements.message.value.trim()}\n\n— ${f.elements.name.value.trim()}\n${f.elements.email.value.trim()}`;
    window.location.href = `mailto:pandeyanurag70@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    note.textContent = "Your email app should open now. If it doesn't, write to pandeyanurag70@gmail.com.";
  });

  /* ------------------------------------------------------------
     HERO WORD CYCLE
  ------------------------------------------------------------ */
  const words = ["Build.", "Break.", "Learn.", "Rebuild."];
  let wi = 0; const cw = $("#cycleWord");
  setInterval(() => {
    wi = (wi + 1) % words.length;
    if (hasGSAP && !reduce) {
      gsap.to(cw, { yPercent: -60, opacity: 0, duration: .3, ease: "power2.in", onComplete: () => {
        cw.textContent = words[wi]; gsap.fromTo(cw, { yPercent: 60, opacity: 0 }, { yPercent: 0, opacity: 1, duration: .45, ease: "power3.out" });
      } });
    } else cw.textContent = words[wi];
  }, 2200);

  /* ------------------------------------------------------------
     PRELOADER → HERO INTRO
  ------------------------------------------------------------ */
  const pre = $("#preloader"), cnt = $("#loadCount"), bar = $("#loadBar"), pw = $$(".preloader__words span");
  if (hasGSAP && !reduce) gsap.set(".hero .line__in", { yPercent: 110 });
  let shown = 0, target = 0, loaded = false;
  const imgs = $$("img").filter((i) => i.loading !== "lazy");
  let done = 0;
  const bump = () => { done++; target = Math.min(90, (done / Math.max(1, imgs.length)) * 90); };
  imgs.forEach((i) => (i.complete ? bump() : (i.addEventListener("load", bump), i.addEventListener("error", bump))));
  window.addEventListener("load", () => (loaded = true));
  setTimeout(() => (loaded = true), 4500); // never hang

  (function tick() {
    if (loaded) target = 100;
    shown += (target - shown) * 0.08 + 0.4;
    if (shown > target) shown = target;
    const v = Math.round(shown);
    cnt.textContent = v; bar.style.width = v + "%";
    pw.forEach((w, i) => w.classList.toggle("on", v >= i * 30));
    if (v >= 100) return finishLoad();
    requestAnimationFrame(tick);
  })();

  function finishLoad() {
    setTimeout(() => {
      pre.classList.add("done");
      document.body.classList.remove("is-loading");
      window.dispatchEvent(new Event("portfolio:ready"));
      if (hasGSAP && !reduce) {
        const tl = gsap.timeline({ defaults: { ease: "power4.out" } });
        tl.to(".hero .line__in", { yPercent: 0, duration: 1.2, stagger: 0.1 }, 0.25)
          .from(".hero__eyebrow, .hero__cycle, .hero__statement, .hero__support, .hero__cta", { y: 30, opacity: 0, duration: 0.9, stagger: 0.08 }, 0.5)
          // 1. card flies in from below, flat -> upright
          .from("#idCard", { yPercent: 45, rotateX: 60, rotateY: -28, rotateZ: -10, scale: 0.65, opacity: 0, transformPerspective: 1200,
            duration: 1.7, ease: "expo.out", clearProps: "transform,opacity" }, 0.2)
          .from(".idcard-glow", { opacity: 0, duration: 1.6, ease: "expo.out" }, 0.4)
          // 2. photo wipes open from the bottom
          .fromTo("#idPhoto", { clipPath: "inset(100% 0% 0% 0% round 16px)" }, { clipPath: "inset(0% 0% 0% 0% round 16px)", duration: 1.3, ease: "expo.inOut", clearProps: "clipPath" }, 0.55)
          // 3. image zooms + de-blurs into focus
          .fromTo("#idKB", { scale: 1.7, yPercent: 8, filter: "blur(16px) saturate(0) brightness(1.7)" },
            { scale: 1, yPercent: 0, filter: "blur(0px) saturate(1) brightness(1)", duration: 2, ease: "expo.out", clearProps: "filter" }, 0.7)
          // 4. holographic RGB-split glitch settles
          .fromTo(".idcard__rgb--r", { opacity: 0.9, "--off": "-26px" }, { opacity: 0, "--off": "-5px", duration: 1.1, ease: "power3.out", clearProps: "opacity,--off" }, 1.15)
          .fromTo(".idcard__rgb--c", { opacity: 0.9, "--off": "26px" }, { opacity: 0, "--off": "5px", duration: 1.1, ease: "power3.out", clearProps: "opacity,--off" }, 1.15)
          .from(".idcard__frame i", { scale: 2.4, opacity: 0, duration: 0.7, stagger: 0.06, ease: "back.out(2)" }, 1.4)
          .from(".idcard__head, .idcard__body h2, .idcard__body > .mono, .idcard__meta div, .idcard__barcode", { y: 18, opacity: 0, duration: 0.7, stagger: 0.06, ease: "power3.out" }, 1.2)
          .from(".orbit-badge", { opacity: 0, filter: "blur(10px)", duration: 0.8, stagger: 0.15, ease: "power2.out", clearProps: "filter" }, 1.5)
          .from(".hero__bottom", { opacity: 0, y: 20, duration: 0.8 }, 1.1)
          // idle life: slow Ken Burns on the photo + the card gently floats
          .add(() => {
            idleTweens.push(
              gsap.to("#idKB", { scale: 1.1, xPercent: -2.5, yPercent: -3, duration: 7, ease: "sine.inOut", yoyo: true, repeat: -1 }),
              gsap.to("#idFloat", { y: -12, rotateZ: 0.6, duration: 3.4, ease: "sine.inOut", yoyo: true, repeat: -1 })
            );
            if (!heroVisible) idleTweens.forEach((tw) => tw.pause());
          }, 2.4);
      }
      setTimeout(() => { pre.remove(); refreshST(); }, 1100);
    }, 250);
  }

  window.addEventListener("load", refreshST);

  /* ------------------------------------------------------------
     PERFORMANCE: pause decorative loops that are off-screen
  ------------------------------------------------------------ */
  var heroVisible = true;
  const pauseObs = new IntersectionObserver((ents) => {
    ents.forEach((en) => {
      en.target.classList.toggle("paused", !en.isIntersecting);
      if (en.target.id === "hero") {
        heroVisible = en.isIntersecting;
        idleTweens.forEach((tw) => (heroVisible ? tw.resume() : tw.pause()));
      }
    });
  }, { rootMargin: "100px 0px" });
  $$("#hero, .marquee, .sphere-stage").forEach((el) => pauseObs.observe(el));
})();
