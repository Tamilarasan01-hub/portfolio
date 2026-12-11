/* =========================================================
   Tamilarasan M — Portfolio scripts (vanilla JS)
   ========================================================= */
(() => {
  "use strict";

  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  /* ---------- PROJECT DATA (edit here) ----------
     Add `github` / `demo` URLs only when real ones exist; buttons render automatically. */
  const PROJECTS = {
    alumni: {
      meta: "PROJECT 01 · AI / Generative AI / RAG",
      title: "Alumni Connect Agent",
      problem: "Students often find it hard to reach alumni for mentorship, career guidance and networking, and generic search doesn't surface the right person or advice.",
      solution: "An AI-powered networking and guidance platform where students talk to an intelligent chat agent that connects them with alumni knowledge for mentorship, career guidance and networking.",
      features: ["AI-based alumni interaction", "Retrieval-Augmented Generation", "Context-aware responses", "Vector embedding-based retrieval"],
      impl: "Built in Python with a FastAPI backend and a React front end. Alumni information is stored as vector embeddings in ChromaDB and retrieved with RAG so the LLM-based agent can respond with relevant context. Version-controlled with Git and GitHub.",
      arch: ["React UI", "FastAPI backend", "AI agent (LLM)", "ChromaDB retrieval", "Context-aware response"],
      tags: ["Python", "LLMs", "AI Agents", "RAG", "ChromaDB", "FastAPI", "React", "Git", "GitHub"],
      github: "", demo: ""
    },
    autocore: {
      meta: "PROJECT 02 · Agentic AI / Automation",
      title: "AutoCore — Autonomous Intelligent Automation Engine",
      problem: "Complex tasks need more than a single prompt: they need to be planned, carried out, checked and corrected without constant manual steering.",
      solution: "A goal-driven autonomous AI system that plans, executes, evaluates and refines tasks using LLM-based multi-agent orchestration.",
      features: ["Planner agent", "Executor agent", "Evaluator agent", "Self-correction loop", "Model-agnostic LLM interface", "Interactive Streamlit interface"],
      impl: "Built in Python with FastAPI and a Streamlit interface. A model-agnostic LLM layer lets the system work with Groq and Gemini APIs, with prompt engineering guiding each agent's role.",
      arch: ["Goal input", "Planner agent", "Executor agent", "Evaluator agent", "Self-correction loop"],
      tags: ["Python", "Streamlit", "FastAPI", "Groq / Gemini APIs", "Prompt Engineering"],
      github: "", demo: ""
    },
    crime: {
      meta: "PROJECT 03 · AI / Cybersecurity / Computer Vision",
      title: "AI Digital Crime Investigator",
      problem: "Phishing links, fake screenshots and AI-generated images are increasingly submitted as evidence, and checking them manually is slow and error-prone.",
      solution: "An intelligent cyber threat analysis platform designed to analyze phishing URLs, fake screenshots and AI-generated images submitted as evidence, and explain the findings.",
      features: ["OCR-based content extraction", "Threat analysis", "Cyber risk assessment", "AI-generated explanations", "Reporting portal"],
      impl: "Built with Python and FastAPI behind a React portal. OCR and computer vision process submitted images, the VirusTotal API supports URL threat checks, and LLMs generate readable explanations. Version-controlled with Git and GitHub.",
      arch: ["Evidence upload (URL / image)", "OCR & computer vision", "VirusTotal threat check", "Risk assessment", "LLM explanation & report"],
      tags: ["Python", "FastAPI", "React", "LLMs", "OCR", "Computer Vision", "VirusTotal API", "Git", "GitHub"],
      github: "", demo: ""
    },
    pdf: {
      meta: "PROJECT 04 · Generative AI / RAG",
      title: "AI PDF Assistant",
      problem: "Finding a specific answer inside long PDF documents means reading or keyword-searching through pages of text.",
      solution: "An AI-powered document assistant that lets users upload PDF documents and retrieve answers by asking questions in natural language.",
      features: ["PDF upload", "Document indexing", "Semantic search", "Vector embeddings", "Context-aware question answering"],
      impl: "Built in Python with a Streamlit interface. LangChain orchestrates the RAG pipeline, Sentence Transformers create embeddings stored in ChromaDB, and a local TinyLlama model served through Ollama generates answers. Version-controlled with Git and GitHub.",
      arch: ["PDF upload", "Indexing & embeddings", "ChromaDB semantic search", "Ollama (TinyLlama)", "Contextual answer"],
      tags: ["Python", "Streamlit", "LangChain", "ChromaDB", "Ollama", "TinyLlama", "Sentence Transformers", "RAG", "Git", "GitHub"],
      github: "", demo: ""
    }
  };

  /* ---------- Year ---------- */
  const yearEl = $("#year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- Header: scrolled state, progress bar, back-to-top ---------- */
  const header = $("#siteHeader");
  const bar = $("#scrollBar");
  const toTop = $("#toTop");
  let ticking = false;
  const onScroll = () => {
    const y = window.scrollY;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    header.classList.toggle("is-scrolled", y > 24);
    bar.style.transform = `scaleX(${max > 0 ? Math.min(y / max, 1) : 0})`;
    toTop.classList.toggle("is-show", y > 700);
    ticking = false;
  };
  window.addEventListener("scroll", () => { if (!ticking) { requestAnimationFrame(onScroll); ticking = true; } }, { passive: true });
  onScroll();
  toTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" }));

  /* ---------- Mobile navigation ---------- */
  const toggle = $("#navToggle");
  const menu = $("#navMenu");
  const setMenu = (open) => {
    toggle.setAttribute("aria-expanded", String(open));
    menu.classList.toggle("is-open", open);
    document.body.style.overflow = open ? "hidden" : "";
  };
  toggle.addEventListener("click", () => setMenu(toggle.getAttribute("aria-expanded") !== "true"));
  $$(".nav__link", menu).forEach((a) => a.addEventListener("click", () => setMenu(false)));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });
  window.addEventListener("resize", () => { if (window.innerWidth > 960) setMenu(false); });

  /* ---------- Active-section indicator ---------- */
  const navLinks = $$(".nav__link");
  const sectionIds = navLinks.map((a) => a.getAttribute("href").slice(1));
  const spy = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) {
        const id = en.target.id;
        navLinks.forEach((a) => a.classList.toggle("is-active", a.getAttribute("href") === "#" + id));
      }
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  sectionIds.forEach((id) => { const s = document.getElementById(id); if (s) spy.observe(s); });

  /* ---------- Hero name reveal (split letters) ---------- */
  let idx = 0;
  $$("[data-split]").forEach((el) => {
    const text = el.textContent;
    el.textContent = "";
    el.setAttribute("aria-hidden", "true");
    [...text].forEach((c) => {
      const s = document.createElement("span");
      s.className = "ch"; s.style.setProperty("--i", idx++); s.textContent = c;
      el.appendChild(s);
    });
  });

  /* ---------- Typewriter ---------- */
  const tw = $("#typewriter");
  const phrases = ["Generative AI", "Agentic AI", "Retrieval-Augmented Generation", "Intelligent Automation", "Real-World AI Applications"];
  if (tw && !reduceMotion) {
    let p = 0, c = 0, del = false;
    const tick = () => {
      const word = phrases[p];
      tw.textContent = word.slice(0, c);
      let delay = del ? 35 : 75;
      if (!del && c === word.length) { del = true; delay = 1600; }
      else if (del && c === 0) { del = false; p = (p + 1) % phrases.length; delay = 350; }
      c += del ? -1 : 1;
      setTimeout(tick, delay);
    };
    tick();
  }

  /* ---------- Scroll reveal + counters ---------- */
  const countUp = (el) => {
    const target = +el.dataset.count;
    if (reduceMotion) { el.textContent = target; return; }
    const dur = 1400, t0 = performance.now();
    const step = (t) => {
      const k = Math.min((t - t0) / dur, 1);
      el.textContent = Math.round(target * (1 - Math.pow(1 - k, 3)));
      if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  const revealIO = new IntersectionObserver((entries, obs) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      en.target.classList.add("is-in");
      $$(".count", en.target).forEach(countUp);
      obs.unobserve(en.target);
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
  // stagger siblings
  $$(".reveal").forEach((el) => {
    const sibs = el.parentElement ? [...el.parentElement.children].filter((c) => c.classList.contains("reveal")) : [];
    el.style.setProperty("--d", Math.min(sibs.indexOf(el), 4) * 0.09 + "s");
    revealIO.observe(el);
  });

  /* ---------- Particles (lightweight canvas) ---------- */
  const canvas = $("#particles");
  if (canvas && !reduceMotion) {
    const ctx = canvas.getContext("2d");
    let w, h, dpr, parts = [], raf, visible = true;
    const make = () => ({ x: Math.random() * w, y: Math.random() * h, r: Math.random() * 1.6 + .4, vx: (Math.random() - .5) * .15, vy: -(Math.random() * .3 + .08), a: Math.random() * .6 + .2 });
    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth; h = canvas.clientHeight;
      canvas.width = w * dpr; canvas.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.round(Math.min(70, Math.max(24, (w * h) / 22000)));
      parts = Array.from({ length: n }, make);
    };
    const draw = () => {
      if (!visible) { raf = null; return; }
      ctx.clearRect(0, 0, w, h);
      for (const p of parts) {
        p.x += p.vx; p.y += p.vy;
        if (p.y < -5) { p.y = h + 5; p.x = Math.random() * w; }
        if (p.x < -5) p.x = w + 5; if (p.x > w + 5) p.x = -5;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.283);
        ctx.fillStyle = `rgba(255,56,72,${p.a})`; ctx.shadowColor = "rgba(255,38,56,.8)"; ctx.shadowBlur = 8; ctx.fill();
      }
      raf = requestAnimationFrame(draw);
    };
    resize();
    window.addEventListener("resize", resize);
    new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible && !raf) draw(); }).observe(canvas);
    draw();
  }

  /* ---------- Custom cursor + magnetic buttons + portrait tilt + card glow ---------- */
  if (finePointer && !reduceMotion) {
    const glow = $("#cursorGlow"), dot = $("#cursorDot");
    let mx = 0, my = 0, gx = 0, gy = 0, started = false;
    window.addEventListener("pointermove", (e) => {
      mx = e.clientX; my = e.clientY;
      if (!started) { started = true; document.body.classList.add("has-cursor"); gx = mx; gy = my; loop(); }
      dot.style.transform = `translate3d(${mx}px,${my}px,0)`;
    }, { passive: true });
    const loop = () => {
      gx += (mx - gx) * .12; gy += (my - gy) * .12;
      glow.style.transform = `translate3d(${gx}px,${gy}px,0)`;
      requestAnimationFrame(loop);
    };
    document.addEventListener("pointerover", (e) => dot.classList.toggle("is-hover", !!e.target.closest("a, button, .skill-card, .project")));

    $$(".magnetic").forEach((el) => {
      el.addEventListener("pointermove", (e) => {
        const r = el.getBoundingClientRect();
        el.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .22}px, ${(e.clientY - r.top - r.height / 2) * .3}px)`;
      });
      el.addEventListener("pointerleave", () => { el.style.transform = ""; });
    });

    const portrait = $("#portrait .portrait__frame");
    const hero = $("#home");
    if (portrait && hero) {
      hero.addEventListener("pointermove", (e) => {
        const r = hero.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
        portrait.style.setProperty("--ry", (-6 + x * 8) + "deg");
        portrait.style.setProperty("--rx", (-y * 6) + "deg");
      });
    }

    $$(".skill-card").forEach((c) => c.addEventListener("pointermove", (e) => {
      const r = c.getBoundingClientRect();
      c.style.setProperty("--mx", e.clientX - r.left + "px"); c.style.setProperty("--my", e.clientY - r.top + "px");
    }));
  }

  /* ---------- Expandable achievement details ---------- */
  $$(".award__toggle").forEach((btn) => {
    btn.addEventListener("click", () => {
      const panel = document.getElementById(btn.getAttribute("aria-controls"));
      const open = btn.getAttribute("aria-expanded") === "true";
      btn.setAttribute("aria-expanded", String(!open));
      panel.hidden = open;
    });
  });

  /* ---------- Project modal ---------- */
  const modal = $("#projectModal");
  let lastFocus = null;
  const el = (tag, text, cls) => { const n = document.createElement(tag); if (text) n.textContent = text; if (cls) n.className = cls; return n; };
  const openProject = (key, trigger) => {
    const d = PROJECTS[key]; if (!d) return;
    lastFocus = trigger;
    $("#modalMeta").textContent = d.meta;
    $("#modalTitle").textContent = d.title;
    $("#modalProblem").textContent = d.problem;
    $("#modalSolution").textContent = d.solution;
    $("#modalImpl").textContent = d.impl;
    const f = $("#modalFeatures"); f.replaceChildren(...d.features.map((t) => el("li", t)));
    const a = $("#modalArch"); a.replaceChildren(...d.arch.map((t) => el("li", t)));
    const t = $("#modalTags"); t.replaceChildren(...d.tags.map((x) => el("li", x)));
    const links = $("#modalLinks"); links.replaceChildren();
    if (d.github) { const a1 = el("a", "GitHub", "btn btn--ghost btn--sm"); a1.href = d.github; a1.target = "_blank"; a1.rel = "noopener noreferrer"; links.append(a1); }
    if (d.demo) { const a2 = el("a", "Live Demo", "btn btn--primary btn--sm"); a2.href = d.demo; a2.target = "_blank"; a2.rel = "noopener noreferrer"; links.append(a2); }
    modal.showModal();
    document.body.style.overflow = "hidden";
    $(".modal__panel", modal).scrollTop = 0;
  };
  $$("[data-open]").forEach((b) => b.addEventListener("click", () => openProject(b.dataset.open, b)));
  const closeModal = () => modal.close();
  $("#modalClose").addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => { if (e.target === modal) closeModal(); });
  modal.addEventListener("close", () => { document.body.style.overflow = ""; if (lastFocus) lastFocus.focus(); });

  /* ---------- Contact form (mailto-based, no backend) ---------- */
  const form = $("#contactForm");
  const status = $("#formStatus");
  const EMAIL = "tamilfocus01@gmail.com";
  const rules = {
    name: (v) => v.trim().length >= 2 || "Please enter your name (at least 2 characters).",
    email: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) || "Please enter a valid email address.",
    subject: (v) => v.trim().length >= 3 || "Please add a subject (at least 3 characters).",
    message: (v) => v.trim().length >= 10 || "Your message should be at least 10 characters."
  };
  const check = (name) => {
    const input = form.elements[name]; const res = rules[name](input.value);
    const wrap = input.closest(".field"); const err = $("#e-" + name);
    wrap.classList.toggle("is-invalid", res !== true); input.setAttribute("aria-invalid", String(res !== true));
    err.textContent = res === true ? "" : res;
    return res === true;
  };
  Object.keys(rules).forEach((n) => {
    form.elements[n].addEventListener("blur", () => check(n));
    form.elements[n].addEventListener("input", () => { if (form.elements[n].closest(".field").classList.contains("is-invalid")) check(n); });
  });
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    status.className = "form__status";
    const ok = Object.keys(rules).map(check).every(Boolean);
    if (!ok) { status.textContent = "Please fix the highlighted fields and try again."; status.classList.add("err"); const bad = $(".is-invalid input, .is-invalid textarea", form); if (bad) bad.focus(); return; }
    const v = (n) => form.elements[n].value.trim();
    const body = `${v("message")}\n\n— ${v("name")}\n${v("email")}`;
    const href = `mailto:${EMAIL}?subject=${encodeURIComponent(v("subject"))}&body=${encodeURIComponent(body)}`;
    status.textContent = "Opening your email app. If nothing opens, write to " + EMAIL + " directly.";
    status.classList.add("ok");
    window.location.href = href;
  });
})();
