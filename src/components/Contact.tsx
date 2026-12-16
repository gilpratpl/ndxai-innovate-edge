import { useState, type FormEvent } from 'react';
import { useTranslation } from 'react-i18next';
import {
  Mail,
  Phone,
  MapPin,
  Linkedin,
  Calendar,
  Send,
  Check,
  Copy,
  ArrowUpRight,
  Clock,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { MAPS_URL, ORG } from '@/lib/seo';
import { BOOKING_CONFIG } from '@/config/booking';
import type { AboutServiceItem } from '@/lib/about';

interface BookingCopy {
  eyebrow: string;
  title: string;
  subtitle: string;
  calendlyCta: string;
  calendlyNote: string;
  calendlyExternal: string;
  calendlyPendingCta: string;
  calendlyPendingHint: string;
  nameLabel: string;
  namePlaceholder: string;
  companyLabel: string;
  companyPlaceholder: string;
  emailLabel: string;
  emailPlaceholder: string;
  serviceLabel: string;
  serviceGeneral: string;
  slotLabel: string;
  slotPlaceholder: string;
  messageLabel: string;
  messagePlaceholder: string;
  submit: string;
  sentTitle: string;
  sentHint: string;
  copyBtn: string;
  copiedBtn: string;
  emailSubject: string;
}

const Contact = () => {
  const { t } = useTranslation();
  const booking = t('contact.booking', { returnObjects: true }) as BookingCopy;
  const services = t('aboutPage.what.items', { returnObjects: true }) as AboutServiceItem[];

  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [service, setService] = useState('');
  const [slot, setSlot] = useState('');
  const [message, setMessage] = useState('');
  const [submittedSummary, setSubmittedSummary] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [calendlyOpen, setCalendlyOpen] = useState(false);

  const hasCalendly = Boolean(BOOKING_CONFIG.calendlyUrl);

  const contactMethods = [
    {
      icon: Mail,
      title: 'Email',
      value: ORG.email,
      link: `mailto:${ORG.email}`,
      description: t('contact.emailDesc'),
    },
    {
      icon: Phone,
      title: t('contact.phone'),
      value: ORG.phoneDisplay,
      link: `tel:${ORG.phone}`,
      description: t('contact.phoneDesc'),
    },
    {
      icon: MapPin,
      title: t('contact.location'),
      value: `${ORG.locality}, ${ORG.region}`,
      link: MAPS_URL,
      description: t('contact.locationDesc'),
    },
    {
      icon: Linkedin,
      title: 'LinkedIn',
      value: '@neural-dynamics-ai',
      link: ORG.linkedin,
      description: t('contact.linkedinDesc'),
    },
  ];

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const selectedService = service || booking.serviceGeneral;
    const bodyLines = [
      `${booking.nameLabel}: ${name}`,
      `${booking.companyLabel}: ${company || '-'}`,
      `${booking.emailLabel}: ${email}`,
      `${booking.serviceLabel}: ${selectedService}`,
      ...(slot ? [`${booking.slotLabel}: ${slot}`] : []),
      '',
      `${booking.messageLabel}`,
      message,
    ];
    const summary = bodyLines.join('\n');
    const subject = `${booking.emailSubject} — ${company || name}`;
    const mailtoUrl = `mailto:${BOOKING_CONFIG.proposalEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(summary)}`;

    setSubmittedSummary(summary);
    setCopied(false);
    window.location.href = mailtoUrl;
  };

  const handleCopySummary = async () => {
    if (!submittedSummary) return;
    try {
      await navigator.clipboard.writeText(submittedSummary);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard no disponible
    }
  };

  const quickMeetingMailto = `mailto:${BOOKING_CONFIG.proposalEmail}?subject=${encodeURIComponent(booking.emailSubject)}`;

  const inputClass =
    'w-full rounded-xl border border-input bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/70 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-colors';

  return (
    <section
      id="contact"
      className="py-20 md:py-28 bg-slate-100/80 dark:bg-slate-950 text-foreground dark:text-slate-50 border-t border-border/70 dark:border-slate-800/80 relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-grid-industrial dark:bg-grid-dark opacity-70" aria-hidden="true" />
      <div
        className="pointer-events-none absolute top-0 left-1/3 h-80 w-80 rounded-full bg-primary/10 dark:bg-primary/15 blur-[120px]"
        aria-hidden="true"
      />

      <div className="container mx-auto px-4 max-w-6xl relative z-10">
        <div className="max-w-2xl mb-12">
          <span className="inline-block font-mono text-xs uppercase tracking-widest text-primary dark:text-cyan-300 mb-3">
            {booking.eyebrow}
          </span>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-foreground dark:text-white mb-4">
            {t('contact.title')}
          </h2>
          <p className="text-lg text-muted-foreground dark:text-slate-300 leading-relaxed">
            {t('contact.subtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left column: Booking / Demo request form + Calendly trigger */}
          <div className="lg:col-span-7 rounded-2xl border border-border/90 dark:border-slate-800 bg-card text-card-foreground p-6 sm:p-8 shadow-xl shadow-slate-900/5 dark:shadow-2xl">
            {/* Top scheduling bar (Calendly when configured, or direct meeting proposal to smaso@ndxai.eu) */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-xl border border-primary/25 bg-primary/5 p-4 mb-6">
              <div className="flex items-start gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-primary text-primary-foreground shadow-md shadow-primary/25">
                  <Calendar className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-foreground">
                    {hasCalendly ? booking.calendlyCta : booking.title}
                  </p>
                  <p className="text-xs text-muted-foreground flex items-center gap-1.5 mt-0.5">
                    <Clock className="h-3.5 w-3.5 shrink-0 text-primary" aria-hidden="true" />
                    {hasCalendly ? booking.calendlyNote : booking.calendlyPendingHint}
                  </p>
                </div>
              </div>

              {hasCalendly ? (
                <Button
                  type="button"
                  variant="hero"
                  size="sm"
                  onClick={() => setCalendlyOpen(true)}
                  className="rounded-lg shrink-0"
                >
                  {booking.calendlyCta}
                  <ArrowUpRight className="h-4 w-4" />
                </Button>
              ) : (
                <Button asChild variant="heroOutline" size="sm" className="rounded-lg shrink-0">
                  <a href={quickMeetingMailto}>
                    {booking.calendlyPendingCta}
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </Button>
              )}
            </div>

            <p className="text-sm text-muted-foreground mb-5">{booking.subtitle}</p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-mono uppercase tracking-wider text-muted-foreground mb-1.5">
                    {booking.nameLabel} *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={booking.namePlaceholder}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label htmlFor="contact-company" className="block text-xs font-mono uppercase tracking-wider text-muted-foreground mb-1.5">
                    {booking.companyLabel}
                  </label>
                  <input
                    id="contact-company"
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder={booking.companyPlaceholder}
                    className={inputClass}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contact-email" className="block text-xs font-mono uppercase tracking-wider text-muted-foreground mb-1.5">
                    {booking.emailLabel} *
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={booking.emailPlaceholder}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label htmlFor="contact-service" className="block text-xs font-mono uppercase tracking-wider text-muted-foreground mb-1.5">
                    {booking.serviceLabel}
                  </label>
                  <select
                    id="contact-service"
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    className={inputClass}
                  >
                    <option value="">{booking.serviceGeneral}</option>
                    {services.map((s) => (
                      <option key={s.id} value={s.title}>
                        {s.title}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="contact-slot" className="block text-xs font-mono uppercase tracking-wider text-muted-foreground mb-1.5">
                  {booking.slotLabel}
                </label>
                <input
                  id="contact-slot"
                  type="text"
                  value={slot}
                  onChange={(e) => setSlot(e.target.value)}
                  placeholder={booking.slotPlaceholder}
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-xs font-mono uppercase tracking-wider text-muted-foreground mb-1.5">
                  {booking.messageLabel} *
                </label>
                <textarea
                  id="contact-message"
                  required
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={booking.messagePlaceholder}
                  className={`${inputClass} resize-y`}
                />
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
                <Button type="submit" variant="hero" size="lg" className="rounded-xl w-full sm:w-auto">
                  <Send className="h-4 w-4" />
                  {booking.submit}
                </Button>
                <span className="font-mono text-xs text-muted-foreground">
                  → {BOOKING_CONFIG.proposalEmail}
                </span>
              </div>
            </form>

            {submittedSummary && (
              <div className="mt-5 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-sm">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-semibold text-foreground">{booking.sentTitle}</p>
                    <p className="text-xs text-muted-foreground mt-1">
                      {booking.sentHint}{' '}
                      <a href={`mailto:${BOOKING_CONFIG.proposalEmail}`} className="text-primary font-mono underline">
                        {BOOKING_CONFIG.proposalEmail}
                      </a>
                    </p>
                  </div>
                  <Button type="button" variant="outline" size="sm" onClick={handleCopySummary} className="shrink-0">
                    {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                    {copied ? booking.copiedBtn : booking.copyBtn}
                  </Button>
                </div>
              </div>
            )}
          </div>

          {/* Right column: Direct NAP channels (preserved for SEO consistency) */}
          <div className="lg:col-span-5 space-y-4">
            <h3 className="font-mono text-xs uppercase tracking-widest text-muted-foreground dark:text-slate-400 px-1">
              {t('contact.directTitle')}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3.5">
              {contactMethods.map((method) => {
                const Icon = method.icon;
                return (
                  <a
                    key={method.title}
                    href={method.link}
                    target={method.link.startsWith('http') ? '_blank' : undefined}
                    rel={method.link.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className="group flex items-center gap-4 p-4 rounded-2xl border border-border/80 dark:border-slate-800 bg-card dark:bg-slate-900/75 hover:border-primary/50 dark:hover:border-cyan-400/40 hover:shadow-md dark:hover:bg-slate-900 transition-all duration-300"
                  >
                    <div className="h-12 w-12 shrink-0 rounded-xl bg-gradient-primary flex items-center justify-center shadow-lg shadow-primary/20 group-hover:scale-105 transition-transform">
                      <Icon className="h-5 w-5 text-primary-foreground" aria-hidden="true" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-mono uppercase tracking-wider text-muted-foreground dark:text-slate-400">
                        {method.title}
                      </p>
                      <p className="text-sm sm:text-base font-semibold text-foreground dark:text-white group-hover:text-primary dark:group-hover:text-cyan-300 transition-colors truncate">
                        {method.value}
                      </p>
                      <p className="text-xs text-muted-foreground dark:text-slate-400 truncate">{method.description}</p>
                    </div>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-muted-foreground dark:text-slate-500 group-hover:text-primary dark:group-hover:text-cyan-300 transition-colors" aria-hidden="true" />
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Calendly modal when BOOKING_CONFIG.calendlyUrl is configured */}
      {hasCalendly && (
        <Dialog open={calendlyOpen} onOpenChange={setCalendlyOpen}>
          <DialogContent className="max-w-3xl h-[82vh] p-0 overflow-hidden flex flex-col">
            <DialogHeader className="px-6 py-4 pr-12 border-b border-border flex flex-row items-center justify-between space-y-0">
              <DialogTitle>{booking.calendlyCta}</DialogTitle>
              <a
                href={BOOKING_CONFIG.calendlyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-mono text-primary hover:underline"
              >
                {booking.calendlyExternal}
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </DialogHeader>
            <iframe
              src={`${BOOKING_CONFIG.calendlyUrl}?hide_gdpr_banner=1&primary_color=3b82f6`}
              title={booking.calendlyCta}
              className="w-full flex-1 border-0 bg-white"
              loading="lazy"
            />
          </DialogContent>
        </Dialog>
      )}
    </section>
  );
};

export default Contact;
