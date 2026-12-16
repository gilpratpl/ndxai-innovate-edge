import { useEffect, useRef, useState } from 'react';
import { Button } from '@/components/ui/button';
import { useTranslation } from 'react-i18next';
import { ArrowRight, Activity, Eye, Layers, Sparkles } from 'lucide-react';
import heroImage from '@/assets/hero-bg.jpg';
import { ServiceVisual } from '@/components/ServiceVisual';
import type { AboutContent } from '@/lib/about';

type ConsoleTab = 'predictive' | 'vision' | 'digital';

interface ConsoleTabData {
  tab: string;
  title: string;
  status: string;
  metric1Label: string;
  metric1Value: string;
  metric2Label: string;
  metric2Value: string;
}

const CONSOLE_TABS: { id: ConsoleTab; icon: typeof Activity }[] = [
  { id: 'predictive', icon: Activity },
  { id: 'vision', icon: Eye },
  { id: 'digital', icon: Layers },
];

const Hero = () => {
  const { t } = useTranslation();
  const [activeTab, setActiveTab] = useState<ConsoleTab>('predictive');
  const [paused, setPaused] = useState(false);
  const bgRef = useRef<HTMLDivElement>(null);

  const highlights = t('aboutPage.highlights', { returnObjects: true }) as AboutContent['highlights'];
  const consoleData = t('hero.console', { returnObjects: true }) as {
    live: string;
    predictive: ConsoleTabData;
    vision: ConsoleTabData;
    digital: ConsoleTabData;
  };
  const current = consoleData[activeTab];

  // Auto-cycle telemetry preview unless the user interacts
  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      setActiveTab((prev) => {
        const idx = CONSOLE_TABS.findIndex((item) => item.id === prev);
        return CONSOLE_TABS[(idx + 1) % CONSOLE_TABS.length].id;
      });
    }, 5200);
    return () => window.clearInterval(timer);
  }, [paused]);

  // Subtle GPU-composited parallax on hero background (respects reduced motion)
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let rafId = 0;
    const update = () => {
      rafId = 0;
      if (!bgRef.current) return;
      const offset = Math.min(window.scrollY * 0.18, 120);
      bgRef.current.style.transform = `translate3d(0, ${offset}px, 0) scale(1.08)`;
    };
    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(update);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative min-h-[92vh] flex items-center overflow-hidden bg-slate-950 text-slate-50 pt-24 pb-16 lg:pt-28 lg:pb-24"
    >
      {/* Background image with subtle parallax and directional vignette */}
      <div
        ref={bgRef}
        className="absolute inset-0 bg-cover bg-center will-change-transform scale-105 opacity-35"
        style={{ backgroundImage: `url(${heroImage})` }}
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/90 to-slate-950/65"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-grid-dark opacity-70"
        aria-hidden="true"
      />
      {/* Ambient technical glow */}
      <div
        className="pointer-events-none absolute -top-24 right-1/4 h-96 w-96 rounded-full bg-primary/20 blur-[120px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-0 left-1/4 h-72 w-72 rounded-full bg-cyan-500/15 blur-[110px]"
        aria-hidden="true"
      />

      <div className="container relative z-10 mx-auto px-4 max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left column: sharp editorial copy */}
          <div className="lg:col-span-7 space-y-7 animate-fade-in">
            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3.5 py-1.5 text-xs font-mono tracking-wider text-cyan-300">
              <span className="h-2 w-2 rounded-full bg-cyan-400 animate-pulse" aria-hidden="true" />
              {t('hero.badge')}
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-[3.6rem] font-bold tracking-tight leading-[1.08] text-white">
              <span>{t('hero.title')}</span>{' '}
              <span className="bg-gradient-primary bg-clip-text text-transparent">
                {t('hero.titleHighlight')}
              </span>
            </h1>

            <p className="text-lg md:text-xl text-slate-300 max-w-2xl leading-relaxed">
              {t('hero.subtitle')}
            </p>

            <div className="flex flex-col sm:flex-row gap-3.5 pt-1">
              <Button
                size="lg"
                variant="hero"
                onClick={() => scrollToSection('contact')}
                className="text-base h-12 px-7 rounded-xl group"
              >
                {t('hero.cta')}
                <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={() => scrollToSection('about-what')}
                className="text-base h-12 px-7 rounded-xl border-slate-700 bg-slate-900/60 text-slate-100 hover:bg-slate-800 hover:text-white"
              >
                {t('hero.ctaSecondary')}
              </Button>
            </div>

            {/* Compact capability strip */}
            <dl className="grid grid-cols-3 gap-4 pt-6 border-t border-slate-800/80 max-w-xl">
              {highlights.map((h) => (
                <div key={h.label}>
                  <dt className="sr-only">{h.label}</dt>
                  <dd className="font-mono text-2xl sm:text-3xl font-semibold text-white tabular-nums">
                    {/^\d+$/.test(String(h.value)) ? String(h.value).padStart(2, '0') : h.value}
                  </dd>
                  <dd className="mt-1 text-xs text-slate-400 leading-snug">{h.label}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Right column: interactive Industrial AI Console */}
          <div
            className="lg:col-span-5 animate-fade-in"
            style={{ animationDelay: '0.15s' }}
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
          >
            <div className="rounded-2xl border border-slate-800 bg-slate-900/85 backdrop-blur-xl shadow-2xl shadow-black/50 overflow-hidden">
              {/* Console top bar */}
              <div className="flex items-center justify-between px-4 py-3 border-b border-slate-800 bg-slate-950/70">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400 animate-pulse" aria-hidden="true" />
                  <span className="font-mono text-[11px] tracking-wider text-slate-300">
                    {consoleData.live}
                  </span>
                </div>
                <span className="inline-flex items-center gap-1 font-mono text-[11px] text-cyan-300">
                  <Sparkles className="h-3 w-3" aria-hidden="true" />
                  NDXai ENGINE
                </span>
              </div>

              {/* Mode switcher tabs */}
              <div className="grid grid-cols-3 gap-1 p-2 bg-slate-950/50 border-b border-slate-800/80" role="tablist">
                {CONSOLE_TABS.map(({ id, icon: TabIcon }) => {
                  const isActive = activeTab === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => {
                        setActiveTab(id);
                        setPaused(true);
                      }}
                      className={`flex items-center justify-center gap-1.5 rounded-lg py-2 px-2 text-xs font-medium transition-all ${
                        isActive
                          ? 'bg-primary text-white shadow-sm shadow-primary/30'
                          : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
                      }`}
                    >
                      <TabIcon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span className="truncate">{consoleData[id].tab}</span>
                    </button>
                  );
                })}
              </div>

              {/* Visualization Canvas */}
              <div className="p-5 space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-xs font-mono text-slate-300 truncate">{current.title}</p>
                  <span className="shrink-0 rounded-full bg-cyan-500/15 border border-cyan-400/30 px-2.5 py-0.5 font-mono text-[10px] text-cyan-300">
                    {current.status}
                  </span>
                </div>

                <div className="rounded-xl border border-slate-800 bg-slate-950/90 p-3 text-slate-200">
                  <ServiceVisual id={activeTab} className="h-36 w-full" />
                </div>

                {/* Telemetry KPIs */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-xl border border-slate-800/90 bg-slate-950/60 p-3">
                    <p className="text-[11px] font-mono uppercase tracking-wider text-slate-400">
                      {current.metric1Label}
                    </p>
                    <p className="mt-1 font-mono text-xl font-semibold text-cyan-300 tabular-nums">
                      {current.metric1Value}
                    </p>
                  </div>
                  <div className="rounded-xl border border-slate-800/90 bg-slate-950/60 p-3">
                    <p className="text-[11px] font-mono uppercase tracking-wider text-slate-400">
                      {current.metric2Label}
                    </p>
                    <p className="mt-1 font-mono text-xl font-semibold text-white tabular-nums">
                      {current.metric2Value}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Crisp bottom transition into light/dark page surface */}
      <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-background to-transparent" aria-hidden="true" />
    </section>
  );
};

export default Hero;
