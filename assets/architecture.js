// Contents list of the design pages: open beside the text on wide screens, folded away on phones, current section marked.
// The pages work without it (the list is then opened by hand).
(() => {
  const toc = document.querySelector(".arch-toc");
  if (!toc) return;
  const wide = window.matchMedia("(min-width: 900px)");
  const fit = () => { toc.open = wide.matches; };
  fit();
  wide.addEventListener("change", fit);

  const links = new Map([...toc.querySelectorAll("a")].map((a) => [a.getAttribute("href").slice(1), a]));
  toc.addEventListener("click", (event) => {
    if (event.target.closest("a") && !wide.matches) toc.open = false;
  });
  if (!("IntersectionObserver" in window)) return;
  const targets = [...links.keys()].map((id) => document.getElementById(id)).filter(Boolean);
  let current;
  const mark = () => {
    let found = targets[0];
    for (const target of targets) if (target.getBoundingClientRect().top <= 120) found = target;
    const link = found && links.get(found.id);
    if (!link || link === current) return;
    if (current) current.classList.remove("is-current");
    link.classList.add("is-current");
    current = link;
    if (wide.matches) toc.scrollTop = link.offsetTop - toc.clientHeight / 2;
  };
  const observer = new IntersectionObserver(mark, { rootMargin: "-110px 0px -60% 0px", threshold: [0, 1] });
  targets.forEach((target) => observer.observe(target));
  let queued = false;
  window.addEventListener("scroll", () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => { queued = false; mark(); });
  }, { passive: true });
  mark();
})();
