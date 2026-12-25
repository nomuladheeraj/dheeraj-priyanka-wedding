(() => {
  const clipObserver = "IntersectionObserver" in window ? new IntersectionObserver((entries, observer) => {
    for (const { target, intersectionRatio } of entries) {
      if (intersectionRatio < 0.6) continue;
      const source = target.querySelector("source[data-srcset]");
      source.srcset = source.dataset.srcset;
      observer.unobserve(target);
    }
  }, { threshold: 0.6 }) : null;

  document.querySelectorAll(".couple-clip").forEach((clip) => {
    const source = clip.querySelector("source");
    const image = clip.querySelector("img");
    image.addEventListener("error", () => {
      if (!source.srcset || image.currentSrc === image.src) return;
      console.warn(`Could not load the couple animation: ${source.srcset}`);
      source.removeAttribute("srcset");
    });
    if (!source.dataset.srcset) return;
    if (clipObserver) clipObserver.observe(clip);
    else source.srcset = source.dataset.srcset;
  });
})();
