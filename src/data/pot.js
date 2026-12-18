// pred pot doda base iz astro.config.mjs
// na github pages je stran pod /portfolio/, ko bo domena se base samo odstrani v configu
export const pot = (p) => (p ? import.meta.env.BASE_URL.replace(/\/$/, '') + p : p);
