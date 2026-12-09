// Revelações discretas (SPEC §4.4): títulos de seção, linha da timeline, fade das fotos.
// Tudo nasce visível: só "arma" o estado inicial quando o elemento ainda está fora da tela.
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export function initReveal() {
  const below = (el: Element) => el.getBoundingClientRect().top > window.innerHeight * 0.92;

  if (!reduce && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        const el = en.target as HTMLElement;
        if (el.hasAttribute('data-reveal')) { el.classList.remove('rv-armed'); el.classList.add('rv-in'); }
        if (el.hasAttribute('data-timeline')) { el.classList.add('is-in'); }
        io.unobserve(el);
      });
    }, { threshold: 0.2, rootMargin: '0px 0px -8% 0px' });

    document.querySelectorAll<HTMLElement>('[data-reveal]').forEach((el) => {
      if (below(el)) { el.classList.add('rv-armed'); io.observe(el); }
    });
    document.querySelectorAll<HTMLElement>('[data-timeline]').forEach((el) => {
      el.classList.add('is-armed');
      io.observe(el);
    });
  }

  // Fade-in de 400ms no load das imagens (fundo petróleo enquanto carrega)
  document.querySelectorAll<HTMLImageElement>('.ph img').forEach((img) => {
    if (img.complete) return;
    img.style.opacity = '0';
    const done = () => { img.style.opacity = ''; };
    img.addEventListener('load', done, { once: true });
    img.addEventListener('error', done, { once: true });
  });
}
