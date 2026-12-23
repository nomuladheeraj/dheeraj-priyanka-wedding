(() => {
  "use strict";

  // ---------- Configuration ----------
  const CONFIG = {
    muhurtham: new Date("2026-12-31T19:11:00+05:30"),
    endsAt: new Date("2026-12-31T23:30:00+05:30"),
    newYear: new Date("2027-01-01T00:00:00+05:30"),
    venue: "B Convention Center, Vijayawada–Hyderabad Hwy, near Underpass, Jaggayyapeta, Andhra Pradesh 521175",
    mapsQuery: "B Convention Center, Jaggayyapeta",
    // Drop an MP3 into assets/ and set its path here to replace the built-in synthesised melody.
    musicUrl: null,
  };

  const PEOPLE = {
    groom: {
      honor: "Chi.",
      name: "Dheeraj Kumar",
      father: "Sri Nomula Srinivasa Rao",
      mother: "Smt. Nomula Padmavathi",
      relation: "son",
      family: "Nomula",
    },
    bride: {
      honor: "Chi. La. Sow.",
      name: "Lakshmi Priyanka",
      father: "Sri Voruganti Kishan Rao",
      mother: "Smt. Voruganti Sasikala",
      relation: "daughter",
      family: "Voruganti",
    },
  };

  // Invitation is from the groom's (Nomula) family.
  const host = PEOPLE.groom;
  const other = PEOPLE.bride;

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // ---------- Invitation text ----------
  function fillText() {
    $('[data-side-text="lead"]').textContent = "With the blessings of our elders and the grace of the Almighty,";
    $('[data-side-text="hosts"]').innerHTML =
      `${host.father}<br>&amp; ${host.mother}`;
    $('[data-side-text="relation"]').textContent =
      "joyfully invite you and your family to celebrate the wedding of our beloved son";

    const person = (p, withParents) => `
      <p class="honor">${p.honor}</p>
      <h3>${p.name}</h3>
      ${withParents ? `<p class="parents">${p.relation} of ${p.father} &amp; ${p.mother}</p>` : ""}`;
    $('[data-side-order="first"]').innerHTML = person(host, false);
    $('[data-side-order="second"]').innerHTML = person(other, true);

    $('[data-side-text="family"]').innerHTML =
      `${host.father.replace(/^Sri /, "")} &amp; ${host.mother.replace(/^Smt\. /, "")}<small>and the entire ${host.family} family</small>`;
  }

  // ---------- Toran (mango leaves + marigolds) ----------
  function drawTorans() {
    $$("[data-toran]").forEach((el) => {
      const w = Math.max(320, el.clientWidth);
      const h = el.clientHeight || 90;
      const sag = h * 0.12;
      const y = (x) => 10 + sag * Math.sin((Math.PI * x) / w);
      let leaves = "", flowers = "", strands = "";
      const step = 30;
      for (let x = step / 2, i = 0; x < w; x += step, i++) {
        const yy = y(x);
        if (i % 2 === 0) {
          const len = h * (el.classList.contains("small") ? 0.55 : 0.6);
          const rot = (Math.random() - 0.5) * 10;
          const delay = (-Math.random() * 4).toFixed(2);
          leaves += `<g transform="translate(${x} ${yy}) rotate(${rot})"><g class="leaf" style="animation-delay:${delay}s">
                     <path d="M0 0 C 9 ${len * 0.3} 8 ${len * 0.75} 0 ${len} C -8 ${len * 0.75} -9 ${len * 0.3} 0 0Z" fill="url(#leaf)"/>
                     <path d="M0 2 L0 ${len - 4}" stroke="#a9d18e" stroke-width=".8" opacity=".7"/></g></g>`;
        }
        if (i % 6 === 3 && !el.classList.contains("small")) {
          let s = "";
          for (let k = 1; k <= 3; k++) s += `<circle cx="0" cy="${k * 11}" r="${6 - k * 0.6}" fill="url(#mg)"/>`;
          s += `<path d="M-4 44 l4 10 l4 -10z" fill="#e0b45a"/>`;
          strands += `<g transform="translate(${x} ${yy})"><g class="strand" style="animation-delay:${(-Math.random() * 3).toFixed(2)}s">${s}</g></g>`;
        }
        flowers += `<circle cx="${x}" cy="${yy}" r="9" fill="url(${i % 3 === 1 ? "#mg2" : "#mg"})"/>
                    <circle cx="${x}" cy="${yy}" r="3" fill="#b35a00" opacity=".5"/>`;
      }
      el.innerHTML = `<svg viewBox="0 0 ${w} ${h}" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <radialGradient id="mg"><stop offset="0" stop-color="#ffd166"/><stop offset=".6" stop-color="#f29c1f"/><stop offset="1" stop-color="#d9700b"/></radialGradient>
          <radialGradient id="mg2"><stop offset="0" stop-color="#fff3b0"/><stop offset=".6" stop-color="#ffc43d"/><stop offset="1" stop-color="#e09a00"/></radialGradient>
          <linearGradient id="leaf" x1="0" x2="1"><stop offset="0" stop-color="#2f6b2a"/><stop offset="1" stop-color="#4f9a3f"/></linearGradient>
        </defs>
        <path d="M0 ${y(0)} Q ${w / 2} ${10 + sag * 2} ${w} ${y(w)}" stroke="#8a5a14" stroke-width="2" fill="none"/>
        ${leaves}${strands}${flowers}
      </svg>`;
    });
  }

  // ---------- Starry sky ----------
  function stars() {
    const c = $("#stars");
    if (!c) return;
    const ctx = c.getContext("2d");
    let pts = [], raf = 0, visible = true;
    const resize = () => {
      const dpr = Math.min(2, devicePixelRatio || 1);
      c.width = c.clientWidth * dpr;
      c.height = c.clientHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.round((c.clientWidth * c.clientHeight) / 6000);
      pts = Array.from({ length: n }, () => ({
        x: Math.random() * c.clientWidth,
        y: Math.random() * c.clientHeight * 0.85,
        r: Math.random() * 1.3 + 0.3,
        p: Math.random() * Math.PI * 2,
        s: Math.random() * 0.02 + 0.005,
      }));
    };
    const tick = () => {
      ctx.clearRect(0, 0, c.clientWidth, c.clientHeight);
      for (const s of pts) {
        s.p += s.s;
        ctx.globalAlpha = 0.35 + 0.65 * Math.abs(Math.sin(s.p));
        ctx.fillStyle = "#fff4d6";
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
      if (visible && !reduceMotion) raf = requestAnimationFrame(tick);
    };
    resize();
    tick();
    addEventListener("resize", resize);
    new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      cancelAnimationFrame(raf);
      if (visible) tick();
    }).observe(c);
  }

  // ---------- Particles: petals & talambralu ----------
  const PETAL_COLORS = ["#f29c1f", "#ffc43d", "#e94560", "#ff7aa2", "#fff8e7", "#d9700b"];

  function animateParticle(el, frames, duration) {
    document.body.appendChild(el);
    const a = el.animate(frames, { duration, easing: "linear", fill: "forwards" });
    a.onfinish = () => el.remove();
  }

  function petalShower(count = 70) {
    for (let i = 0; i < count; i++) {
      const el = document.createElement("span");
      el.className = "particle petal";
      el.style.background = PETAL_COLORS[i % PETAL_COLORS.length];
      const x0 = Math.random() * innerWidth;
      const drift = (Math.random() - 0.5) * 200;
      const frames = [];
      for (let t = 0; t <= 1.0001; t += 0.1) {
        frames.push({
          transform: `translate(${x0 + drift * t + Math.sin(t * 8 + i) * 30}px, ${-30 + t * (innerHeight + 60)}px) rotate(${t * 720 + i * 30}deg)`,
          opacity: t > 0.85 ? (1 - t) / 0.15 : 1,
        });
      }
      setTimeout(() => animateParticle(el, frames, 4000 + Math.random() * 3000), Math.random() * 1800);
    }
  }

  function talambralu(x, y) {
    for (let i = 0; i < 26; i++) {
      const el = document.createElement("span");
      el.className = "particle " + (i % 5 === 0 ? "pearl" : i % 7 === 0 ? "petal" : "grain");
      if (el.classList.contains("petal")) el.style.background = PETAL_COLORS[i % PETAL_COLORS.length];
      const ang = -Math.PI / 2 + (Math.random() - 0.5) * 2.2;
      const v = 6 + Math.random() * 7;
      let vx = Math.cos(ang) * v, vy = Math.sin(ang) * v, px = x, py = y, rot = Math.random() * 360;
      const frames = [];
      for (let f = 0; f <= 60; f++) {
        frames.push({ transform: `translate(${px}px, ${py}px) rotate(${rot}deg)`, opacity: f > 45 ? (60 - f) / 15 : 1 });
        px += vx; py += vy; vy += 0.45; vx *= 0.99; rot += 12;
      }
      animateParticle(el, frames, 1400);
    }
  }

  // ---------- Music (synthesised Mohanam melody over a tanpura drone) ----------
  const Music = (() => {
    let ctx, master, timer, audioEl, playing = false;
    const SA = 293.66; // D4
    const RATIOS = [1, 9 / 8, 5 / 4, 3 / 2, 5 / 3]; // Mohanam: S R2 G3 P D2
    const freq = (deg) => {
      const oct = Math.floor(deg / 5);
      return SA * RATIOS[((deg % 5) + 5) % 5] * Math.pow(2, oct);
    };
    // [scale degree, beats]; 5 = upper Sa, -1 = lower Dha
    const PHRASES = [
      [[2, 1], [3, 1], [4, 1.5], [5, .5], [4, 1], [3, 1], [2, 2]],
      [[3, 1], [2, .5], [1, .5], [0, 1], [1, 1], [2, 2], [-1, 1], [0, 3]],
      [[0, .5], [1, .5], [2, 1], [3, 1], [4, 1], [5, 2], [6, 1], [5, 1], [4, 2]],
      [[5, 1], [4, .5], [3, .5], [2, 1], [3, 1], [2, .5], [1, .5], [0, 3], [0, 1]],
    ];
    const BEAT = 0.72;
    let nextTime = 0, phraseIdx = 0, noteIdx = 0, beatCount = 0, nextDrone = 0, lastF = null;

    function reverb() {
      const len = ctx.sampleRate * 3;
      const buf = ctx.createBuffer(2, len, ctx.sampleRate);
      for (let ch = 0; ch < 2; ch++) {
        const d = buf.getChannelData(ch);
        for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3);
      }
      const conv = ctx.createConvolver();
      conv.buffer = buf;
      return conv;
    }

    function flute(f, t, dur) {
      const o = ctx.createOscillator(), o2 = ctx.createOscillator(), g = ctx.createGain(), lp = ctx.createBiquadFilter();
      const vib = ctx.createOscillator(), vibG = ctx.createGain();
      o.type = "sine"; o2.type = "triangle";
      lp.type = "lowpass"; lp.frequency.value = 2600;
      // gamaka: glide in from the previous note
      const from = lastF || f;
      [o, o2].forEach((osc, k) => {
        const mul = k ? 2 : 1;
        osc.frequency.setValueAtTime(from * mul, t);
        osc.frequency.exponentialRampToValueAtTime(f * mul, t + Math.min(0.12, dur * 0.3));
      });
      vib.frequency.value = 5.2; vibG.gain.value = f * 0.006;
      vib.connect(vibG); vibG.connect(o.frequency);
      const g2 = ctx.createGain(); g2.gain.value = 0.12;
      o.connect(g); o2.connect(g2); g2.connect(g); g.connect(lp); lp.connect(master);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.22, t + 0.07);
      g.gain.setTargetAtTime(0.15, t + 0.1, 0.2);
      g.gain.setTargetAtTime(0.0001, t + dur * 0.92, 0.09);
      [o, o2, vib].forEach((n) => { n.start(t); n.stop(t + dur + 0.6); });
      lastF = f;
    }

    function pluck(f, t) {
      const o = ctx.createOscillator(), g = ctx.createGain(), lp = ctx.createBiquadFilter();
      o.type = "sawtooth"; o.frequency.value = f;
      lp.type = "lowpass"; lp.frequency.setValueAtTime(1800, t); lp.frequency.exponentialRampToValueAtTime(300, t + 2.5);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.06, t + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 3.2);
      o.connect(lp); lp.connect(g); g.connect(master);
      o.start(t); o.stop(t + 3.3);
    }

    function schedule() {
      const ahead = ctx.currentTime + 0.6;
      while (nextDrone < ahead) {
        const cycle = [SA * 0.75, SA, SA, SA / 2]; // Pa Sa Sa low-Sa
        pluck(cycle[beatCount % 4], nextDrone);
        beatCount++;
        nextDrone += BEAT * 1.25;
      }
      while (nextTime < ahead) {
        const phrase = PHRASES[phraseIdx];
        const [deg, beats] = phrase[noteIdx];
        const dur = beats * BEAT;
        flute(freq(deg), nextTime, dur);
        nextTime += dur;
        if (++noteIdx >= phrase.length) {
          noteIdx = 0;
          phraseIdx = (phraseIdx + 1) % PHRASES.length;
          nextTime += BEAT; // breathe between phrases
        }
      }
    }

    function startSynth() {
      ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
      ctx.resume();
      master = ctx.createGain();
      master.gain.value = 0.0001;
      const rv = reverb(), wet = ctx.createGain(), out = ctx.createGain();
      wet.gain.value = 0.45;
      master.connect(out); master.connect(rv); rv.connect(wet); wet.connect(out); out.connect(ctx.destination);
      master.gain.exponentialRampToValueAtTime(0.9, ctx.currentTime + 2);
      nextTime = nextDrone = ctx.currentTime + 0.2;
      timer = setInterval(schedule, 120);
    }

    function stopSynth() {
      clearInterval(timer);
      const m = master;
      m.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.3);
      setTimeout(() => m.disconnect(), 1500);
    }

    return {
      toggle(on = !playing) {
        if (on === playing) return playing;
        playing = on;
        if (CONFIG.musicUrl) {
          audioEl = audioEl || Object.assign(new Audio(CONFIG.musicUrl), { loop: true, volume: 0.6 });
          on ? audioEl.play().catch(() => {}) : audioEl.pause();
        } else {
          on ? startSynth() : stopSynth();
        }
        return playing;
      },
    };
  })();

  // ---------- Gate ----------
  function setupGate() {
    const gate = $("#gate"), btn = $("#openBtn"), music = $("#musicBtn");
    const setMusic = (on) => {
      music.setAttribute("aria-pressed", String(on));
      music.setAttribute("aria-label", on ? "Pause music" : "Play music");
    };
    btn.addEventListener("click", () => {
      gate.classList.add("open");
      document.body.classList.remove("locked");
      document.body.classList.add("opened");
      music.hidden = false;
      setMusic(Music.toggle(true));
      // Hero details arrive in sequence as the diya's light spreads.
      $$("#hero .reveal").forEach((el, i) => {
        el.style.setProperty("--d", `${0.45 + i * 0.12}s`);
        el.classList.add("in");
      });
      setTimeout(() => petalShower(), 700);
      setTimeout(() => gate.remove(), 2100);
    }, { once: true });
    music.addEventListener("click", (e) => {
      e.stopPropagation();
      setMusic(Music.toggle());
    });
  }

  // ---------- Countdown ----------
  function countdown() {
    const els = Object.fromEntries($$("[data-cd]").map((e) => [e.dataset.cd, e]));
    const pad = (n) => String(n).padStart(2, "0");
    const tick = () => {
      const now = Date.now();
      if (now >= CONFIG.newYear.getTime()) {
        $("#countdown").hidden = true;
        $("#cdNote").innerHTML = "Welcome to <em>2027</em>—our first year together. Thank you for celebrating with us.";
        return clearInterval(id);
      }
      const afterMuhurtham = now >= CONFIG.muhurtham.getTime();
      const target = afterMuhurtham ? CONFIG.newYear.getTime() : CONFIG.muhurtham.getTime();
      let diff = target - now;
      $("#cdNote").innerHTML = afterMuhurtham
        ? "Next stop: <em>our first midnight of 2027 together.</em>"
        : "until our <em>7:11 PM muhurtham</em>—then stay to welcome the new year together";
      const d = Math.floor(diff / 864e5); diff -= d * 864e5;
      const h = Math.floor(diff / 36e5); diff -= h * 36e5;
      const m = Math.floor(diff / 6e4); diff -= m * 6e4;
      const s = Math.floor(diff / 1e3);
      const vals = { d: pad(d), h: pad(h), m: pad(m), s: pad(s) };
      for (const k in vals) {
        if (els[k].textContent === vals[k]) continue;
        els[k].textContent = vals[k];
        els[k].classList.remove("flip");
        void els[k].offsetWidth; // restart the flip animation
        els[k].classList.add("flip");
      }
    };
    const id = setInterval(tick, 1000);
    tick();
  }

  // ---------- Calendar & maps ----------
  function links() {
    const fmt = (d) => d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
    const title = "Wedding of Dheeraj & Priyanka";
    const details = `Muhurtham at 7:11 PM IST. Your presence is our blessing.\n${location.href.split("?")[0]}`;
    $("#mapsBtn").href = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(CONFIG.mapsQuery);
    $("#gcalBtn").href = "https://calendar.google.com/calendar/render?" + new URLSearchParams({
      action: "TEMPLATE", text: title,
      dates: `${fmt(CONFIG.muhurtham)}/${fmt(CONFIG.endsAt)}`,
      details, location: CONFIG.venue,
    });
    $("#icsBtn").addEventListener("click", () => {
      const ics = [
        "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//DheerajPriyanka//Wedding//EN", "BEGIN:VEVENT",
        "UID:dheeraj-priyanka-wedding-20261231@invite",
        `DTSTAMP:${fmt(new Date())}`, `DTSTART:${fmt(CONFIG.muhurtham)}`, `DTEND:${fmt(CONFIG.endsAt)}`,
        `SUMMARY:${title}`, `DESCRIPTION:${details.replace(/\n/g, "\\n")}`,
        `LOCATION:${CONFIG.venue.replace(/,/g, "\\,")}`,
        "BEGIN:VALARM", "TRIGGER:-PT3H", "ACTION:DISPLAY", "DESCRIPTION:Wedding today at 7:11 PM", "END:VALARM",
        "END:VEVENT", "END:VCALENDAR",
      ].join("\r\n");
      const a = Object.assign(document.createElement("a"), {
        href: URL.createObjectURL(new Blob([ics], { type: "text/calendar" })),
        download: "Dheeraj-Priyanka-Wedding.ics",
      });
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    });
  }

  // ---------- Reveal, gallery lightbox, talambralu taps ----------
  function interactions() {
    // Stagger siblings so groups cascade in rather than appearing all at once.
    const groups = new Map();
    $$(".reveal").forEach((el) => {
      const list = groups.get(el.parentElement) || [];
      list.push(el);
      groups.set(el.parentElement, list);
    });
    groups.forEach((list) => list.forEach((el, i) => el.style.setProperty("--d", `${Math.min(i * 0.14, 0.7)}s`)));

    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
    }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    // Hero items are revealed by the door-opening sequence instead.
    $$(".reveal").filter((el) => !el.closest("#hero")).forEach((el) => io.observe(el));

    const lb = $("#lightbox"), lbImg = $("img", lb);
    $$(".gallery figure").forEach((f) => f.addEventListener("click", (e) => {
      e.stopPropagation();
      const img = $("img", f);
      lbImg.src = img.src; lbImg.alt = img.alt;
      lb.hidden = false;
    }));
    lb.addEventListener("click", () => { lb.hidden = true; });
    addEventListener("keydown", (e) => { if (e.key === "Escape") lb.hidden = true; });

    document.addEventListener("click", (e) => {
      if (document.body.classList.contains("locked")) return;
      if (e.target.closest("a, button, #lightbox, .gallery figure")) return;
      talambralu(e.clientX, e.clientY);
    });

    $("#talambraluBtn").addEventListener("click", (e) => {
      const r = e.currentTarget.getBoundingClientRect();
      for (let i = 0; i < 4; i++) {
        setTimeout(() => talambralu(r.left + r.width * (0.2 + 0.2 * i), r.top), i * 120);
      }
    });
  }

  // ---------- Scroll-linked effects: progress bar, timeline, parallax ----------
  function scrollFx() {
    const bar = $("#progress"), list = $(".ritual-list"), hero = $("#hero");
    let ticking = false;
    const update = () => {
      ticking = false;
      const max = document.documentElement.scrollHeight - innerHeight;
      bar.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
      const r = list.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (innerHeight * 0.65 - r.top) / r.height));
      list.style.setProperty("--p", p.toFixed(3));
      if (scrollY < innerHeight * 1.2) hero.style.setProperty("--sy", scrollY.toFixed(0));
    };
    addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
    update();
  }

  fillText();
  drawTorans();
  let rt;
  addEventListener("resize", () => { clearTimeout(rt); rt = setTimeout(drawTorans, 200); });
  stars();
  setupGate();
  countdown();
  links();
  interactions();
  scrollFx();
})();
