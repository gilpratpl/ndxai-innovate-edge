import { useRef, useState, type ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui/button';
import { ArrowRight, ArrowUpRight, CheckCircle2, ChevronDown, Cog, Linkedin, Zap } from 'lucide-react';
import { ABOUT_SECTION_IDS as IDS, type AboutContent, type AboutServiceItem } from '@/lib/about';
import { pagePath, type ServiceId } from '@/lib/pages';
import { currentLang } from '@/lib/route';
import { serviceIcons } from '@/components/serviceIcons';
import { ServiceVisual } from '@/components/ServiceVisual';
import { Reveal } from '@/components/Reveal';
import { useElementScrollProgress } from '@/hooks/use-scroll-progress';
import member1 from '@/assets/team/member-1.webp';
import member2 from '@/assets/team/member-2.webp';
import member3 from '@/assets/team/member-3.webp';
import member4 from '@/assets/team/member-4.webp';
import member5 from '@/assets/team/member-5.webp';

// Les fotos van per ordre, igual que aboutPage.team.members als JSON d'idiomes
const memberImages = [member1, member2, member3, member4, member5];

const scrollToSection = (id: string) => {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
};

const SectionTag = ({ index, label, dark = false }: { index: string; label: string; dark?: boolean }) => (
  <div className="inline-flex items-center gap-2 mb-3">
    <span
      className={`font-mono text-xs font-semibold px-2 py-0.5 rounded-md ${
        dark
          ? 'bg-cyan-400/15 text-cyan-300 border border-cyan-400/30'
          : 'bg-primary/10 text-primary border border-primary/20'
      }`}
    >
      {index}
    </span>
    <span className={`font-mono text-xs uppercase tracking-widest ${dark ? 'text-slate-400' : 'text-muted-foreground'}`}>
      {label}
    </span>
  </div>
);

const SubHeading = ({ id, children, className = '' }: { id: string; children: ReactNode; className?: string }) => (
  <h2 id={id} className={`scroll-mt-28 text-3xl md:text-4xl font-bold tracking-tight ${className}`}>
    {children}
  </h2>
);

// Targeta de servei simplificada, visual i clicable directament cap a la pàgina SEO del servei.
const ServiceCard = ({
  item,
  index,
  pageLink,
}: {
  item: AboutServiceItem;
  index: number;
  pageLink: string;
}) => {
  const Icon = serviceIcons[item.id] ?? Cog;
  const href = pagePath(currentLang, { kind: 'service', id: item.id as ServiceId });
  const summary = item.summary || item.text.split('\n')[0];

  return (
    <a
      href={href}
      className="group flex flex-col overflow-hidden rounded-2xl border border-border/80 bg-card transition-all duration-300 hover:border-primary/60 hover:shadow-xl hover:-translate-y-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
    >
      {/* Visual tècnic SVG propi (pantalla integrada en marc net) */}
      <div className="p-3 pb-0">
        <div className="relative rounded-xl bg-slate-900 dark:bg-slate-950 px-3.5 pt-3.5 pb-2.5 border border-slate-800/80 overflow-hidden">
          <div className="absolute inset-0 bg-grid-dark opacity-60" aria-hidden="true" />
          <div className="relative flex items-center justify-between mb-1">
            <div className="flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-primary shadow-md shadow-primary/25">
                <Icon className="h-4 w-4 text-primary-foreground" aria-hidden="true" />
              </span>
              <span className="font-mono text-[11px] text-slate-400">
                SYS-{String(index + 1).padStart(2, '0')}
              </span>
            </div>
            {item.tag && (
              <span className="rounded-full border border-cyan-400/30 bg-cyan-400/10 px-2.5 py-0.5 font-mono text-[10px] text-cyan-300">
                {item.tag}
              </span>
            )}
          </div>
          <div className="relative text-slate-200 transition-transform duration-500 group-hover:scale-[1.03]">
            <ServiceVisual id={item.id} className="h-28 w-full" />
          </div>
        </div>
      </div>

      {/* Text breu i orientat a impacte */}
      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">
          {item.title}
        </h3>
        <p className="text-sm text-muted-foreground leading-relaxed flex-1">
          {summary}
        </p>
        <div className="mt-5 pt-4 border-t border-border/60 flex items-center justify-between text-sm font-medium text-primary">
          <span>
            {pageLink}
            <span className="sr-only">: {item.title}</span>
          </span>
          <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
        </div>
      </div>
    </a>
  );
};

const About = () => {
  const { t } = useTranslation();
  const c = t('aboutPage', { returnObjects: true }) as AboutContent;
  const sectors = c.sectors;
  const [activeSectorId, setActiveSectorId] = useState(sectors?.items[0]?.id ?? 'manufacturing');
  const processRef = useRef<HTMLDivElement>(null);
  const processProgress = useElementScrollProgress(processRef);

  const activeSector = sectors?.items.find((s) => s.id === activeSectorId) ?? sectors?.items[0];
  const serviceMap = Object.fromEntries(c.what.items.map((s) => [s.id, s]));

  return (
    <div className="relative">
      {/* 1. Solucions (directament després del Hero, sense blocs introductoris repetits) */}
      <section className="py-20 md:py-28 bg-muted/30 bg-grid-industrial relative">
        <div className="container mx-auto px-4 max-w-6xl relative z-10">
          <Reveal className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="max-w-2xl">
              <SectionTag index="01" label={t('nav.services')} />
              <SubHeading id={IDS.what}>{c.what.title}</SubHeading>
              {c.what.subtitle && (
                <p className="mt-3 text-base md:text-lg text-muted-foreground leading-relaxed">
                  {c.what.subtitle}
                </p>
              )}
            </div>
          </Reveal>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {c.what.items.map((s, idx) => (
              <Reveal key={s.id} delayMs={idx * 55}>
                <ServiceCard item={s} index={idx} pageLink={c.what.pageLink} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Casos d'èxit anonimitzats (prova tècnica real i SEO) */}
      {c.cases && (
        <section className="py-20 md:py-28 bg-background border-t border-border/60">
          <div className="container mx-auto px-4 max-w-6xl">
            <Reveal className="mb-12 max-w-2xl">
              <SectionTag index="02" label={c.cases.eyebrow} />
              <SubHeading id={IDS.cases}>{c.cases.title}</SubHeading>
              <p className="mt-3 text-base md:text-lg text-muted-foreground leading-relaxed">
                {c.cases.subtitle}
              </p>
            </Reveal>

            <div className="grid gap-6 lg:grid-cols-3">
              {c.cases.items.map((cs, idx) => {
                const linkedService = serviceMap[cs.serviceId];
                return (
                  <Reveal key={cs.id} delayMs={idx * 70}>
                    <article className="group h-full flex flex-col rounded-2xl border border-border/80 bg-card p-6 transition-all duration-300 hover:border-primary/50 hover:shadow-xl">
                      <div className="flex items-center justify-between gap-2 mb-4">
                        <span className="rounded-full border border-primary/25 bg-primary/10 px-2.5 py-0.5 font-mono text-[10px] font-medium text-primary">
                          {cs.badge}
                        </span>
                        <span className="font-mono text-[11px] text-muted-foreground">
                          CASE-0{idx + 1}
                        </span>
                      </div>

                      <p className="font-mono text-xs text-muted-foreground mb-1.5">{cs.sector}</p>
                      <h3 className="text-xl font-bold leading-snug mb-5 group-hover:text-primary transition-colors">
                        {cs.title}
                      </h3>

                      <div className="space-y-3.5 text-sm flex-1">
                        <div>
                          <span className="block font-mono text-[10px] uppercase tracking-wider text-muted-foreground mb-1">
                            {c.cases.challengeLabel}
                          </span>
                          <p className="text-muted-foreground leading-relaxed">{cs.challenge}</p>
                        </div>

                        <div>
                          <span className="block font-mono text-[10px] uppercase tracking-wider text-primary mb-1">
                            {c.cases.solutionLabel}
                          </span>
                          <p className="text-foreground/90 leading-relaxed">{cs.solution}</p>
                        </div>

                        <div className="rounded-xl border border-emerald-500/25 bg-emerald-500/5 p-3.5">
                          <span className="block font-mono text-[10px] uppercase tracking-wider text-emerald-600 dark:text-emerald-400 mb-1">
                            {c.cases.outcomeLabel}
                          </span>
                          <p className="text-foreground font-medium leading-relaxed">{cs.outcome}</p>
                        </div>
                      </div>

                      <div className="mt-5 pt-4 border-t border-border/60 flex flex-wrap items-center justify-between gap-3">
                        <div className="flex flex-wrap gap-1.5">
                          {cs.tags.map((tag) => (
                            <span
                              key={tag}
                              className="rounded-md bg-muted px-2 py-0.5 font-mono text-[10px] text-muted-foreground"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                        {linkedService && (
                          <a
                            href={pagePath(currentLang, { kind: 'service', id: cs.serviceId as ServiceId })}
                            className="inline-flex items-center gap-1 text-xs font-medium text-primary hover:underline"
                          >
                            {linkedService.title}
                            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </a>
                        )}
                      </div>
                    </article>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* 3. Sectors interactius + 4 pilars diferencials (adaptatiu clar/fosc) */}
      <section id="about" className="scroll-mt-20 py-20 md:py-28 bg-slate-100/80 dark:bg-slate-950 text-foreground dark:text-slate-50 border-y border-border/70 dark:border-slate-800/80 relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-industrial dark:bg-grid-dark opacity-70" aria-hidden="true" />
        <div className="pointer-events-none absolute -right-24 top-1/4 h-96 w-96 rounded-full bg-primary/10 dark:bg-primary/15 blur-[120px]" aria-hidden="true" />

        <div className="container mx-auto px-4 max-w-6xl relative z-10 space-y-16">
          {/* Interactive Sector Explorer */}
          {sectors && activeSector && (
            <Reveal>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
                <div className="lg:col-span-5 space-y-5">
                  <div>
                    <SectionTag index="03" label={sectors.eyebrow} />
                    <SubHeading id={IDS.who} className="text-foreground dark:text-white">
                      {sectors.title}
                    </SubHeading>
                  </div>

                  {/* Sector tabs */}
                  <div className="grid grid-cols-2 gap-2.5" role="tablist">
                    {sectors.items.map((sec) => {
                      const selected = sec.id === activeSector.id;
                      return (
                        <button
                          key={sec.id}
                          type="button"
                          role="tab"
                          aria-selected={selected}
                          onClick={() => setActiveSectorId(sec.id)}
                          className={`rounded-xl px-4 py-3 text-left text-sm font-medium transition-all border ${
                            selected
                              ? 'bg-gradient-primary text-white border-transparent shadow-lg shadow-primary/25'
                              : 'bg-card dark:bg-slate-900/70 text-foreground/80 dark:text-slate-300 border-border dark:border-slate-800 hover:border-primary/50 dark:hover:border-cyan-400/40 hover:text-foreground dark:hover:text-white'
                          }`}
                        >
                          {sec.tab}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Active sector detail card */}
                <div className="lg:col-span-7 rounded-2xl border border-border/90 dark:border-slate-800 bg-card dark:bg-slate-900/80 p-6 sm:p-8 shadow-lg shadow-slate-900/5 dark:shadow-none backdrop-blur-sm space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <h3 className="text-xl sm:text-2xl font-bold text-foreground dark:text-white">
                      {activeSector.title}
                    </h3>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 dark:border-emerald-400/30 bg-emerald-500/10 dark:bg-emerald-400/10 px-3 py-1 font-mono text-xs text-emerald-700 dark:text-emerald-300">
                      <Zap className="h-3.5 w-3.5" aria-hidden="true" />
                      {activeSector.metric}
                    </span>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="rounded-xl border border-border/80 dark:border-slate-800/90 bg-muted/40 dark:bg-slate-950/60 p-4">
                      <span className="block font-mono text-[10px] uppercase tracking-widest text-muted-foreground dark:text-slate-400 mb-1.5">
                        {sectors.painLabel ?? 'Challenge'}
                      </span>
                      <p className="text-sm text-muted-foreground dark:text-slate-300 leading-relaxed">{activeSector.pain}</p>
                    </div>
                    <div className="rounded-xl border border-primary/25 dark:border-cyan-500/25 bg-primary/5 dark:bg-cyan-500/5 p-4">
                      <span className="block font-mono text-[10px] uppercase tracking-widest text-primary dark:text-cyan-300 mb-1.5">
                        {sectors.solutionLabel ?? 'NDXai'}
                      </span>
                      <p className="text-sm text-foreground dark:text-slate-200 leading-relaxed">{activeSector.solution}</p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-border/80 dark:border-slate-800">
                    <div className="flex flex-wrap gap-2">
                      {activeSector.services.map((sid) => {
                        const srv = serviceMap[sid];
                        if (!srv) return null;
                        return (
                          <a
                            key={sid}
                            href={pagePath(currentLang, { kind: 'service', id: sid as ServiceId })}
                            className="inline-flex items-center gap-1.5 rounded-lg border border-border dark:border-slate-700 bg-muted/50 dark:bg-slate-950/70 px-3 py-1.5 text-xs font-medium text-primary dark:text-cyan-300 hover:border-primary dark:hover:border-cyan-400 transition-colors"
                          >
                            <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                            {srv.title}
                            <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                          </a>
                        );
                      })}
                    </div>

                    <Button
                      size="sm"
                      variant="hero"
                      onClick={() => scrollToSection('contact')}
                      className="rounded-lg group"
                    >
                      {sectors.cta}
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                    </Button>
                  </div>
                </div>
              </div>
            </Reveal>
          )}

          {/* 4 sharp differentiator pillars */}
          <div className="pt-12 border-t border-border/80 dark:border-slate-800/80">
            <h2 id={IDS.different} className="scroll-mt-28 font-mono text-xs uppercase tracking-widest text-primary dark:text-cyan-300 mb-6">
              {c.different.title}
            </h2>
            <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {c.different.items.map((d, i) => (
                <Reveal key={d.title} delayMs={i * 60}>
                  <li className="h-full rounded-2xl border border-border/80 dark:border-slate-800 bg-card dark:bg-slate-900/60 p-5 shadow-sm dark:shadow-none transition-colors hover:border-primary/50 dark:hover:border-cyan-400/40">
                    <span className="block font-mono text-lg font-bold bg-gradient-primary bg-clip-text text-transparent mb-3">
                      0{i + 1}
                    </span>
                    <h3 className="text-base font-bold text-foreground dark:text-white mb-1.5">{d.title}</h3>
                    <p className="text-sm text-muted-foreground dark:text-slate-300 leading-relaxed">{d.text}</p>
                  </li>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* 4. Com treballem (línia de progrés animada amb l'scroll) */}
      <section ref={processRef} className="py-20 md:py-28 bg-background border-b border-border/60">
        <div className="container mx-auto px-4 max-w-6xl">
          <Reveal className="mb-12 max-w-2xl">
            <SectionTag index="04" label="01 → 04" />
            <SubHeading id={IDS.how}>{c.how.title}</SubHeading>
          </Reveal>

          <div className="relative">
            {/* Scroll-drawn connecting rail on desktop */}
            <div className="hidden lg:block absolute top-6 left-8 right-8 h-0.5 bg-border/80 rounded-full overflow-hidden" aria-hidden="true">
              <div
                className="h-full bg-gradient-primary origin-left transition-transform duration-150 ease-out"
                style={{ transform: `scaleX(${Math.max(0.08, processProgress)})` }}
              />
            </div>

            <ol className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 relative">
              {c.how.steps.map((s, i) => {
                const stepThreshold = i / Math.max(1, c.how.steps.length - 1);
                const reached = processProgress >= stepThreshold * 0.85;
                return (
                  <li
                    key={s.title}
                    className={`relative rounded-2xl border p-6 transition-all duration-300 ${
                      reached
                        ? 'border-primary/40 bg-card shadow-md shadow-primary/5'
                        : 'border-border/60 bg-card/60'
                    }`}
                  >
                    <span
                      className={`mb-5 flex h-12 w-12 items-center justify-center rounded-xl font-mono text-sm font-bold transition-all duration-300 ${
                        reached
                          ? 'bg-gradient-primary text-primary-foreground shadow-lg shadow-primary/25 scale-105'
                          : 'bg-muted text-muted-foreground'
                      }`}
                    >
                      0{i + 1}
                    </span>
                    <h3 className="text-lg font-bold mb-2">{s.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{s.text}</p>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </section>

      {/* 5. L'equip */}
      <section className="py-20 md:py-28 bg-muted/25">
        <div className="container mx-auto px-4 max-w-6xl">
          <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-12 items-end">
            <div className="lg:col-span-5">
              <SectionTag index="05" label={t('nav.team')} />
              <SubHeading id={IDS.team}>{c.team.title}</SubHeading>
            </div>
            {(c.team.story || c.team.composition) && (
              <div className="lg:col-span-7 space-y-3 text-base md:text-lg text-muted-foreground leading-relaxed">
                {c.team.story && <p>{c.team.story}</p>}
                {c.team.composition && <p>{c.team.composition}</p>}
              </div>
            )}
          </Reveal>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {c.team.members.map((m, i) => (
              <Reveal key={m.name} delayMs={i * 55}>
                <article className="group h-full flex flex-col overflow-hidden rounded-2xl border border-border/70 bg-card transition-all duration-300 hover:border-primary/50 hover:shadow-xl hover:-translate-y-1">
                  <div className="relative aspect-[4/3] lg:aspect-square overflow-hidden bg-muted/30">
                    <img
                      src={memberImages[i]}
                      alt={`${m.name}, ${m.role}`}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="text-base font-bold">{m.name}</h3>
                    <p className="font-mono text-[11px] font-medium text-primary mt-0.5 mb-3 leading-snug">{m.role}</p>
                    <p className="text-sm text-muted-foreground leading-relaxed flex-1">{m.bio}</p>
                    {m.linkedin && (
                      <a
                        href={m.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${c.team.linkedinLabel} ${m.name}`}
                        className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-primary hover:underline"
                      >
                        <Linkedin className="h-3.5 w-3.5" aria-hidden="true" />
                        LinkedIn
                      </a>
                    )}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Preguntes freqüents (2 columnes editorials, compactes i clau per a SEO) */}
      <section className="py-20 md:py-24 bg-background border-t border-border/60">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-4 lg:sticky lg:top-28">
              <SectionTag index="06" label={t('nav.faq')} />
              <SubHeading id={IDS.faq}>{c.faq.title}</SubHeading>
            </div>
            <div className="lg:col-span-8 space-y-3">
              {c.faq.items.map((f) => (
                <details
                  key={f.q}
                  className="group rounded-2xl border border-border/80 bg-card open:border-primary/40 open:shadow-md transition-all"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 [&::-webkit-details-marker]:hidden">
                    <h3 className="text-base md:text-lg font-semibold">{f.q}</h3>
                    <ChevronDown
                      className="h-5 w-5 shrink-0 text-primary transition-transform duration-300 group-open:rotate-180"
                      aria-hidden="true"
                    />
                  </summary>
                  <p className="px-5 pb-5 text-sm md:text-base text-muted-foreground leading-relaxed">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
