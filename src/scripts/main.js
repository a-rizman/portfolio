// js za stran: aktivni razdelek, meni na telefonu, filtri in obrazec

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

// meni na telefonu, gumb odpre in zapre seznam
const menu = document.getElementById('menu');
const menuBtn = menu?.querySelector('.menu-btn');
const setMenu = (odprt) => {
  menu.classList.toggle('open', odprt);
  menuBtn.setAttribute('aria-expanded', String(odprt));
};
if (menuBtn) {
  menuBtn.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
  // zapre se ko izbereš razdelek, z esc ali klikom drugam
  menu.querySelectorAll('.side-nav a').forEach((a) => a.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menu.classList.contains('open')) {
      setMenu(false);
      menuBtn.focus();
    }
  });
  document.addEventListener('click', (e) => !menu.contains(e.target) && setMenu(false));
}

// filtri projektov
const buttons = document.querySelectorAll('[data-filter]');
buttons.forEach((b) =>
  b.addEventListener('click', () => {
    const f = b.dataset.filter;
    buttons.forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    document.querySelectorAll('.project').forEach((p) => {
      p.hidden = f !== 'vse' && p.dataset.cat !== f;
    });
  }),
);

// kontaktni obrazec, pošlje sporočilo prek web3forms.com
const form = document.getElementById('contact-form');
if (form) {
  const msg = form.querySelector('.form-msg');
  const gumb = form.querySelector('button[type="submit"]');
  const pokazi = (besedilo, stanje) => {
    msg.textContent = besedilo;
    msg.dataset.state = stanje;
  };
  form.addEventListener('submit', async (ev) => {
    ev.preventDefault();
    if (!form.checkValidity()) {
      pokazi(form.dataset.napaka, 'error');
      form.querySelector(':invalid')?.focus();
      return;
    }
    const d = new FormData(form);
    gumb.disabled = true;
    pokazi(form.dataset.posiljam, 'ok');
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: form.dataset.kljuc,
          subject: `Portfolio: ${d.get('zadeva')}`,
          from_name: d.get('ime'),
          name: d.get('ime'),
          email: d.get('email'),
          message: d.get('sporocilo'),
          botcheck: d.has('botcheck'),
        }),
      });
      const odgovor = await res.json();
      if (!res.ok || !odgovor.success) throw new Error(odgovor.message);
      form.reset();
      pokazi(form.dataset.poslano, 'ok');
    } catch {
      pokazi(`${form.dataset.niPoslano} ${form.dataset.email}.`, 'error');
    } finally {
      gumb.disabled = false;
    }
  });
}
