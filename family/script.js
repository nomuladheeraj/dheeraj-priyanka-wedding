(() => {
  "use strict";

  document.body.classList.add("js");

  const isBride = new URLSearchParams(window.location.search).get("side") === "bride";
  const coupleNames = isBride ? "Priyanka & Dheeraj" : "Dheeraj & Priyanka";
  if (isBride) {
    document.querySelectorAll("[data-bride-text]").forEach((element) => {
      element.textContent = element.dataset.brideText;
    });
    document.querySelectorAll("img[data-bride-src]").forEach((image) => {
      image.src = image.dataset.brideSrc;
    });
    document.querySelectorAll("img[data-bride-alt]").forEach((image) => {
      image.alt = image.dataset.brideAlt;
    });
    document.querySelectorAll("source[data-bride-srcset]").forEach((source) => {
      source.dataset.srcset = source.dataset.brideSrcset;
    });
    document.querySelectorAll("[data-groom-only]").forEach((element) => element.remove());

    const [groom, ampersand, bride] = document.querySelector(".invite-couple").children;
    groom.before(bride, ampersand);
    const homeLink = document.querySelector(".sitebar .monogram");
    homeLink.setAttribute("aria-label", homeLink.dataset.brideLabel);

    const guide = document.querySelector(".couple-guide-tour");
    const weddingDetailsStop = document.querySelector("#invited-by .guide-next-stop");
    const eventsLink = guide.querySelector(".guide-next");
    eventsLink.replaceWith(weddingDetailsStop.firstElementChild);
    guide.replaceWith(weddingDetailsStop);
    weddingDetailsStop.append(eventsLink);
    document.querySelector("#invited-by .family-photo-frame").after(guide);

    const calendarLink = document.querySelector("#addToCalendar");
    const calendarUrl = new URL(calendarLink.href);
    calendarUrl.searchParams.set("text", `Wedding of ${coupleNames}`);
    calendarLink.href = calendarUrl.href;
  }

  const cover = document.querySelector("#cover");
  const openButton = document.querySelector("#openInvitation");
  const sitebar = document.querySelector(".sitebar");
  const main = document.querySelector("#main-content");
  const welcomeTitle = document.querySelector("#welcome-title");
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

  sitebar.inert = true;
  main.inert = true;

  const petalColors = ["", "", "red", "white"];
  function makePetal(className = "") {
    const petal = document.createElement("span");
    petal.className = `petal ${className}`.trim();
    petal.style.left = `${Math.random() * 100}%`;
    petal.style.setProperty("--sway", `${(Math.random() - .5) * 120}px`);
    return petal;
  }

  const heroToranam = document.querySelector(".hero-toranam");
  if (heroToranam) {
    const count = Math.max(9, Math.min(25, Math.round(window.innerWidth / 52)));
    for (let index = 0; index < count; index += 1) {
      const item = document.createElement("i");
      item.className = index % 2 === 0 ? "leaf" : "flower";
      heroToranam.appendChild(item);
    }
  }

  const petalField = document.querySelector(".petal-field");
  if (petalField && !reducedMotion) {
    for (let index = 0; index < 14; index += 1) {
      const petal = makePetal(petalColors[index % petalColors.length]);
      petal.style.animationDuration = `${9 + Math.random() * 8}s`;
      petal.style.animationDelay = `${-Math.random() * 16}s`;
      petalField.appendChild(petal);
    }
  }

  function petalBurst() {
    const layer = document.createElement("div");
    layer.className = "petal-burst";
    layer.setAttribute("aria-hidden", "true");
    for (let index = 0; index < 46; index += 1) {
      const petal = makePetal(petalColors[index % petalColors.length]);
      petal.style.top = `${-5 - Math.random() * 25}vh`;
      petal.style.setProperty("--dur", `${2.4 + Math.random() * 2.2}s`);
      petal.style.setProperty("--spin", `${(Math.random() > .5 ? 1 : -1) * (360 + Math.random() * 360)}deg`);
      petal.style.animationDelay = `${Math.random() * .7}s`;
      layer.appendChild(petal);
    }
    document.body.appendChild(layer);
    window.setTimeout(() => layer.remove(), 5600);
  }

  const music = document.querySelector("#weddingMusic");
  const musicControls = document.querySelector("#musicControls");
  const musicToggle = document.querySelector("#musicToggle");
  const musicStatus = document.querySelector("#musicStatus");

  function syncMusicButton() {
    const label = music.paused ? "Play music" : "Pause music";
    musicToggle.setAttribute("aria-label", label);
    musicToggle.title = label;
    musicToggle.classList.toggle("is-playing", !music.paused);
  }

  async function playMusic() {
    musicStatus.textContent = "";
    try {
      await music.play();
    } catch (error) {
      if (error.name === "AbortError" && music.paused) return;
      console.error("Could not play the invitation music.", error);
      musicStatus.textContent = "Could not play the music. Tap Play to try again.";
      syncMusicButton();
    }
  }

  music.addEventListener("play", syncMusicButton);
  music.addEventListener("pause", syncMusicButton);
  musicToggle.addEventListener("click", () => {
    if (music.paused) playMusic();
    else music.pause();
  });

  openButton.addEventListener("click", () => {
    cover.classList.add("open");
    playMusic();
    if (!reducedMotion) petalBurst();
    sitebar.inert = false;
    main.inert = false;
    document.body.classList.add("opened");
    window.setTimeout(() => {
      cover.hidden = true;
      cover.setAttribute("aria-hidden", "true");
      musicControls.hidden = false;
      welcomeTitle.focus({ preventScroll: true });
    }, reducedMotion ? 20 : 1550);
  }, { once: true });

  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          currentObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealItems.forEach((item) => observer.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add("is-visible"));
  }

  const weddingTime = new Date("2026-12-31T19:11:00+05:30").getTime();
  const countdownMessage = document.querySelector("#countdownMessage");
  const countdownUnits = {
    days: document.querySelector('[data-unit="days"]'),
    hours: document.querySelector('[data-unit="hours"]'),
    minutes: document.querySelector('[data-unit="minutes"]'),
    seconds: document.querySelector('[data-unit="seconds"]'),
  };
  const pad = (value) => String(value).padStart(2, "0");
  let countdownTimer;

  function setUnit(element, value) {
    if (element.textContent === value) return;
    element.textContent = value;
    if (reducedMotion) return;
    element.classList.remove("tick");
    void element.offsetWidth;
    element.classList.add("tick");
  }

  function updateCountdown() {
    const remaining = Math.max(0, Math.floor((weddingTime - Date.now()) / 1000));
    setUnit(countdownUnits.days, pad(Math.floor(remaining / 86400)));
    setUnit(countdownUnits.hours, pad(Math.floor((remaining % 86400) / 3600)));
    setUnit(countdownUnits.minutes, pad(Math.floor((remaining % 3600) / 60)));
    setUnit(countdownUnits.seconds, pad(remaining % 60));
    if (remaining === 0) {
      countdownMessage.textContent = "The auspicious moment is here. Celebrate with us!";
      if (countdownTimer) window.clearInterval(countdownTimer);
    }
  }

  updateCountdown();
  countdownTimer = window.setInterval(updateCountdown, 1000);

  const photoDialog = document.querySelector("#photoDialog");
  const dialogImage = document.querySelector("#dialogImage");
  const dialogCaption = document.querySelector("#dialogCaption");
  document.querySelectorAll(".photo-card[data-photo]").forEach((photo) => {
    photo.addEventListener("click", () => {
      dialogImage.src = photo.dataset.photo;
      dialogImage.alt = photo.querySelector("img").alt;
      dialogCaption.textContent = photo.dataset.caption;
      photoDialog.showModal();
    });
  });
  document.querySelector("#closePhoto").addEventListener("click", () => photoDialog.close());
  photoDialog.addEventListener("click", (event) => {
    if (event.target === photoDialog) photoDialog.close();
  });

  const blessingButton = document.querySelector("#blessingButton");
  const blessingResponse = document.querySelector("#blessingResponse");
  const talambraluKinds = ["", "", "", "", "pearl", "kumkum", "petal"];
  let showerCount = 0;

  function showerTalambralu() {
    const layer = document.createElement("div");
    layer.className = "talambralu-rain";
    layer.setAttribute("aria-hidden", "true");
    const button = blessingButton.getBoundingClientRect();
    const originX = button.left + button.width / 2;
    const originY = button.top + button.height / 2;

    for (let index = 0; index < 140; index += 1) {
      const grain = document.createElement("span");
      const kind = talambraluKinds[index % talambraluKinds.length];
      grain.className = `rice-grain ${kind}`.trim();
      if (index < 40) {
        // Burst outward from the button as if thrown by both hands.
        const angle = -Math.PI / 2 + (Math.random() - .5) * Math.PI * 1.4;
        const distance = 120 + Math.random() * 260;
        grain.style.left = `${originX}px`;
        grain.style.top = `${originY}px`;
        grain.style.setProperty("--dx", `${Math.cos(angle) * distance}px`);
        grain.style.setProperty("--dy", `${Math.sin(angle) * distance}px`);
        grain.style.setProperty("--fall", `${260 + Math.random() * 280}px`);
        grain.classList.add("burst");
      } else {
        grain.style.left = `${Math.random() * 100}vw`;
        grain.style.top = `${-4 - Math.random() * 18}vh`;
        grain.style.setProperty("--dx", `${(Math.random() - .5) * 140}px`);
        grain.style.animationDelay = `${Math.random() * .9}s`;
      }
      grain.style.setProperty("--turn", `${(Math.random() - .5) * 900}deg`);
      grain.style.setProperty("--dur", `${2.2 + Math.random() * 1.8}s`);
      layer.appendChild(grain);
    }
    document.body.appendChild(layer);
    window.setTimeout(() => layer.remove(), 5200);
  }

  blessingButton.addEventListener("click", () => {
    showerTalambralu();
    showerCount += 1;
    blessingResponse.textContent = showerCount === 1
      ? `A shower of blessings for ${coupleNames}. Thank you!`
      : `${showerCount} showers of blessings! The couple feels the love.`;
    blessingButton.classList.remove("pulse");
    void blessingButton.offsetWidth;
    blessingButton.classList.add("pulse");
  });

  const progress = document.querySelector(".scroll-progress");
  let progressQueued = false;
  function updateProgress() {
    progressQueued = false;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
  }
  window.addEventListener("scroll", () => {
    if (!progressQueued) {
      progressQueued = true;
      window.requestAnimationFrame(updateProgress);
    }
  }, { passive: true });
  updateProgress();

  const shareButton = document.querySelector("#shareButton");
  const shareStatus = document.querySelector("#shareStatus");
  shareButton.addEventListener("click", async () => {
    const url = new URL(window.location.pathname, window.location.origin);
    if (isBride) url.searchParams.set("side", "bride");
    const text = `You're invited to the wedding of ${coupleNames} · 31 Dec 2026, 7:11 PM · B Convention Center, Jaggayyapeta`;
    if (navigator.share) {
      try {
        await navigator.share({ title: `${coupleNames} · Wedding Invitation`, text, url: url.href });
        return;
      } catch (error) {
        if (error.name === "AbortError") return;
      }
    }
    window.open(`https://wa.me/?text=${encodeURIComponent(`${text}\n${url}`)}`, "_blank", "noopener");
    shareStatus.textContent = "Opening WhatsApp to share…";
  });
})();
