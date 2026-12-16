// Contingut estructurat de les seccions principals de la portada.
// Les dades viuen a src/locales/{ca,es,en}/common.json sota la clau "aboutPage".
// Aquest fitxer no importa res de React: també el fa servir vite.config.ts
// per injectar l'HTML estàtic i el JSON-LD a index.html (per a crawlers sense JS).

export interface AboutItem { title: string; text: string }
export interface AboutServiceItem extends AboutItem {
  id: string;
  tag?: string;
  summary?: string;
}
export interface AboutSectorItem {
  id: string;
  tab: string;
  title: string;
  pain: string;
  solution: string;
  metric: string;
  services: string[];
}
export interface AboutCaseStudy {
  id: string;
  sector: string;
  badge: string;
  title: string;
  challenge: string;
  solution: string;
  outcome: string;
  tags: string[];
  serviceId: string;
}
export interface AboutMember { name: string; role: string; bio: string; linkedin?: string }
export interface AboutFactRow { key: string; label: string; value: string; href?: string }
export interface AboutFaqItem { q: string; a: string }

export interface AboutContent {
  eyebrow: string;
  title: string;
  valueProp: string;
  ctaPrimary: string;
  ctaSecondary: string;
  highlights: { value: string; label: string }[];
  what: {
    title: string;
    subtitle?: string;
    showMore: string;
    showLess: string;
    pageLink: string;
    items: AboutServiceItem[];
  };
  sectors?: {
    eyebrow: string;
    title: string;
    cta: string;
    painLabel?: string;
    solutionLabel?: string;
    items: AboutSectorItem[];
  };
  different: { title: string; items: AboutItem[] };
  cases?: {
    eyebrow: string;
    title: string;
    subtitle: string;
    challengeLabel: string;
    solutionLabel: string;
    outcomeLabel: string;
    items: AboutCaseStudy[];
  };
  who: { title: string; items: string[] };
  team: { title: string; story: string; composition: string; linkedinLabel: string; members: AboutMember[] };
  how: { title: string; steps: AboutItem[]; channels: string };
  facts: { title: string; rows: AboutFactRow[] };
  faq: { title: string; items: AboutFaqItem[] };
}

export const ABOUT_SECTION_IDS = {
  what: 'about-what',
  cases: 'cases',
  different: 'about-different',
  who: 'about-who',
  team: 'about-team',
  how: 'about-how',
  facts: 'key-facts',
  faq: 'faq',
} as const;

export const visibleFacts = (rows: AboutFactRow[]) => rows.filter((r) => r.value && r.value.trim() !== '');

const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/**
 * HTML semàntic i sense estils de les seccions, alineat amb el que pinta React.
 * Es posa dins de <div id="root"> perquè els crawlers que no executen JavaScript
 * (GPTBot, ClaudeBot, PerplexityBot...) el puguin llegir. React el substitueix en muntar-se.
 */
export function renderAboutStaticHtml(c: AboutContent, serviceHref?: (id: string) => string): string {
  const id = ABOUT_SECTION_IDS;
  const parts: string[] = [];
  parts.push(`<section id="about-static" aria-label="${esc(c.eyebrow)}">`);

  parts.push(`<h2 id="${id.what}">${esc(c.what.title)}</h2>`);
  if (c.what.subtitle) parts.push(`<p>${esc(c.what.subtitle)}</p>`);
  for (const s of c.what.items) {
    parts.push(serviceHref ? `<h3><a href="${esc(serviceHref(s.id))}">${esc(s.title)}</a></h3>` : `<h3>${esc(s.title)}</h3>`);
    if (s.summary) parts.push(`<p>${esc(s.summary)}</p>`);
  }

  if (c.cases) {
    parts.push(`<h2 id="${id.cases}">${esc(c.cases.title)}</h2>`);
    parts.push(`<p>${esc(c.cases.subtitle)}</p>`);
    for (const cs of c.cases.items) {
      parts.push(`<h3>${esc(cs.title)} (${esc(cs.sector)})</h3>`);
      parts.push(`<p>${esc(cs.challenge)} ${esc(cs.solution)} ${esc(cs.outcome)}</p>`);
    }
  }

  if (c.sectors) {
    parts.push(`<h2 id="${id.who}">${esc(c.sectors.title)}</h2>`);
    for (const sec of c.sectors.items) {
      parts.push(`<h3>${esc(sec.tab)} — ${esc(sec.title)}</h3><p>${esc(sec.pain)} ${esc(sec.solution)}</p>`);
    }
  }

  parts.push(`<h2 id="${id.different}">${esc(c.different.title)}</h2>`);
  for (const d of c.different.items) parts.push(`<h3>${esc(d.title)}</h3><p>${esc(d.text)}</p>`);

  parts.push(`<h2 id="${id.how}">${esc(c.how.title)}</h2><ol>`);
  for (const s of c.how.steps) parts.push(`<li><strong>${esc(s.title)}</strong>: ${esc(s.text)}</li>`);
  parts.push('</ol>');

  parts.push(`<h2 id="${id.team}">${esc(c.team.title)}</h2>`);
  if (c.team.story) parts.push(`<p>${esc(c.team.story)}</p>`);
  if (c.team.composition) parts.push(`<p>${esc(c.team.composition)}</p>`);
  for (const m of c.team.members) {
    parts.push(`<h3>${esc(m.name)}</h3><p>${esc(m.role)}. ${esc(m.bio)}</p>`);
    if (m.linkedin) parts.push(`<p><a href="${esc(m.linkedin)}">LinkedIn</a></p>`);
  }

  parts.push(`<h2 id="${id.faq}">${esc(c.faq.title)}</h2>`);
  for (const f of c.faq.items) parts.push(`<h3>${esc(f.q)}</h3><p>${esc(f.a)}</p>`);

  parts.push('</section>');
  return parts.join('');
}
