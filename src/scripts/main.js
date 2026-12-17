// js za stran, deluje tudi brez njega

// aktivni razdelek v meniju
const links = document.querySelectorAll('[data-nav]');
const sections = [...document.querySelectorAll('main section[id]')];
const setActive = (id) =>
  links.forEach((a) => {
    const on = a.dataset.nav === id;
    a.classList.toggle('active', on);
    if (on) a.setAttribute('aria-current', 'true');
    else a.removeAttribute('aria-current');
  });

const spy = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => e.isIntersecting && setActive(e.target.id));
  },
  { rootMargin: '-45% 0px -50% 0px' },
);
sections.forEach((s) => spy.observe(s));
setActive(location.hash.slice(1) || sections[0]?.id);

// filtri projektov
const buttons = document.querySelectorAll('[data-filter]');
buttons.forEach((b) =>
  b.addEventListener('click', () => {
    const f = b.dataset.filter;
    buttons.forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    document.querySelectorAll('.project').forEach((p) => {
      p.hidden = f !== 'Vse' && p.dataset.cat !== f;
    });
  }),
);

// kontaktni obrazec, zaenkrat odpre mail program
// TODO: ko bo server zamenjaj mailto s fetch na svoj api
const form = document.getElementById('contact-form');
if (form) {
  const msg = form.querySelector('.form-msg');
  form.addEventListener('submit', (ev) => {
    ev.preventDefault();
    if (!form.checkValidity()) {
      msg.textContent = 'Prosim, izpolni vsa polja in vpiši veljaven e-poštni naslov.';
      msg.dataset.state = 'error';
      form.querySelector(':invalid')?.focus();
      return;
    }
    const d = new FormData(form);
    const body = `${d.get('sporocilo')}\n\n— ${d.get('ime')} (${d.get('email')})`;
    const url =
      `mailto:${form.dataset.email}` +
      `?subject=${encodeURIComponent(d.get('zadeva'))}` +
      `&body=${encodeURIComponent(body)}`;
    window.location.href = url;
    msg.textContent = 'Odpiram tvoj e-poštni program …';
    msg.dataset.state = 'ok';
  });
}

// prenesi cv, odpre tiskanje (shrani kot pdf)
document.querySelectorAll('[data-print]').forEach((b) => b.addEventListener('click', () => window.print()));
