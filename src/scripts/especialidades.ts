// Especialidades em "índice editorial": accordion ARIA + foto sticky com crossfade (desktop).
export function initEspecialidades() {
  const root = document.querySelector<HTMLElement>('[data-spec]');
  if (!root) return;
  const items = Array.from(root.querySelectorAll<HTMLElement>('.spec-item'));
  const buttons = items.map((li) => li.querySelector<HTMLButtonElement>('.spec-btn')!);
  const figures = Array.from(root.querySelectorAll<HTMLElement>('[data-spec-stage] figure'));
  const stage = root.querySelector<HTMLElement>('[data-spec-stage]');
  root.classList.add('is-enhanced');

  const hoverable = window.matchMedia('(hover: hover) and (min-width: 1024px)');

  const activate = (i: number, focus = false) => {
    items.forEach((li, k) => {
      const on = k === i;
      li.classList.toggle('is-open', on);
      buttons[k].setAttribute('aria-expanded', String(on));
    });
    figures.forEach((f, k) => f.classList.toggle('is-active', k === i));
    if (focus) buttons[i].focus();
  };
  const current = () => items.findIndex((li) => li.classList.contains('is-open'));
  activate(Math.max(0, current()));

  buttons.forEach((b, i) => {
    b.addEventListener('click', () => {
      // clique no item aberto no mobile fecha; no desktop mantém sempre um ativo
      if (items[i].classList.contains('is-open') && !hoverable.matches && window.innerWidth < 1024) {
        items[i].classList.remove('is-open');
        b.setAttribute('aria-expanded', 'false');
      } else activate(i);
    });
    // hover/foco ativa (desktop com mouse)
    // só movimento real do mouse (rolagens/layout sob o cursor parado geram eventos sintéticos com movement 0)
    b.addEventListener('mousemove', (e) => {
      if (hoverable.matches && (e.movementX || e.movementY) && !items[i].classList.contains('is-open')) activate(i);
    });
    b.addEventListener('focus', () => { if (window.innerWidth >= 1024 && !b.matches(':active')) activate(i); });
    b.addEventListener('keydown', (e) => {
      const k = e.key;
      let n = -1;
      if (k === 'ArrowDown') n = (i + 1) % items.length;
      else if (k === 'ArrowUp') n = (i - 1 + items.length) % items.length;
      else if (k === 'Home') n = 0;
      else if (k === 'End') n = items.length - 1;
      if (n >= 0) { e.preventDefault(); activate(n, true); }
    });
  });

  // âncoras por hash (#implante-hormonal, #implante-capilar-card)
  const fromHash = () => {
    const id = decodeURIComponent(location.hash.slice(1));
    if (!id) return;
    const i = items.findIndex((li) => li.id === id);
    if (i < 0) return;
    activate(i);
    requestAnimationFrame(() => items[i].scrollIntoView({ block: 'center' }));
  };
  window.addEventListener('hashchange', fromHash);
  fromHash();

  // Pré-carrega as demais fotos quando a seção entra no viewport
  if (stage && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver((en) => {
      if (!en[0].isIntersecting) return;
      stage.querySelectorAll<HTMLImageElement>('img').forEach((img) => { img.loading = 'eager'; });
      io.disconnect();
    }, { rootMargin: '400px 0px' });
    io.observe(root);
  }
}
