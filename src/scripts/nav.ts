// Header: estado de rolagem, esconder/mostrar, scroll-spy com sublinhado deslizante, menu mobile com foco preso.
const FOCUSABLE = 'a[href], button:not([disabled])';

export function initNav() {
  const header = document.querySelector<HTMLElement>('[data-header]');
  const drawer = document.querySelector<HTMLElement>('[data-drawer]');
  const btn = document.querySelector<HTMLButtonElement>('[data-menu-btn]');
  const nav = document.querySelector<HTMLElement>('[data-nav]');
  const ink = document.querySelector<HTMLElement>('[data-nav-ink]');
  if (!header || !drawer || !btn) return;

  const mq = window.matchMedia('(min-width: 1024px)');
  let open = false;

  /* ── Menu mobile ── */
  const setOpen = (v: boolean, restoreFocus = true) => {
    if (open === v) return;
    open = v;
    drawer.classList.toggle('is-open', v);
    header.classList.toggle('menu-open', v);
    btn.setAttribute('aria-expanded', String(v));
    btn.setAttribute('aria-label', v ? 'Fechar menu' : 'Abrir menu');
    document.documentElement.style.overflow = v ? 'hidden' : '';
    document.body.style.overflow = v ? 'hidden' : '';
    if (v) {
      drawer.querySelector<HTMLElement>('a.d-link')?.focus({ preventScroll: true });
    } else if (restoreFocus) {
      btn.focus({ preventScroll: true });
    }
  };
  btn.addEventListener('click', () => setOpen(!open));
  drawer.addEventListener('click', (e) => {
    const t = e.target as HTMLElement;
    if (t.closest('a')) setOpen(false, false); // link fecha; o navegador faz a rolagem da âncora
    else if (!t.closest('.drawer-in')) setOpen(false); // clique fora
  });
  document.addEventListener('keydown', (e) => {
    if (!open) return;
    if (e.key === 'Escape') { e.preventDefault(); setOpen(false); return; }
    if (e.key !== 'Tab') return;
    const items = [btn, ...Array.from(drawer.querySelectorAll<HTMLElement>(FOCUSABLE))];
    const first = items[0], last = items[items.length - 1];
    const a = document.activeElement;
    if (e.shiftKey && a === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && a === last) { e.preventDefault(); first.focus(); }
    else if (!items.includes(a as HTMLElement)) { e.preventDefault(); first.focus(); }
  });
  mq.addEventListener('change', () => { if (mq.matches) setOpen(false, false); });

  /* ── Rolagem: fundo + esconder ao descer ── */
  let lastY = window.scrollY;
  // Ao navegar por âncora o header não se esconde (o destino fica sempre com a navegação à vista)
  let lockHide = false;
  let lockTimer: number | undefined;
  const lock = () => {
    lockHide = true; header.classList.remove('is-hidden');
    window.clearTimeout(lockTimer);
    lockTimer = window.setTimeout(() => { lockHide = false; }, 1600);
  };
  document.addEventListener('click', (e) => {
    if ((e.target as HTMLElement).closest('a[href^="#"]')) lock();
  });
  window.addEventListener('scroll', () => { if (lockHide) { window.clearTimeout(lockTimer); lockTimer = window.setTimeout(() => { lockHide = false; }, 400); } }, { passive: true });
  let ticking = false;
  const onScroll = () => {
    const y = window.scrollY;
    header.classList.toggle('is-scrolled', y > 24);
    if (!open) {
      const goingDown = y > lastY + 4;
      const goingUp = y < lastY - 4;
      if (goingDown && y > 600 && !lockHide && !header.contains(document.activeElement)) header.classList.add('is-hidden');
      else if (goingUp || y <= 600) header.classList.remove('is-hidden');
    }
    if (Math.abs(y - lastY) > 4) lastY = y;
    spy();
    ticking = false;
  };

  /* ── Scroll-spy ── */
  const links = nav ? Array.from(nav.querySelectorAll<HTMLAnchorElement>('a[href^="#"]')) : [];
  const targets = links.map((a) => document.querySelector<HTMLElement>(a.getAttribute('href')!));
  let current = -1;
  const moveInk = (i: number) => {
    if (!ink) return;
    if (i < 0) { ink.style.opacity = '0'; return; }
    const a = links[i];
    ink.style.width = `${a.offsetWidth - 24}px`;
    ink.style.transform = `translateX(${a.offsetLeft + 12}px)`;
    ink.style.opacity = '1';
  };
  const spy = () => {
    const line = window.innerHeight * 0.35;
    let idx = -1;
    targets.forEach((t, i) => {
      if (!t) return;
      const r = t.getBoundingClientRect();
      if (r.top <= line && r.bottom > line) idx = i;
    });
    if (idx === current) return;
    current = idx;
    links.forEach((a, i) => (i === idx ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')));
    moveInk(idx);
  };
  window.addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  window.addEventListener('resize', () => moveInk(current), { passive: true });
  // Esconder o header nunca atrapalha quem navega por teclado
  header.addEventListener('focusin', () => header.classList.remove('is-hidden'));
  onScroll();
}
