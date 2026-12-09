// Formulário → WhatsApp. Nada é enviado a servidor; validação inline (SPEC §5.11 / §8).
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// remove caracteres de controle e normaliza espaços
const clean = (s: string) =>
  s.replace(/[\r\n\t]+/g, ' ').replace(/[\u0000-\u001F\u007F-\u009F​-‏‪-‮⁦-⁩]/g, '').replace(/\s{2,}/g, ' ').trim();

export function isValidContact(v: string): boolean {
  if (EMAIL.test(v)) return true;
  if (/[a-zA-Z@]/.test(v)) return false;
  let d = v.replace(/\D/g, '');
  if ((d.length === 12 || d.length === 13) && d.startsWith('55')) d = d.slice(2);
  return d.length === 10 || d.length === 11;
}

export function buildMessage(name: string, contact: string, interest: string, message: string) {
  return `Olá, Dr. Alexandre Torelli! Meu nome é ${name}. Contato: ${contact}. Interesse: ${interest}.` + (message ? ` Mensagem: ${message}` : '');
}

export function initForm() {
  const form = document.querySelector<HTMLFormElement>('[data-form]');
  if (!form) return;
  const wa = form.dataset.wa || 'https://wa.me/5511950889555';
  const nameEl = form.querySelector<HTMLInputElement>('#f-name')!;
  const contactEl = form.querySelector<HTMLInputElement>('#f-contact')!;
  const interestEl = form.querySelector<HTMLSelectElement>('#f-interest')!;
  const msgEl = form.querySelector<HTMLTextAreaElement>('#f-msg')!;
  const counter = form.querySelector<HTMLElement>('[data-counter]');
  const status = form.querySelector<HTMLElement>('[data-status]')!;

  type F = HTMLInputElement | HTMLSelectElement;
  const rules: [F, (v: string) => boolean][] = [
    [nameEl, (v) => clean(v).length >= 2],
    [contactEl, (v) => isValidContact(clean(v))],
    [interestEl, (v) => v !== ''],
  ];

  const setError = (el: F, bad: boolean) => {
    const err = form.querySelector<HTMLElement>(`#${el.id}-e`)!;
    el.setAttribute('aria-invalid', String(bad));
    err.textContent = bad ? el.dataset.err || 'Campo inválido.' : '';
    return !bad;
  };
  const check = (el: F, fn: (v: string) => boolean) => setError(el, !fn(el.value));

  rules.forEach(([el, fn]) => {
    el.addEventListener('blur', () => check(el, fn));
    el.addEventListener('input', () => { if (el.getAttribute('aria-invalid') === 'true') check(el, fn); });
    el.addEventListener('change', () => check(el, fn));
  });
  msgEl.addEventListener('input', () => { if (counter) counter.textContent = `${msgEl.value.length}/600`; });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    status.textContent = '';
    status.querySelectorAll('a').forEach((a) => a.remove());
    let firstBad: F | null = null;
    for (const [el, fn] of rules) {
      if (!check(el, fn) && !firstBad) firstBad = el;
    }
    if (firstBad) { firstBad.focus(); return; }

    const text = buildMessage(clean(nameEl.value), clean(contactEl.value), clean(interestEl.value), clean(msgEl.value.slice(0, 600)));
    const url = `${wa}?text=${encodeURIComponent(text)}`;
    status.textContent = 'Abrindo o WhatsApp com sua mensagem.';
    window.open(url, '_blank', 'noopener,noreferrer');
  });
}
