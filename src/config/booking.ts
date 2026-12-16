// Configuració de propostes, demos i reserva de reunions (Calendly).
// Nota SEO: ORG.email (info@ndxai.eu) es manté intacte per coherència NAP/JSON-LD.
// Les sol·licituds de demo i propostes comercials s'adrecen a BOOKING_CONFIG.proposalEmail.
export const BOOKING_CONFIG = {
  proposalEmail: 'smaso@ndxai.eu',
  calendlyUrl:
    (import.meta.env.VITE_CALENDLY_URL as string | undefined)?.trim() ||
    'https://calendly.com/smaso-ndxai',
} as const;
