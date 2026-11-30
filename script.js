/* ==========================================================================
   Capsule « Évaluer en e-learning » – interactions
   Contenu des dimensions et du quiz : repris de la carte mentale (assets/carte-mentale.png).
   ========================================================================== */
(() => {
  'use strict';

  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ------------------------------------------------------------------
     DONNÉES – 7 dimensions (texte de la carte mentale, mot pour mot)
     ------------------------------------------------------------------ */
  const ICONS = {
    book: '<path d="M2 5h7a3 3 0 0 1 3 3v12a2 2 0 0 0-2-2H2zM22 5h-7a3 3 0 0 0-3 3v12a2 2 0 0 1 2-2h8z"/>',
    trend: '<path d="M3 17l6-6 4 4 8-8M15 7h6v6"/>',
    worry: '<circle cx="12" cy="12" r="10"/><path d="M8 16s1.5-2 4-2 4 2 4 2M9 9h.01M15 9h.01"/>',
    shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10zM12 8v4M12 16h.01"/>',
    laptop: '<rect x="4" y="5" width="16" height="11" rx="1.5"/><path d="M2 20h20M9 10l2 2 4-4"/>',
    badge: '<path d="M12 2l2.4 2.1 3.2-.3.8 3.1 2.7 1.8-1.2 3 1.2 3-2.7 1.8-.8 3.1-3.2-.3L12 22l-2.4-2.1-3.2.3-.8-3.1-2.7-1.8 1.2-3-1.2-3 2.7-1.8.8-3.1 3.2.3z"/><path d="M9 12l2 2 4-4"/>',
    bulb: '<path d="M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12.7V17h8v-2.3A7 7 0 0 0 12 2z"/>'
  };

  const DIMENSIONS = [
    {
      short: 'Définition', title: 'Définition', branch: 'Définition', color: 'var(--d1)', icon: 'book',
      items: [
        "Mesurer les apprentissages à l'aide de dispositifs numériques",
        'Fonctions : diagnostique, formative, sommative',
        "Ancrée dans l'alignement : objectifs, activités, évaluation",
        'Synchrone ou asynchrone, à distance ou hybride'
      ]
    },
    {
      short: 'Valeur ajoutée', title: 'Valeur ajoutée', branch: 'Valeur ajoutée', color: 'var(--d2)', icon: 'trend',
      items: [
        'Rétroaction immédiate et personnalisée',
        'Flexibilité du temps, du lieu et du rythme',
        'Traçabilité : learning analytics et suivi des progrès',
        'Formats riches : multimédia, simulations, interactivité',
        'Gain de temps grâce à la correction automatisée'
      ]
    },
    {
      short: 'Craintes', title: 'Craintes', branch: 'Craintes', color: 'var(--d3)', icon: 'worry',
      items: [
        'Déshumanisation de la relation pédagogique',
        'Surcharge et résistance des enseignants',
        'Anxiété technique des apprenants',
        "Doutes sur la validité et l'équité des résultats"
      ]
    },
    {
      short: 'Risques', title: 'Risques', branch: 'Risques', color: 'var(--d4)', icon: 'shield',
      items: [
        "Fraude, plagiat et usage non encadré de l'IA",
        "Fracture numérique et inégalités d'accès",
        'Pannes techniques et perte de données',
        'Atteinte à la protection des données personnelles',
        "Évaluer la maîtrise de l'outil plutôt que la compétence"
      ]
    },
    {
      short: 'Méthodes TIC', title: "Méthodes d'évaluation intégrant les technologies", branch: 'Méthodes intégrant les TIC', color: 'var(--d5)', icon: 'laptop',
      items: [
        'Quiz et QCM auto-corrigés (Moodle, Kahoot, Forms)',
        'E-portfolio et carnet de bord numérique',
        'Évaluation par les pairs en ligne',
        'Rubriques et grilles critériées numériques',
        'Projets, simulations et études de cas en ligne',
        'Oral à distance : visioconférence, capsule vidéo'
      ]
    },
    {
      short: 'Bonnes pratiques', title: 'Exemples de bonnes pratiques évaluatives intégrant les TIC', branch: 'Bonnes pratiques TIC', color: 'var(--d6)', icon: 'badge',
      items: [
        'Aligner objectif, tâche et outil choisi',
        "Annoncer les critères avant l'évaluation",
        'Varier les modalités et multiplier les traces',
        'Feedback formatif rapide (écrit, audio, vidéo)',
        "Tester l'outil et prévoir un plan B",
        'Ex. : quiz Moodle + rubrique + feedback audio'
      ]
    },
    {
      short: 'Conclusion', title: 'Conclusion : quoi retenir ?', branch: 'Conclusion : quoi retenir ?', color: 'var(--d7)', icon: 'bulb',
      items: [
        "La technologie sert la pédagogie, jamais l'inverse",
        "L'alignement pédagogique reste la clé de voûte",
        'Évaluer pour apprendre, pas seulement pour noter',
        'Former enseignants et apprenants aux outils'
      ]
    }
  ];

  /* ------------------------------------------------------------------
     DONNÉES – Quiz (bonnes réponses et distracteurs issus de la carte)
     ------------------------------------------------------------------ */
  const QUIZ = [
    {
      tag: 'Définition',
      q: "Quelles fonctions de l'évaluation la carte mentale identifie-t-elle ?",
      options: ['Diagnostique, formative, sommative', 'Synchrone, asynchrone, hybride', 'Objectifs, activités, évaluation', 'Écrit, audio, vidéo'],
      answer: 0,
      feedback: "La branche « Définition » indique : « Fonctions : diagnostique, formative, sommative ». « Synchrone ou asynchrone » décrit les modalités, « objectifs, activités, évaluation » l'alignement, et « écrit, audio, vidéo » les formats du feedback formatif."
    },
    {
      tag: 'Valeur ajoutée',
      q: "Lequel de ces éléments relève de la valeur ajoutée de l'évaluation en e-learning ?",
      options: ["Anxiété technique des apprenants", 'Rétroaction immédiate et personnalisée', "Fracture numérique et inégalités d'accès", "Doutes sur la validité et l'équité des résultats"],
      answer: 1,
      feedback: "La rétroaction immédiate et personnalisée figure dans la branche « Valeur ajoutée ». L'anxiété technique et les doutes sur la validité sont des craintes ; la fracture numérique est un risque."
    },
    {
      tag: 'Risques',
      q: 'Selon la carte, lequel de ces éléments constitue un risque ?',
      options: ['Flexibilité du temps, du lieu et du rythme', 'E-portfolio et carnet de bord numérique', "Annoncer les critères avant l'évaluation", "Évaluer la maîtrise de l'outil plutôt que la compétence"],
      answer: 3,
      feedback: "« Évaluer la maîtrise de l'outil plutôt que la compétence » appartient à la branche « Risques ». La flexibilité est une valeur ajoutée, l'e-portfolio une méthode intégrant les TIC, et l'annonce des critères une bonne pratique."
    },
    {
      tag: 'Bonnes pratiques',
      q: "Dans quelle dimension la carte range-t-elle « Tester l'outil et prévoir un plan B » ?",
      options: ['Valeur ajoutée', 'Risques', 'Bonnes pratiques TIC', 'Méthodes intégrant les TIC'],
      answer: 2,
      feedback: "C'est une bonne pratique, aux côtés de « Aligner objectif, tâche et outil choisi », « Annoncer les critères avant l'évaluation » et « Varier les modalités et multiplier les traces »."
    },
    {
      tag: 'Conclusion',
      q: "Selon la conclusion de la carte, qu'est-ce qui « reste la clé de voûte » ?",
      options: ["L'alignement pédagogique", 'La correction automatisée', 'Les learning analytics', 'La visioconférence'],
      answer: 0,
      feedback: "« L'alignement pédagogique reste la clé de voûte » : la carte rappelle aussi que « la technologie sert la pédagogie, jamais l'inverse »."
    }
  ];

  /* ------------------------------------------------------------------
     1. Révélations au défilement
     ------------------------------------------------------------------ */
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        revealObserver.unobserve(e.target);
      }
    });
  }, { threshold: 0.18, rootMargin: '0px 0px -40px 0px' });

  $$('[data-reveal], .viewer, .bridge, .quote, .finale').forEach((el) => revealObserver.observe(el));

  /* ------------------------------------------------------------------
     2. En-tête, progression, retour en haut, navigation active
     ------------------------------------------------------------------ */
  const header = $('#header');
  const progressBar = $('#progressBar');
  const toTop = $('#toTop');
  let ticking = false;

  function onScroll() {
    const y = window.scrollY;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    progressBar.style.transform = `scaleX(${max > 0 ? Math.min(y / max, 1) : 0})`;
    header.classList.toggle('scrolled', y > 30);
    toTop.classList.toggle('show', y > window.innerHeight * 0.8);
    ticking = false;
  }
  window.addEventListener('scroll', () => {
    if (!ticking) { requestAnimationFrame(onScroll); ticking = true; }
  }, { passive: true });
  onScroll();

  const sectionIds = ['intro', 'video', 'carte', 'dimensions', 'quiz', 'conclusion'];
  const navLinks = $$('.nav a, .dots a');
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      navLinks.forEach((a) => {
        const on = a.getAttribute('href') === `#${e.target.id}`;
        a.classList.toggle('active', on);
        if (on) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
      });
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  sectionIds.forEach((id) => sectionObserver.observe(document.getElementById(id)));

  // Menu mobile
  const nav = $('#nav');
  const menuBtn = $('#menuBtn');
  function setMenu(open) {
    nav.classList.toggle('open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.setAttribute('aria-label', open ? 'Fermer le menu' : 'Ouvrir le menu');
  }
  menuBtn.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
  $$('a', nav).forEach((a) => a.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && nav.classList.contains('open')) { setMenu(false); menuBtn.focus(); } });

  /* ------------------------------------------------------------------
     3. Titre animé lettre par lettre
     ------------------------------------------------------------------ */
  const title = $('[data-split]');
  if (title) {
    const text = title.textContent.trim();
    title.setAttribute('aria-label', text);
    let i = 0;
    title.innerHTML = text.split(' ').map((word, wi) => {
      const chars = [...word].map((ch) => `<span class="char" style="--i:${i++}">${ch}</span>`).join('');
      return `<span class="word${wi === 2 ? ' accent' : ''}" aria-hidden="true">${chars}</span>`;
    }).join(' ');
  }

  /* ------------------------------------------------------------------
     4. Particules de l'introduction (constellation)
     ------------------------------------------------------------------ */
  function constellation(canvas) {
    const ctx = canvas.getContext('2d');
    let w, h, pts = [], running = false, raf;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    function resize() {
      w = canvas.clientWidth; h = canvas.clientHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.round(Math.min(70, (w * h) / 16000));
      pts = Array.from({ length: n }, () => ({
        x: Math.random() * w, y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.25, vy: (Math.random() - 0.5) * 0.25,
        r: Math.random() * 1.6 + 0.5,
        c: Math.random() > 0.5 ? '103,232,249' : '192,132,252'
      }));
      draw();
    }
    function draw() {
      ctx.clearRect(0, 0, w, h);
      for (let a = 0; a < pts.length; a++) {
        const p = pts[a];
        for (let b = a + 1; b < pts.length; b++) {
          const q = pts[b];
          const d = Math.hypot(p.x - q.x, p.y - q.y);
          if (d < 130) {
            ctx.strokeStyle = `rgba(148,163,255,${(1 - d / 130) * 0.18})`;
            ctx.lineWidth = 1;
            ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke();
          }
        }
        ctx.fillStyle = `rgba(${p.c},.8)`;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill();
      }
    }
    function step() {
      pts.forEach((p) => {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;
      });
      draw();
      raf = requestAnimationFrame(step);
    }
    resize();
    window.addEventListener('resize', resize);
    if (reduceMotion) return;
    new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !running) { running = true; step(); }
      else if (!e.isIntersecting && running) { running = false; cancelAnimationFrame(raf); }
    }).observe(canvas);
  }
  constellation($('#particles'));

  /* ------------------------------------------------------------------
     5. Animation « papier → numérique »
     ------------------------------------------------------------------ */
  const morph = $('#morph');
  const shards = $('#shards');
  const shardColors = ['#fbf8f1', '#d1202f', '#c9c2b1', '#67e8f9', '#a78bfa', '#22d3ee'];
  for (let i = 0; i < 26; i++) {
    const s = document.createElement('span');
    const ang = Math.random() * Math.PI * 2;
    const dist = 120 + Math.random() * 120;
    s.style.cssText = [
      `--s:${4 + Math.random() * 9}px`,
      `--c:${shardColors[i % shardColors.length]}`,
      `--x0:${(Math.random() - 0.5) * 220}px`, `--y0:${(Math.random() - 0.5) * 260}px`,
      `--x1:${Math.cos(ang) * dist}px`, `--y1:${Math.sin(ang) * dist}px`,
      `--r:${(Math.random() - 0.5) * 540}deg`,
      `--delay:${Math.random() * 0.25}s`
    ].join(';');
    shards.appendChild(s);
  }
  let morphTimer = null;
  function toggleMorph() {
    const toDigital = !morph.classList.contains('is-digital');
    morph.classList.toggle('is-digital', toDigital);
    if (toDigital && !reduceMotion) {
      morph.classList.remove('burst');
      void morph.offsetWidth; // relance l'animation
      morph.classList.add('burst');
    }
    morphTimer = setTimeout(toggleMorph, toDigital ? 4200 : 2800);
  }
  new IntersectionObserver(([e]) => {
    if (e.isIntersecting && !morphTimer) morphTimer = setTimeout(toggleMorph, 1600);
    else if (!e.isIntersecting && morphTimer) { clearTimeout(morphTimer); morphTimer = null; }
  }, { threshold: 0.3 }).observe(morph);

  /* ------------------------------------------------------------------
     6. Lecteur vidéo
     ------------------------------------------------------------------ */
  const video = $('#introVideo');
  const cover = $('#playCover');
  const videoStatus = $('#videoStatus');
  let firstPlay = true;
  const fmt = (s) => `${Math.floor(s / 60)} min ${String(Math.round(s % 60)).padStart(2, '0')} s`;

  function showDuration() {
    if (isFinite(video.duration)) $('#videoDuration').textContent = fmt(video.duration);
  }
  if (video.readyState >= 1) showDuration();
  video.addEventListener('loadedmetadata', showDuration);

  cover.addEventListener('click', () => {
    if (firstPlay) { video.currentTime = 0; firstPlay = false; } // l'aperçu est pris à 2 s
    video.play();
    video.focus();
  });
  video.addEventListener('play', () => {
    if (firstPlay) { video.currentTime = 0; firstPlay = false; }
    video.controls = true; // commandes natives affichées après la première lecture
    cover.classList.add('hidden');
    if (!videoStatus.classList.contains('done')) videoStatus.textContent = 'Lecture en cours…';
  });
  video.addEventListener('pause', () => {
    if (!video.ended && !videoStatus.classList.contains('done')) videoStatus.textContent = 'Vidéo en pause.';
  });
  video.addEventListener('ended', () => {
    videoStatus.textContent = '✓ Vidéo visionnée. Poursuivez avec la carte mentale.';
    videoStatus.classList.add('done');
  });
  // Chapitres : saut dans la vidéo + chapitre en cours surligné
  const chapterBtns = $$('.chapters button');
  chapterBtns.forEach((b) => b.addEventListener('click', () => {
    firstPlay = false;
    video.currentTime = Number(b.dataset.t);
    video.play();
  }));
  video.addEventListener('timeupdate', () => {
    let cur = null;
    chapterBtns.forEach((b) => { if (video.currentTime >= Number(b.dataset.t) - 0.05) cur = b; });
    chapterBtns.forEach((b) => b.classList.toggle('active', b === cur && !firstPlay));
  });

  video.addEventListener('error', () => {
    videoStatus.textContent = 'La vidéo ne peut pas être lue dans ce navigateur.';
  }, true);

  /* ------------------------------------------------------------------
     7. Visionneuse de la carte mentale (zoom / déplacement / plein écran)
     ------------------------------------------------------------------ */
  const viewer = $('#viewer');
  const canvasEl = $('#viewerCanvas');
  const mapImg = $('#mapImg');
  const zoomLevel = $('#zoomLevel');
  const MAX_ZOOM = 6;
  const view = { fit: 1, z: 1, x: 0, y: 0 };

  function clampView() {
    const cw = canvasEl.clientWidth, ch = canvasEl.clientHeight;
    const s = view.fit * view.z;
    const w = mapImg.naturalWidth * s, h = mapImg.naturalHeight * s;
    view.x = w <= cw ? (cw - w) / 2 : Math.min(0, Math.max(cw - w, view.x));
    view.y = h <= ch ? (ch - h) / 2 : Math.min(0, Math.max(ch - h, view.y));
  }
  function applyView(animate = false) {
    clampView();
    canvasEl.classList.toggle('animate', animate && !reduceMotion);
    mapImg.style.transform = `translate(${view.x}px, ${view.y}px) scale(${view.fit * view.z})`;
    zoomLevel.textContent = `${Math.round(view.z * 100)}%`;
  }
  function fitView() {
    if (!mapImg.naturalWidth) return;
    view.fit = Math.min(canvasEl.clientWidth / mapImg.naturalWidth, canvasEl.clientHeight / mapImg.naturalHeight);
    view.z = 1; view.x = 0; view.y = 0;
    applyView();
  }
  function zoomAt(factor, cx, cy, animate = false) {
    const prev = view.z;
    const next = Math.min(MAX_ZOOM, Math.max(1, prev * factor));
    if (next === prev) return;
    if (cx === undefined) { cx = canvasEl.clientWidth / 2; cy = canvasEl.clientHeight / 2; }
    const ratio = next / prev;
    view.x = cx - (cx - view.x) * ratio;
    view.y = cy - (cy - view.y) * ratio;
    view.z = next;
    applyView(animate);
  }
  if (mapImg.complete && mapImg.naturalWidth) fitView(); else mapImg.addEventListener('load', fitView);
  new ResizeObserver(() => {
    if (!mapImg.naturalWidth) return;
    const z = view.z;
    view.fit = Math.min(canvasEl.clientWidth / mapImg.naturalWidth, canvasEl.clientHeight / mapImg.naturalHeight);
    view.z = z;
    applyView();
  }).observe(canvasEl);

  // Molette : Ctrl/⌘ + molette (et pincement du pavé tactile) pour zoomer
  const hint = $('#viewerHint');
  const defaultHint = hint.textContent;
  let hintTimer;
  canvasEl.addEventListener('wheel', (e) => {
    const r = canvasEl.getBoundingClientRect();
    if (e.ctrlKey || e.metaKey || document.fullscreenElement === viewer || viewer.classList.contains('pseudo-full')) {
      e.preventDefault();
      zoomAt(Math.exp(-e.deltaY * 0.0022), e.clientX - r.left, e.clientY - r.top);
    } else {
      hint.textContent = 'Maintenez Ctrl (ou ⌘) + molette pour zoomer';
      hint.style.color = 'var(--cyan-2)';
      clearTimeout(hintTimer);
      hintTimer = setTimeout(() => { hint.textContent = defaultHint; hint.style.color = ''; }, 1800);
    }
  }, { passive: false });

  // Glisser + pincement (Pointer Events)
  const pointers = new Map();
  let pinchDist = 0;
  canvasEl.addEventListener('pointerdown', (e) => {
    canvasEl.setPointerCapture(e.pointerId);
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    canvasEl.classList.add('dragging');
    if (pointers.size === 2) {
      const [a, b] = [...pointers.values()];
      pinchDist = Math.hypot(a.x - b.x, a.y - b.y);
    }
  });
  canvasEl.addEventListener('pointermove', (e) => {
    if (!pointers.has(e.pointerId)) return;
    const prev = pointers.get(e.pointerId);
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pointers.size === 1) {
      view.x += e.clientX - prev.x;
      view.y += e.clientY - prev.y;
      applyView();
    } else if (pointers.size === 2) {
      const [a, b] = [...pointers.values()];
      const d = Math.hypot(a.x - b.x, a.y - b.y);
      const r = canvasEl.getBoundingClientRect();
      if (pinchDist) zoomAt(d / pinchDist, (a.x + b.x) / 2 - r.left, (a.y + b.y) / 2 - r.top);
      pinchDist = d;
    }
  });
  const endPointer = (e) => {
    pointers.delete(e.pointerId);
    if (pointers.size < 2) pinchDist = 0;
    if (!pointers.size) canvasEl.classList.remove('dragging');
  };
  ['pointerup', 'pointercancel', 'pointerleave'].forEach((t) => canvasEl.addEventListener(t, endPointer));

  canvasEl.addEventListener('dblclick', (e) => {
    const r = canvasEl.getBoundingClientRect();
    if (view.z >= MAX_ZOOM - 0.01) { fitView(); return; }
    zoomAt(2, e.clientX - r.left, e.clientY - r.top, true);
  });

  canvasEl.addEventListener('keydown', (e) => {
    const step = 60;
    const actions = {
      '+': () => zoomAt(1.3, undefined, undefined, true), '=': () => zoomAt(1.3, undefined, undefined, true),
      '-': () => zoomAt(1 / 1.3, undefined, undefined, true), '0': () => { fitView(); },
      ArrowLeft: () => { view.x += step; applyView(true); }, ArrowRight: () => { view.x -= step; applyView(true); },
      ArrowUp: () => { view.y += step; applyView(true); }, ArrowDown: () => { view.y -= step; applyView(true); }
    };
    if (actions[e.key]) { e.preventDefault(); actions[e.key](); }
  });

  // Plein écran (API native, sinon mode « pseudo plein écran » pour iOS)
  const fullBtn = $('#fullBtn');
  function isFull() { return document.fullscreenElement === viewer || viewer.classList.contains('pseudo-full'); }
  function updateFullBtn() { fullBtn.setAttribute('aria-label', isFull() ? 'Quitter le plein écran' : 'Plein écran'); }
  function toggleFull() {
    if (viewer.requestFullscreen && document.fullscreenEnabled) {
      if (document.fullscreenElement) document.exitFullscreen(); else viewer.requestFullscreen();
    } else {
      viewer.classList.toggle('pseudo-full');
      document.body.style.overflow = viewer.classList.contains('pseudo-full') ? 'hidden' : '';
      requestAnimationFrame(fitView);
      updateFullBtn();
    }
  }
  document.addEventListener('fullscreenchange', () => { requestAnimationFrame(fitView); updateFullBtn(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && viewer.classList.contains('pseudo-full')) toggleFull(); });

  $$('.viewer-tools button').forEach((b) => b.addEventListener('click', () => {
    const a = b.dataset.zoom;
    if (a === 'in') zoomAt(1.4, undefined, undefined, true);
    else if (a === 'out') zoomAt(1 / 1.4, undefined, undefined, true);
    else if (a === 'reset') { canvasEl.classList.add('animate'); fitView(); }
    else if (a === 'full') toggleFull();
  }));

  /* ------------------------------------------------------------------
     8. Orbite des 7 dimensions
     ------------------------------------------------------------------ */
  const orbit = $('#orbit');
  const panel = $('#dimPanel');
  const exploredCount = $('#exploredCount');
  const seen = new Set();
  let current = 0;
  const svg = (name) => `<svg viewBox="0 0 24 24" aria-hidden="true">${ICONS[name]}</svg>`;

  const nodes = DIMENSIONS.map((d, i) => {
    const angle = (-90 + (i * 360) / DIMENSIONS.length) * (Math.PI / 180);
    const btn = document.createElement('button');
    btn.className = 'node';
    btn.id = `dim-tab-${i}`;
    btn.setAttribute('role', 'tab');
    btn.setAttribute('aria-controls', 'dimPanel');
    btn.style.setProperty('--c', d.color);
    btn.style.left = `${50 + 41 * Math.cos(angle)}%`;
    btn.style.top = `${50 + 41 * Math.sin(angle)}%`;
    btn.innerHTML = `<span class="node-icon">${svg(d.icon)}</span><span class="node-num">${i + 1}</span><span class="node-label">${d.short}</span>`;
    btn.addEventListener('click', () => selectDim(i, true));
    orbit.appendChild(btn);
    return btn;
  });

  function selectDim(i, userAction = false) {
    current = (i + DIMENSIONS.length) % DIMENSIONS.length;
    const d = DIMENSIONS[current];
    nodes.forEach((n, k) => {
      const on = k === current;
      n.classList.toggle('active', on);
      n.setAttribute('aria-selected', String(on));
      n.tabIndex = on ? 0 : -1;
    });
    if (userAction || seen.size) {
      seen.add(current);
      nodes[current].classList.add('seen');
      exploredCount.textContent = `${seen.size} / 7 explorées`;
    }
    panel.style.setProperty('--c', d.color);
    panel.setAttribute('aria-labelledby', `dim-tab-${current}`);
    panel.innerHTML = `
      <div class="dim-top">
        <span class="dim-badge">${svg(d.icon)}</span>
        <div>
          <p class="dim-kicker">Dimension ${current + 1}</p>
          <h3 class="dim-title">${d.title}</h3>
        </div>
      </div>
      <ul class="dim-list">
        ${d.items.map((it, k) => `<li style="--i:${k}">${it}</li>`).join('')}
      </ul>
      <p class="dim-source">Source : carte mentale – branche « ${d.branch} »</p>
      <div class="dim-nav">
        <button type="button" data-dir="-1" aria-label="Dimension précédente"><svg viewBox="0 0 24 24"><path d="M15 18l-6-6 6-6"/></svg><span>Précédente</span></button>
        <span class="dim-count">${current + 1} / ${DIMENSIONS.length}</span>
        <button type="button" data-dir="1" aria-label="Dimension suivante"><span>Suivante</span><svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg></button>
      </div>`;
    $$('.dim-nav button', panel).forEach((b) => b.addEventListener('click', () => selectDim(current + Number(b.dataset.dir), true)));

    // Carrousel mobile : centrer le nœud actif sans faire défiler la page
    if (orbit.scrollWidth > orbit.clientWidth) {
      const n = nodes[current];
      orbit.scrollTo({ left: n.offsetLeft - orbit.clientWidth / 2 + n.offsetWidth / 2, behavior: reduceMotion ? 'auto' : 'smooth' });
    }
  }

  orbit.addEventListener('keydown', (e) => {
    const map = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 };
    let target = null;
    if (map[e.key]) target = current + map[e.key];
    else if (e.key === 'Home') target = 0;
    else if (e.key === 'End') target = DIMENSIONS.length - 1;
    if (target === null) return;
    e.preventDefault();
    selectDim(target, true);
    nodes[current].focus();
  });

  selectDim(0);
  // La première dimension, affichée par défaut, compte comme explorée dès que le panneau est vu
  new IntersectionObserver(([e], obs) => {
    if (!e.isIntersecting) return;
    seen.add(0);
    nodes[0].classList.add('seen');
    exploredCount.textContent = `${seen.size} / 7 explorées`;
    obs.disconnect();
  }, { threshold: 0.25 }).observe(panel);

  /* ------------------------------------------------------------------
     9. Quiz
     ------------------------------------------------------------------ */
  const qCount = $('#qCount'), qSteps = $('#qSteps'), qTag = $('#qTag'), qText = $('#qText');
  const qOptions = $('#qOptions'), qFeedback = $('#qFeedback'), qValidate = $('#qValidate'), qNext = $('#qNext');
  const qStage = $('#qStage'), qResult = $('#qResult');
  const LETTERS = ['A', 'B', 'C', 'D'];
  let qi = 0, score = 0, selected = null;
  const results = [];

  qSteps.innerHTML = QUIZ.map(() => '<span></span>').join('');
  const stepEls = $$('span', qSteps);

  function renderQuestion() {
    const item = QUIZ[qi];
    selected = null;
    qCount.textContent = `Question ${qi + 1} / ${QUIZ.length}`;
    stepEls.forEach((s, k) => s.classList.toggle('current', k === qi));
    qTag.textContent = item.tag;
    qText.textContent = item.q;
    qFeedback.hidden = true;
    qFeedback.className = 'q-feedback';
    qValidate.hidden = false; qValidate.disabled = true;
    qNext.hidden = true;
    qNext.textContent = qi === QUIZ.length - 1 ? 'Voir mon score' : 'Question suivante';
    qOptions.innerHTML = '';
    item.options.forEach((opt, k) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'q-option';
      b.setAttribute('role', 'radio');
      b.setAttribute('aria-checked', 'false');
      b.innerHTML = `<span class="q-letter">${LETTERS[k]}</span><span>${opt}</span>`;
      b.addEventListener('click', () => {
        selected = k;
        $$('.q-option', qOptions).forEach((o, j) => o.setAttribute('aria-checked', String(j === k)));
        qValidate.disabled = false;
      });
      qOptions.appendChild(b);
    });
  }

  qValidate.addEventListener('click', () => {
    if (selected === null) return;
    const item = QUIZ[qi];
    const ok = selected === item.answer;
    if (ok) score++;
    results.push({ q: item.q, ok, answer: item.options[item.answer] });
    $$('.q-option', qOptions).forEach((o, k) => {
      o.disabled = true;
      if (k === item.answer) o.classList.add('correct');
      else if (k === selected) o.classList.add('wrong');
      else o.classList.add('dim');
    });
    stepEls[qi].classList.remove('current');
    stepEls[qi].classList.add(ok ? 'ok' : 'ko');
    qFeedback.innerHTML = `<strong>${ok ? '✓ Bonne réponse !' : '✗ Ce n\'est pas la bonne réponse.'}</strong><p>${ok ? '' : `Réponse attendue : <em>${item.options[item.answer]}</em>. `}${item.feedback}</p>`;
    qFeedback.classList.add(ok ? 'ok' : 'ko');
    qFeedback.hidden = false;
    qValidate.hidden = true;
    qNext.hidden = false;
    qNext.focus();
  });

  qNext.addEventListener('click', () => {
    qi++;
    if (qi < QUIZ.length) { renderQuestion(); $('.q-option', qOptions).focus(); }
    else showResult();
  });

  function showResult() {
    qStage.hidden = true;
    qCount.textContent = 'Résultat';
    const ratio = score / QUIZ.length;
    let titleTxt, msg;
    if (score === QUIZ.length) { titleTxt = 'Parcours parfait !'; msg = 'Vous maîtrisez les notions clés de la capsule.'; }
    else if (ratio >= 0.6) { titleTxt = 'Très bon parcours'; msg = 'Revoyez les dimensions concernées par vos erreurs pour consolider vos acquis.'; }
    else { titleTxt = "Continuez l'exploration"; msg = 'Reprenez la carte mentale et les sept dimensions, puis retentez le quiz.'; }

    qResult.innerHTML = `
      <div class="score-ring">
        <svg viewBox="0 0 160 160" aria-hidden="true">
          <defs><linearGradient id="scoreGrad" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#67e8f9"/><stop offset="1" stop-color="#a855f7"/></linearGradient></defs>
          <circle class="sr-bg" cx="80" cy="80" r="70"/>
          <circle class="sr-fg" cx="80" cy="80" r="70"/>
        </svg>
        <b>${score}<small>/${QUIZ.length}</small></b>
      </div>
      <h3>${titleTxt}</h3>
      <p>${msg}</p>
      <ul class="q-review">
        ${results.map((r, k) => `<li class="${r.ok ? 'ok' : 'ko'}"><b>${r.ok ? '✓' : '✗'} Q${k + 1}</b><span>${r.ok ? r.q : `${r.q} → <em>${r.answer}</em>`}</span></li>`).join('')}
      </ul>
      <div class="q-result-actions">
        <button class="btn btn-primary" type="button" id="qRestart">Recommencer le quiz</button>
        <a class="btn btn-ghost" href="#dimensions">Revoir les dimensions</a>
      </div>`;
    qResult.hidden = false;
    const ring = $('.sr-fg', qResult);
    const circ = 2 * Math.PI * 70;
    ring.style.strokeDasharray = circ;
    ring.style.strokeDashoffset = circ;
    requestAnimationFrame(() => requestAnimationFrame(() => { ring.style.strokeDashoffset = circ * (1 - ratio); }));
    $('#qRestart').addEventListener('click', restartQuiz);
    $('#qRestart').focus();
  }

  function restartQuiz() {
    qi = 0; score = 0; results.length = 0;
    stepEls.forEach((s) => s.className = '');
    qResult.hidden = true; qResult.innerHTML = '';
    qStage.hidden = false;
    renderQuestion();
  }

  renderQuestion();

  /* ------------------------------------------------------------------
     10. Conclusion : citation mot à mot + aurore
     ------------------------------------------------------------------ */
  const quoteP = $('[data-words]');
  if (quoteP) {
    let wi = 0;
    const walk = (node) => {
      [...node.childNodes].forEach((child) => {
        if (child.nodeType === Node.TEXT_NODE) {
          const frag = document.createDocumentFragment();
          child.textContent.split(/(\s+)/).forEach((part) => {
            if (!part) return;
            if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(part)); return; }
            const s = document.createElement('span');
            s.className = 'w';
            s.style.setProperty('--i', wi++);
            s.textContent = part;
            frag.appendChild(s);
          });
          child.replaceWith(frag);
        } else if (child.nodeType === Node.ELEMENT_NODE) walk(child);
      });
    };
    walk(quoteP);
  }

  function aurora(canvas) {
    const ctx = canvas.getContext('2d');
    let w, h, t = 0, raf, running = false;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const waves = [
      { c: [124, 58, 237], a: 0.22, amp: 0.10, f: 1.4, sp: 0.0035, y: 0.42 },
      { c: [34, 211, 238], a: 0.14, amp: 0.08, f: 2.1, sp: 0.0050, y: 0.55 },
      { c: [168, 85, 247], a: 0.12, amp: 0.12, f: 0.9, sp: 0.0028, y: 0.68 }
    ];
    function resize() {
      w = canvas.clientWidth; h = canvas.clientHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw();
    }
    function draw() {
      ctx.clearRect(0, 0, w, h);
      waves.forEach((wv, k) => {
        const g = ctx.createLinearGradient(0, h * (wv.y - 0.2), 0, h * (wv.y + 0.25));
        g.addColorStop(0, `rgba(${wv.c},0)`);
        g.addColorStop(0.5, `rgba(${wv.c},${wv.a})`);
        g.addColorStop(1, `rgba(${wv.c},0)`);
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.moveTo(0, h);
        for (let x = 0; x <= w; x += 12) {
          const y = h * wv.y + Math.sin((x / w) * Math.PI * 2 * wv.f + t * wv.sp * 60 + k) * h * wv.amp;
          ctx.lineTo(x, y);
        }
        ctx.lineTo(w, h);
        ctx.closePath();
        ctx.fill();
      });
    }
    function step() { t++; draw(); raf = requestAnimationFrame(step); }
    resize();
    window.addEventListener('resize', resize);
    if (reduceMotion) return;
    new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !running) { running = true; step(); }
      else if (!e.isIntersecting && running) { running = false; cancelAnimationFrame(raf); }
    }).observe(canvas);
  }
  aurora($('#aurora'));
})();
