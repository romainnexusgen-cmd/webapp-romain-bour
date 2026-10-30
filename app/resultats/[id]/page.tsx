import { createClient } from '@supabase/supabase-js'
import { notFound } from 'next/navigation'

type Lang = 'fr' | 'en'

const L = {
  fr: {
    tiers: ['Profil solide', 'Profil à améliorer', 'Profil en dessous du seuil', 'Profil à reconstruire'],
    sections: {
      photo:       { label: 'Photo de profil',              desc: 'Première impression visuelle' },
      banner:      { label: 'Bannière',                     desc: 'Image de couverture' },
      headline:    { label: 'Titre du profil',              desc: 'Accroche et positionnement' },
      about:       { label: 'Section À propos',             desc: 'Pitch et storytelling' },
      selection:   { label: 'Espace Sélection',             desc: 'Mise en avant des services' },
      contenu:     { label: 'Contenu',                      desc: 'Stratégie éditoriale' },
      experiences: { label: 'Expériences professionnelles', desc: 'Parcours et crédibilité' },
      cred:        { label: 'Crédibilité & preuves',        desc: 'Recommandations et social proof' },
    },
    locale: 'fr-FR',
    navTag: 'Analyse LinkedIn',
    analysisOf: 'Analyse du ',
    qwLabel: "Plan d'action",
    qwTitle: 'Vos priorités de progression',
    qwSub: 'Cliquez sur chaque point pour voir les détails',
    unlockMore: (n: number) => `Débloquer ${n} priorité${n > 1 ? 's' : ''} supplémentaire${n > 1 ? 's' : ''}`,
    earlyTitle: "Vous voulez qu'on corrige ces priorités ensemble ?",
    earlySub: '45 minutes en visio avec Romain pour passer votre profil en revue. Gratuit, sans engagement.',
    earlyBtn: 'Réserver un créneau',
    recapLabel: "Vue d'ensemble",
    recapTitle: 'Score par catégorie',
    altBanner: 'Bannière',
    altPhoto: 'Photo de profil',
    see: 'Voir',
    gateFull: "Voir l'analyse complète",
    gateHint: 'Réponds à 3 questions pour débloquer',
    ctaEyebrow: 'Analyse complète',
    ctaH1: 'Vous savez où vous en êtes.',
    ctaH2: 'Voyons comment débloquer la suite.',
    ctaSub: 'Répondez à 3 questions rapides pour accéder à votre analyse complète et recevoir les recommandations adaptées à votre situation.',
    ctaBtn: 'Voir mon analyse complète',
    callEyebrow: 'Prochaine étape',
    callH1: 'Construisons votre plan',
    callH2: "d'action ensemble.",
    callSub: "45 minutes pour identifier vos leviers prioritaires, clarifier votre positionnement et repartir avec un plan d'action concret pour votre profil LinkedIn.",
    callBtn: 'Réserver mon appel gratuit',
    nlTitle: 'Rejoins la newsletter.',
    nlSub: 'Chaque semaine, les stratégies concrètes pour faire de votre profil LinkedIn un vrai levier de business, sans devenir influenceur. Vous serez parmi les premiers à recevoir le premier numéro.',
    followLi: 'Suivre sur LinkedIn',
    nlCall: 'Ou prenez 45 min avec Romain pour en parler →',
    pdfHint: 'Garde une trace de ton analyse pour y revenir sans la refaire.',
    pdfBtn: 'Télécharger mon analyse (PDF)',
    pfSub: 'Expert branding LinkedIn pour dirigeants B2B',
    pfLink: 'Suivre sur LinkedIn →',
    stickyStrong: 'Votre analyse complète vous attend.',
    stickyRest: ' Répondez à 3 questions rapides.',
    stickyBtn: 'Voir mon analyse',
    close: 'Fermer',
    qLabel: (n: number) => `Question ${n} sur 3`,
    q1: 'Ce qui freine le plus votre visibilité LinkedIn en ce moment ?',
    q1o: { methode: 'Pas de méthode claire', message: 'Message flou ou trop généraliste', temps: 'Manque de temps', convert: 'Je poste mais rien ne convertit' },
    q2: 'Votre objectif prioritaire sur LinkedIn ?',
    q2o: { leads: 'Générer des leads qualifiés', autorite: 'Développer mon autorité', 'les-deux': 'Les deux à la fois' },
    q3: 'Ce que vous recherchez pour avancer ?',
    q3o: { seul: 'Comprendre et progresser seul', accompagne: 'Être accompagné pour aller plus vite' },
  },
  en: {
    tiers: ['Strong profile', 'Room for improvement', 'Below the bar', 'Needs a rebuild'],
    sections: {
      photo:       { label: 'Profile photo',         desc: 'Your first visual impression' },
      banner:      { label: 'Banner',                desc: 'Cover image' },
      headline:    { label: 'Headline',              desc: 'Hook and positioning' },
      about:       { label: 'About section',         desc: 'Pitch and storytelling' },
      selection:   { label: 'Featured section',      desc: 'Showcasing your services' },
      contenu:     { label: 'Content',               desc: 'Content strategy' },
      experiences: { label: 'Work experience',       desc: 'Background and credibility' },
      cred:        { label: 'Credibility & proof',   desc: 'Recommendations and social proof' },
    },
    locale: 'en-GB',
    navTag: 'LinkedIn Analysis',
    analysisOf: 'Analysis from ',
    qwLabel: 'Action plan',
    qwTitle: 'Your top priorities',
    qwSub: 'Click on each point to see the details',
    unlockMore: (n: number) => `Unlock ${n} more priorit${n > 1 ? 'ies' : 'y'}`,
    earlyTitle: 'Want to fix these priorities together?',
    earlySub: 'A 45-minute video call with Romain to go through your profile. Free, no strings attached.',
    earlyBtn: 'Book a slot',
    recapLabel: 'Overview',
    recapTitle: 'Score by category',
    altBanner: 'Banner',
    altPhoto: 'Profile photo',
    see: 'View',
    gateFull: 'See the full analysis',
    gateHint: 'Answer 3 questions to unlock',
    ctaEyebrow: 'Full analysis',
    ctaH1: 'Now you know where you stand.',
    ctaH2: "Let's unlock what comes next.",
    ctaSub: 'Answer 3 quick questions to access your full analysis and get recommendations tailored to your situation.',
    ctaBtn: 'See my full analysis',
    callEyebrow: 'Next step',
    callH1: "Let's build your action",
    callH2: 'plan together.',
    callSub: '45 minutes to pinpoint your top levers, sharpen your positioning and walk away with a concrete action plan for your LinkedIn profile.',
    callBtn: 'Book my free call',
    nlTitle: 'Stay in the loop.',
    nlSub: 'Every week, Romain shares concrete strategies to turn your LinkedIn profile into a real business driver, without becoming an influencer. Follow him on LinkedIn so you don’t miss a thing.',
    followLi: 'Follow on LinkedIn',
    nlCall: 'Or take 45 minutes with Romain to talk it through →',
    pdfHint: 'Keep a copy of your analysis so you can come back to it anytime.',
    pdfBtn: 'Download my analysis (PDF)',
    pfSub: 'LinkedIn personal branding expert for B2B leaders',
    pfLink: 'Follow on LinkedIn →',
    stickyStrong: 'Your full analysis is waiting.',
    stickyRest: ' Answer 3 quick questions.',
    stickyBtn: 'See my analysis',
    close: 'Close',
    qLabel: (n: number) => `Question ${n} of 3`,
    q1: "What's holding back your LinkedIn visibility the most right now?",
    q1o: { methode: 'No clear method', message: 'My message is vague or too generic', temps: 'Not enough time', convert: "I post, but nothing converts" },
    q2: 'Your top goal on LinkedIn?',
    q2o: { leads: 'Generate qualified leads', autorite: 'Build my authority', 'les-deux': 'Both at once' },
    q3: 'What would help you move forward?',
    q3o: { seul: 'Learn and improve on my own', accompagne: 'Get support to move faster' },
  },
}

function tier(pct: number, lang: Lang) {
  const labels = L[lang].tiers
  if (pct >= 70) return { label: labels[0], color: '#5B8A6B', bg: '#EAF2EC', border: '#BCD4C2' }
  if (pct >= 50) return { label: labels[1], color: '#A9792A', bg: '#FBF1DC', border: '#E9B65C' }
  if (pct >= 30) return { label: labels[2], color: '#D9654A', bg: '#FBE9E1', border: '#F2B9A4' }
  return               { label: labels[3], color: '#C4543B', bg: '#FBE9E1', border: '#F2B9A4' }
}

function scoreColor(ratio: number) {
  if (ratio >= 0.65) return { bar: '#5B8A6B', track: '#EAF2EC', text: '#4A7358', soft: '#EAF2EC', border: '#BCD4C2' }
  if (ratio >= 0.4)  return { bar: '#A9792A', track: '#FBF1DC', text: '#A9792A', soft: '#FBF1DC', border: '#E9B65C' }
  return               { bar: '#C4543B', track: '#FBE9E1', text: '#C4543B', soft: '#FBE9E1', border: '#F2B9A4' }
}

interface Critere { titre: string; pts: number; max: number; explication: string }

const SECTION_DEFS = [
  { key: 'photo',       max: 15 },
  { key: 'banner',      max: 15 },
  { key: 'headline',    max: 15 },
  { key: 'about',       max: 15 },
  { key: 'selection',   max: 15 },
  { key: 'contenu',     max: 10 },
  { key: 'experiences', max: 5  },
  { key: 'cred',        max: 10 },
] as const

const ICONS: Record<string, string> = {
  photo:       `<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="1" y="3.5" width="14" height="10" rx="2"/><circle cx="8" cy="8.5" r="2.3"/><path d="M5.5 3.5l.9-2h3.2l.9 2"/></svg>`,
  banner:      `<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="1" y="2" width="14" height="12" rx="2"/><path d="M1 10.5l3.5-3.5 2.5 2.5 2-2 5 5"/><circle cx="11.5" cy="5.5" r="1.3"/></svg>`,
  headline:    `<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><path d="M2.5 3h11M8 3v10M5 13h6"/></svg>`,
  about:       `<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><circle cx="8" cy="5" r="2.8"/><path d="M2.5 13.5c0-3 2.5-4.5 5.5-4.5s5.5 1.5 5.5 4.5"/></svg>`,
  selection:   `<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M8 1.5l1.7 3.5 3.8.55-2.75 2.68.65 3.8L8 10.1 4.6 12.03l.65-3.8L2.5 5.55l3.8-.55z"/></svg>`,
  contenu:     `<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M10.3 2.3a2 2 0 012.8 2.8L4.5 13.7H2v-2.5z"/><path d="M9 3.6l2.8 2.8"/></svg>`,
  experiences: `<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><rect x="1" y="6.5" width="14" height="8" rx="2"/><path d="M5 6.5V4.5a2 2 0 014 0v2M1 10.5h14"/></svg>`,
  cred:        `<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M8 1.5l5.5 2.3v4.2c0 3.2-2.5 5.7-5.5 6.5-3-0.8-5.5-3.3-5.5-6.5V3.8z"/><path d="M5.5 8.5l1.5 1.5 3.5-3.5"/></svg>`,
}

function getCriteres(data: Record<string, unknown>, key: string): Critere[] {
  const out: Critere[] = []
  let i = 1
  while (data[`${key}_critere_${i}_titre`]) {
    out.push({
      titre:       data[`${key}_critere_${i}_titre`] as string,
      pts:         Number(data[`${key}_critere_${i}_points_obtenus`]) || 0,
      max:         Number(data[`${key}_critere_${i}_points_maximum`]) || 0,
      explication: (data[`${key}_critere_${i}_explication`] as string || '').replace(/\s*—\s*/g, ' '),
    })
    i++
  }
  return out
}

export default async function ResultatsPage({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ lang?: string | string[] }> }) {
  const { id } = await params
  const { lang: langParam } = await searchParams
  const demoFile = process.env.NODE_ENV === 'development' && id === 'demo' ? process.env.DEMO_AUDIT_FILE : undefined
  const supabase = demoFile ? null! : createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY ?? process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  )
  const { data, error } = demoFile
    ? { data: JSON.parse((await import('fs')).readFileSync(demoFile, 'utf8')), error: null }
    : await supabase.from('linkedin_audits').select('*').eq('id', id).single()
  if (error || !data) return notFound()

  // Track first open
  if (!demoFile && !data.opened_at) {
    await supabase
      .from('linkedin_audits')
      .update({ opened_at: new Date().toISOString() })
      .eq('id', id)
      .is('opened_at', null)
  }

  const lang: Lang = langParam === 'en' || langParam === 'fr' ? langParam : data.lang === 'en' ? 'en' : 'fr'
  const tr = L[lang]
  const SECTIONS = SECTION_DEFS.map(s => ({ ...s, ...tr.sections[s.key] }))

  // Fixed scale: the AI-returned maximums vary between runs, so they are ignored.
  const sectionPts = (key: string, max: number) =>
    Math.min(Math.max(Number(data[`${key}_total_points`]) || 0, 0), max)
  const gScore = SECTIONS.reduce((sum, s) => sum + sectionPts(s.key, s.max), 0)
  const gMax   = SECTIONS.reduce((sum, s) => sum + s.max, 0)
  const gPct   = Math.round((gScore / gMax) * 100)
  const t      = tier(gPct, lang)

  const allCriteres: (Critere & { section: string })[] = []
  for (const s of SECTIONS) {
    getCriteres(data, s.key).forEach(c => {
      if (c.max > 0) allCriteres.push({ ...c, section: s.label })
    })
  }
  const quickWins = [...allCriteres]
    .filter(c => c.pts < c.max)
    .sort((a, b) => (a.pts / a.max) - (b.pts / b.max))
    .slice(0, 3)

  const auditId = id

  // Personne qui a réservé un appel (même base que rdv.romainbour.com) : tout est débloqué, sans les 3 questions,
  // et elle n'est JAMAIS ajoutée aux listes Brevo (donc aucune séquence Optin.ia).
  let booked = false
  if (!demoFile) {
    try {
      const { data: lead } = await supabase.from('leads').select('email').eq('id', id).maybeSingle()
      const mail = String(lead?.email ?? '').trim().toLowerCase()
      if (mail) {
        const { count } = await supabase.from('booking_prospects').select('id', { count: 'exact', head: true })
          .eq('email', mail).in('status', ['rdv_pris', 'rdv_tenu'])
        booked = (count ?? 0) > 0
      }
    } catch {}
  }

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:ital,wght@0,400;0,500;0,600;0,700;1,400&family=Newsreader:ital,opsz,wght@0,6..72,300;0,6..72,400;0,6..72,500;1,6..72,300;1,6..72,400&display=swap');
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        html { scroll-behavior: smooth; }

        /* ── PDF BUTTON ── */
        .pdf-bar {
          background: white; border-top: 1px solid #EEE4D8;
          padding: 10px 22px;
          display: flex; align-items: center; justify-content: space-between; gap: 12px;
          border-radius: 0 0 16px 16px;
        }
        .pdf-hint { font-size: 12px; color: #9A91A3; }
        .pdf-btn {
          display: inline-flex; align-items: center; gap: 6px;
          background: #FBF4EC; border: 1.5px solid #EEE4D8;
          color: #2B2335; font-size: 13px; font-weight: 600;
          padding: 8px 16px; border-radius: 9px;
          cursor: pointer; transition: background 0.15s, border-color 0.15s;
        }
        .pdf-btn:hover { background: #FBE9E1; border-color: #D9654A; color: #D9654A; }

        /* ── PRINT / PDF ── */
        @media print {
          body { background: white; padding-bottom: 0; }
          .nav, #sticky-bar, #modal-bg, #generic-cta, .pdf-bar,
          .gate-mask, .sec-card-gate-mask, .gated-zone .gate-mask { display: none !important; }
          .hero { min-height: auto; padding: 32px 24px 40px; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
          .wrap { padding: 20px 16px; gap: 12px; }
          .gated-zone.locked, .sec-card-gated.locked { display: none !important; }
          .gated-zone.unlocked .gate-content { filter: none; opacity: 1; }
          .sec-card-gated.unlocked .sec-card-body { filter: none; opacity: 1; }
          .sec-card-gated.unlocked, .gated-zone.unlocked { overflow: visible; }
          .crit-body { max-height: none !important; overflow: visible !important; }
          .qw-body { max-height: none !important; overflow: visible !important; }
          .qw, .recap, .sec-card, .cta, .result-cta-call, .result-cta-newsletter {
            break-inside: avoid; box-shadow: none; border: 1px solid #EEE4D8;
          }
          #result-cta { display: block !important; }
          #result-call { display: none !important; }
          #result-nl { display: none !important; }
          .pf { margin-top: 16px; }
          .gauge-fill { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
          .sec-strip, .recap-bar-fill, .sec-ft-fill, .cta-top-bar,
          .result-cta-call-bar, .result-cta-newsletter-bar {
            -webkit-print-color-adjust: exact; print-color-adjust: exact;
          }
          @page { margin: 1.5cm 1.5cm; size: A4; }
        }
        body {
          font-family: 'DM Sans', -apple-system, sans-serif;
          background: #FFFBF6;
          color: #2B2335;
          -webkit-font-smoothing: antialiased;
          line-height: 1.5;
          padding-bottom: 80px;
        }

        /* ── NAV ── */
        .nav {
          position: sticky; top: 0; z-index: 100;
          height: 54px;
          background: rgba(43, 35, 53, 0.97);
          backdrop-filter: blur(20px) saturate(180%);
          border-bottom: 1px solid rgba(255,255,255,0.05);
          display: flex; align-items: center; justify-content: space-between;
          padding: 0 24px;
        }
        .nav-brand { display: flex; align-items: center; gap: 10px; }
        .nav-logo {
          width: 26px; height: 26px; border-radius: 7px;
          background: linear-gradient(135deg, #D9654A 0%, #D9654A 100%);
          display: flex; align-items: center; justify-content: center;
          font-size: 11px; font-weight: 900; color: white; letter-spacing: -0.3px;
        }
        .nav-name { color: white; font-size: 13px; font-weight: 700; letter-spacing: -0.2px; }
        .nav-tag {
          font-size: 11px; font-weight: 500; color: rgba(255,255,255,0.45);
          border: 1px solid rgba(255,255,255,0.1);
          padding: 3px 10px; border-radius: 100px;
        }

        /* ── HERO ── */
        .hero {
          background: #2B2335;
          position: relative; overflow: hidden;
          display: flex; flex-direction: column; align-items: center; justify-content: center;
          padding: 56px 24px 72px;
          min-height: 540px;
        }
        .hero-bg {
          position: absolute; inset: 0; pointer-events: none;
          background:
            radial-gradient(ellipse 70% 55% at 50% -10%, rgba(217,101,74,0.22) 0%, transparent 65%),
            radial-gradient(ellipse 40% 30% at 15% 110%, rgba(217,101,74,0.08) 0%, transparent 60%);
        }
        .hero-dots {
          position: absolute; inset: 0; pointer-events: none;
          background-image: radial-gradient(rgba(255,255,255,0.06) 1px, transparent 1px);
          background-size: 28px 28px;
          mask-image: radial-gradient(ellipse 80% 80% at 50% 50%, black 30%, transparent 100%);
        }
        .hero-inner { position: relative; z-index: 1; width: 100%; max-width: 480px; text-align: center; }

        .hero-avatar {
          width: 72px; height: 72px; border-radius: 50%;
          object-fit: cover; display: block; margin: 0 auto 14px;
          border: 2px solid rgba(255,255,255,0.12);
          box-shadow: 0 0 0 4px rgba(217,101,74,0.12), 0 16px 48px rgba(43,35,53,0.5);
        }
        .hero-name {
          font-size: clamp(20px, 4.5vw, 28px);
          font-weight: 800; color: white; letter-spacing: -0.5px;
          margin-bottom: 4px;
        }
        .hero-date { font-size: 12px; color: rgba(255,255,255,0.32); margin-bottom: 44px; letter-spacing: 0.01em; }

        .score-num-row {
          display: flex; align-items: baseline; justify-content: center; gap: 2px;
          margin-bottom: 4px;
        }
        .score-num {
          font-size: clamp(80px, 20vw, 120px);
          font-weight: 900; letter-spacing: -8px; line-height: 1;
          color: white;
          font-variant-numeric: tabular-nums;
          transition: color 0.5s ease;
        }
        .score-denom {
          font-size: clamp(24px, 5vw, 36px); font-weight: 600;
          color: rgba(255,255,255,0.22); letter-spacing: -1px;
          align-self: flex-end; margin-bottom: 10px;
        }

        .score-tier {
          display: inline-flex; align-items: center; gap: 5px;
          font-size: 12px; font-weight: 600; letter-spacing: 0.01em;
          padding: 5px 14px; border-radius: 100px;
          margin-bottom: 40px;
          opacity: 0; transform: translateY(6px);
          transition: opacity 0.6s 1.5s, transform 0.6s 1.5s;
        }
        .score-tier.visible { opacity: 1; transform: translateY(0); }
        .score-tier-dot { width: 6px; height: 6px; border-radius: 50%; flex-shrink: 0; }

        .gauge { width: 100%; }
        .gauge-track {
          width: 100%; height: 10px; border-radius: 100px;
          background: rgba(255,255,255,0.06);
          overflow: hidden; position: relative;
        }
        .gauge-fill {
          height: 100%; border-radius: 100px; width: 0%;
          transition: width 1.3s cubic-bezier(0.16, 1, 0.3, 1);
          position: relative; overflow: hidden;
        }
        .gauge-fill::after {
          content: '';
          position: absolute; inset: 0;
          background: linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.25) 50%, transparent 100%);
          animation: g-shimmer 2.5s 1.4s infinite;
          transform: translateX(-100%);
        }
        @keyframes g-shimmer { 0%{transform:translateX(-100%)} 100%{transform:translateX(300%)} }

        .gauge-labels {
          display: flex; justify-content: space-between;
          margin-top: 7px; padding: 0 1px;
        }
        .gauge-label { font-size: 9px; font-weight: 600; letter-spacing: 0.05em; color: rgba(255,255,255,0.2); }

        /* ── LAYOUT ── */
        .wrap { max-width: 720px; margin: 0 auto; padding: 36px 16px 40px; display: flex; flex-direction: column; gap: 16px; }

        /* ── EARLY CTA ── */
        .early-cta {
          display: flex; align-items: center; gap: 16px;
          background: white; border: 1.5px solid #FBE9E1; border-radius: 16px;
          padding: 18px 20px;
        }
        .early-cta-img { width: 52px; height: 52px; border-radius: 50%; object-fit: cover; flex-shrink: 0; }
        .early-cta-txt { flex: 1; min-width: 0; }
        .early-cta-title { font-size: 15px; font-weight: 700; color: #2B2335; margin-bottom: 4px; }
        .early-cta-sub { font-size: 13px; color: #71687A; line-height: 1.5; }
        .early-cta-btn {
          flex-shrink: 0; background: #C4543B; color: white; font-weight: 700; font-size: 14px;
          padding: 12px 18px; border-radius: 10px; text-decoration: none; white-space: nowrap;
        }
        .early-cta-btn:hover { background: #C4543B; }
        .result-nl-call { display: block; margin-top: 14px; font-size: 13px; color: #C4543B; font-weight: 600; text-decoration: none; }
        @media (max-width: 600px) {
          .early-cta { flex-direction: column; align-items: flex-start; }
          .early-cta-btn { width: 100%; text-align: center; }
        }
        @media print { .early-cta, .result-nl-call { display: none !important; } }

        /* ── QUICK WINS ── */
        .qw {
          background: white;
          border-radius: 16px;
          overflow: hidden;
          box-shadow: 0 1px 2px rgba(43,35,53,0.04), 0 4px 16px rgba(43,35,53,0.05);
          border: 1px solid #EEE4D8;
        }
        .qw-hd {
          padding: 20px 24px;
          border-bottom: 1px solid #EEE4D8;
          display: flex; align-items: flex-start; justify-content: space-between; gap: 12px;
        }
        .qw-hd-left { flex: 1; }
        .qw-hd-label {
          font-size: 10px; font-weight: 700; letter-spacing: 0.1em; text-transform: uppercase;
          color: #9A91A3; margin-bottom: 4px;
        }
        .qw-hd-title { font-size: 16px; font-weight: 800; color: #2B2335; letter-spacing: -0.3px; }
        .qw-hd-sub { font-size: 13px; color: #9A91A3; margin-top: 2px; }

        .qw-row {
          border-bottom: 1px solid #EEE4D8; cursor: pointer;
          transition: background 0.15s;
          position: relative;
        }
        .qw-row:last-child { border-bottom: none; }
        .qw-row:hover { background: #FBF4EC; }

        .qw-row-hd {
          padding: 20px 24px;
          display: flex; align-items: flex-start; gap: 18px;
        }
        .qw-idx {
          font-size: 42px; font-weight: 900; letter-spacing: -3px; line-height: 1;
          color: #EEE4D8; flex-shrink: 0; width: 48px; text-align: center;
          font-variant-numeric: tabular-nums;
          transition: color 0.2s;
          user-select: none;
        }
        .qw-row:hover .qw-idx { color: #EEE4D8; }
        .qw-content { flex: 1; padding-top: 4px; }
        .qw-section-tag {
          font-size: 10px; font-weight: 700; letter-spacing: 0.1em; text-transform: uppercase;
          color: #9A91A3; margin-bottom: 6px;
        }
        .qw-title { font-size: 14px; font-weight: 700; color: #2B2335; line-height: 1.5; margin-bottom: 4px; }
        .qw-preview { font-size: 13px; color: #9A91A3; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; max-width: 100%; }

        .qw-chevron {
          width: 20px; height: 20px; flex-shrink: 0; margin-top: 6px;
          color: #E2D4C3;
          transition: transform 0.25s, color 0.2s;
        }
        .qw-row.open .qw-chevron { transform: rotate(180deg); color: #71687A; }

        .qw-body {
          max-height: 0; overflow: hidden;
          transition: max-height 0.35s cubic-bezier(0.4, 0, 0.2, 1);
        }
        .qw-body-inner {
          padding: 0 24px 20px 90px;
        }
        .qw-body-text {
          font-size: 13px; color: #4A4155; line-height: 1.75;
          padding: 14px 16px;
          background: #FBF4EC;
          border-radius: 10px;
          border-left: 3px solid #E2D4C3;
        }
        .qw-row.open .qw-body-text { border-left-color: currentColor; }

        /* ── GATING ── */
        .gated-zone {
          position: relative;
          overflow: hidden;
        }
        .gated-zone .gate-content {
          transition: filter 0.5s ease, opacity 0.5s ease;
        }
        .gated-zone.locked .gate-content {
          filter: blur(7px);
          pointer-events: none;
          user-select: none;
          opacity: 0.7;
        }
        .gate-mask {
          position: absolute;
          bottom: 0; left: 0; right: 0;
          height: 100%;
          background: linear-gradient(to bottom,
            rgba(255,255,255,0) 0%,
            rgba(255,255,255,0.7) 30%,
            rgba(255,255,255,0.97) 60%,
            rgba(255,255,255,1) 100%
          );
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: flex-end;
          padding-bottom: 20px;
          cursor: pointer;
          transition: opacity 0.4s ease;
          z-index: 2;
        }
        .gated-zone.unlocked .gate-mask {
          opacity: 0;
          pointer-events: none;
        }
        .gated-zone.unlocked .gate-content {
          filter: none;
          pointer-events: auto;
          opacity: 1;
        }
        .gate-lock-badge {
          display: flex; align-items: center; gap: 8px;
          background: linear-gradient(135deg, #D9654A, #D9654A);
          color: white;
          font-size: 13px; font-weight: 700;
          padding: 12px 22px; border-radius: 100px;
          box-shadow: 0 4px 24px rgba(217,101,74,0.45);
          letter-spacing: -0.1px;
          animation: badge-pulse 2.5s ease-in-out infinite;
        }
        @keyframes badge-pulse {
          0%, 100% { box-shadow: 0 4px 24px rgba(217,101,74,0.45); transform: scale(1); }
          50% { box-shadow: 0 6px 32px rgba(217,101,74,0.65); transform: scale(1.03); }
        }

        /* section card gate — full card blur */
        .sec-card-gated {
          position: relative;
          overflow: hidden;
        }
        .sec-card-gated .sec-card-body {
          transition: filter 0.5s ease, opacity 0.5s ease;
        }
        .sec-card-gated.locked .sec-card-body {
          filter: blur(7px);
          pointer-events: none;
          user-select: none;
          opacity: 0.65;
        }
        .sec-card-gate-mask {
          position: absolute; inset: 0;
          background: linear-gradient(to bottom,
            rgba(255,255,255,0) 0%,
            rgba(255,255,255,0.75) 30%,
            rgba(255,255,255,0.97) 65%,
            rgba(255,255,255,1) 100%
          );
          display: flex; flex-direction: column; align-items: center; justify-content: flex-end;
          padding-bottom: 20px; gap: 8px;
          cursor: pointer;
          transition: opacity 0.4s ease;
          z-index: 2;
        }
        .sec-card-gate-hint {
          font-size: 12px; color: #9A91A3; font-weight: 500;
        }
        .sec-card-gated.unlocked .sec-card-gate-mask {
          opacity: 0; pointer-events: none;
        }
        .sec-card-gated.unlocked .sec-card-body {
          filter: none; pointer-events: auto; opacity: 1;
        }

        /* ── RECAP ── */
        .recap {
          background: white; border-radius: 16px;
          border: 1px solid #EEE4D8;
          box-shadow: 0 1px 2px rgba(43,35,53,0.04), 0 4px 16px rgba(43,35,53,0.04);
          overflow: hidden;
        }
        .recap-hd { padding: 18px 22px; border-bottom: 1px solid #EEE4D8; }
        .recap-hd-label { font-size: 10px; font-weight: 700; letter-spacing: 0.1em; text-transform: uppercase; color: #9A91A3; margin-bottom: 3px; }
        .recap-hd-title { font-size: 15px; font-weight: 800; color: #2B2335; letter-spacing: -0.3px; }

        .recap-list { }
        .recap-row {
          display: flex; align-items: center; gap: 14px;
          padding: 12px 22px;
          border-bottom: 1px solid #FFFBF6;
        }
        .recap-row:last-child { border-bottom: none; }
        .recap-icon {
          width: 28px; height: 28px; border-radius: 7px;
          display: flex; align-items: center; justify-content: center; flex-shrink: 0;
          color: #71687A;
        }
        .recap-name { font-size: 13px; font-weight: 600; color: #2B2335; flex: 1; min-width: 0; }
        .recap-bar-wrap { width: 120px; flex-shrink: 0; }
        .recap-bar-track { height: 5px; border-radius: 100px; overflow: hidden; background: #FBF4EC; }
        .recap-bar-fill { height: 100%; border-radius: 100px; transition: width 0.8s ease; }
        .recap-pts { font-size: 12px; font-weight: 700; width: 42px; text-align: right; flex-shrink: 0; }

        @media (max-width: 520px) {
          .recap-bar-wrap { width: 80px; }
        }

        /* ── SECTION CARDS ── */
        .sec-card {
          background: white; border-radius: 16px;
          border: 1px solid #EEE4D8;
          box-shadow: 0 1px 2px rgba(43,35,53,0.04), 0 4px 16px rgba(43,35,53,0.04);
          overflow: hidden;
        }
        .sec-strip { height: 3px; width: 100%; }
        .sec-hd { padding: 18px 22px; border-bottom: 1px solid #FFFBF6; display: flex; align-items: center; gap: 12px; }
        .sec-icon {
          width: 32px; height: 32px; border-radius: 8px;
          display: flex; align-items: center; justify-content: center; flex-shrink: 0;
        }
        .sec-info { flex: 1; min-width: 0; }
        .sec-name { font-size: 14px; font-weight: 800; color: #2B2335; letter-spacing: -0.2px; }
        .sec-desc { font-size: 12px; color: #9A91A3; margin-top: 1px; }
        .sec-score {
          font-size: 13px; font-weight: 800;
          padding: 5px 12px; border-radius: 8px; flex-shrink: 0;
        }
        .sec-banner { width: 100%; height: clamp(90px, 22vw, 140px); object-fit: cover; display: block; }
        .sec-photo-row { padding: 20px 0 4px; display: flex; justify-content: center; }
        .sec-photo { width: 72px; height: 72px; border-radius: 50%; object-fit: cover; border: 2px solid #FBF4EC; }

        .crit {
          border-bottom: 1px solid #FFFBF6; cursor: pointer;
          transition: background 0.15s;
        }
        .crit:last-of-type { border-bottom: none; }
        .crit:hover { background: #FBF4EC; }
        .crit-hd { padding: 14px 22px; display: flex; align-items: center; gap: 12px; }
        .crit-bar-mini {
          width: 36px; height: 36px; flex-shrink: 0; position: relative;
        }
        .crit-bar-mini svg { transform: rotate(-90deg); }
        .crit-mini-track { fill: none; stroke: #FBF4EC; stroke-width: 3; }
        .crit-mini-fill  { fill: none; stroke-width: 3; stroke-linecap: round; transition: stroke-dashoffset 0.7s ease; }
        .crit-name { font-size: 13px; font-weight: 600; color: #2B2335; flex: 1; line-height: 1.45; }
        .crit-pts { font-size: 12px; font-weight: 700; flex-shrink: 0; }
        .crit-chev-wrap {
          display: flex; align-items: center; gap: 4px;
          flex-shrink: 0;
          color: #9A91A3; font-size: 11px; font-weight: 600;
          transition: color 0.15s;
        }
        .crit:hover .crit-chev-wrap { color: #D9654A; }
        .crit.open .crit-chev-wrap { color: #D9654A; }
        .crit-chev-label { white-space: nowrap; }
        .crit.open .crit-chev-label { display: none; }
        .crit-chev {
          width: 14px; height: 14px; flex-shrink: 0;
          transition: transform 0.25s;
        }
        .crit.open .crit-chev { transform: rotate(180deg); }

        .crit-body { max-height: 0; overflow: hidden; transition: max-height 0.3s cubic-bezier(0.4,0,0.2,1); }
        .crit-body-inner {
          padding: 0 22px 16px 70px;
          font-size: 13px; color: #4A4155; line-height: 1.75;
        }
        .crit-expl {
          padding: 12px 16px; border-radius: 9px; background: #FBF4EC;
          border-left: 3px solid #EEE4D8;
        }

        .sec-ft {
          padding: 11px 22px; background: #FBF4EC; border-top: 1px solid #EEE4D8;
          display: flex; align-items: center; gap: 12px;
        }
        .sec-ft-track { flex: 1; height: 3px; background: #EEE4D8; border-radius: 100px; overflow: hidden; }
        .sec-ft-fill  { height: 100%; border-radius: 100px; }
        .sec-ft-label { font-size: 11px; font-weight: 700; white-space: nowrap; }

        /* ── CTA (generic) ── */
        .cta {
          background: white; border-radius: 16px;
          border: 1px solid #EEE4D8;
          box-shadow: 0 1px 2px rgba(43,35,53,0.04), 0 4px 16px rgba(43,35,53,0.04);
          overflow: hidden;
        }
        .cta-top-bar { height: 3px; background: linear-gradient(90deg, #D9654A, #D9654A 60%, #D9654A); }
        .cta-body { padding: 36px 28px; display: flex; flex-direction: column; align-items: flex-start; gap: 0; }
        .cta-eyebrow {
          font-size: 10px; font-weight: 700; letter-spacing: 0.12em; text-transform: uppercase;
          color: #D9654A; margin-bottom: 12px;
        }
        .cta-h {
          font-size: clamp(22px, 4.5vw, 28px); font-weight: 900;
          color: #2B2335; letter-spacing: -0.6px; line-height: 1.2;
          margin-bottom: 12px;
        }
        .cta-sub { font-size: 14px; color: #71687A; line-height: 1.75; max-width: 440px; margin-bottom: 28px; }
        .cta-btn {
          display: inline-flex; align-items: center; gap: 7px;
          background: #D9654A;
          color: white; font-size: 14px; font-weight: 700; letter-spacing: -0.1px;
          padding: 12px 22px; border-radius: 10px;
          text-decoration: none;
          box-shadow: 0 1px 2px rgba(196,84,59,0.2), 0 4px 14px rgba(196,84,59,0.3);
          transition: transform 0.15s, box-shadow 0.15s, background 0.15s;
        }
        .cta-btn:hover {
          background: #C4543B;
          transform: translateY(-1px);
          box-shadow: 0 2px 4px rgba(196,84,59,0.2), 0 8px 20px rgba(196,84,59,0.35);
        }
        .cta-btn svg { transition: transform 0.15s; }
        .cta-btn:hover svg { transform: translateX(2px); }

        /* ── RESULT CTA (shown after form) ── */
        #result-cta { display: none; }
        #result-cta.visible { display: block; }

        .result-cta-call {
          background: white; border-radius: 16px;
          border: 1px solid #EEE4D8;
          box-shadow: 0 1px 2px rgba(43,35,53,0.04), 0 4px 16px rgba(43,35,53,0.04);
          overflow: hidden;
        }
        .result-cta-call-bar { height: 3px; background: linear-gradient(90deg, #D9654A, #D9654A 60%, #D9654A); }
        .result-cta-call-body { padding: 36px 28px; }
        .result-eyebrow {
          font-size: 10px; font-weight: 700; letter-spacing: 0.12em; text-transform: uppercase;
          color: #D9654A; margin-bottom: 12px;
        }
        .result-h {
          font-size: clamp(20px, 4vw, 26px); font-weight: 900;
          color: #2B2335; letter-spacing: -0.6px; line-height: 1.2;
          margin-bottom: 10px;
        }
        .result-sub { font-size: 14px; color: #71687A; line-height: 1.75; margin-bottom: 24px; }
        .result-btn-call {
          display: inline-flex; align-items: center; gap: 7px;
          background: #D9654A; color: white;
          font-size: 14px; font-weight: 700;
          padding: 13px 24px; border-radius: 10px;
          text-decoration: none;
          box-shadow: 0 1px 2px rgba(196,84,59,0.2), 0 4px 14px rgba(196,84,59,0.3);
          transition: transform 0.15s, box-shadow 0.15s, background 0.15s;
        }
        .result-btn-call:hover {
          background: #C4543B; transform: translateY(-1px);
          box-shadow: 0 2px 4px rgba(196,84,59,0.2), 0 8px 20px rgba(196,84,59,0.35);
        }

        .result-cta-newsletter {
          background: white; border-radius: 16px;
          border: 1px solid #EEE4D8;
          box-shadow: 0 1px 2px rgba(43,35,53,0.04), 0 4px 16px rgba(43,35,53,0.04);
          overflow: hidden;
        }
        .result-cta-newsletter-bar { height: 3px; background: linear-gradient(90deg, #5B8A6B, #4A7358); }
        .result-cta-newsletter-body { padding: 36px 28px; }
        .result-check-icon {
          width: 40px; height: 40px; border-radius: 50%;
          background: #EAF2EC; display: flex; align-items: center; justify-content: center;
          margin-bottom: 16px; color: #5B8A6B;
        }
        .result-nl-title {
          font-size: clamp(18px, 3.5vw, 22px); font-weight: 900;
          color: #2B2335; letter-spacing: -0.5px; line-height: 1.3;
          margin-bottom: 10px;
        }
        .result-nl-sub { font-size: 14px; color: #71687A; line-height: 1.75; margin-bottom: 24px; }
        .result-btn-li {
          display: inline-flex; align-items: center; gap: 7px;
          background: #2B2335; color: white;
          font-size: 14px; font-weight: 700;
          padding: 13px 24px; border-radius: 10px;
          text-decoration: none;
          transition: transform 0.15s, background 0.15s;
        }
        .result-btn-li:hover { background: #2B2335; transform: translateY(-1px); }

        /* ── STICKY BAR ── */
        #sticky-bar {
          position: fixed; bottom: 0; left: 0; right: 0; z-index: 90;
          background: rgba(43, 35, 53, 0.97);
          backdrop-filter: blur(20px) saturate(180%);
          border-top: 1px solid rgba(255,255,255,0.08);
          padding: 12px 20px;
          display: flex; align-items: center; justify-content: space-between; gap: 12px;
          transform: translateY(100%);
          transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1);
        }
        #sticky-bar.visible { transform: translateY(0); }
        #sticky-bar.hidden { transform: translateY(100%); }
        .sticky-bar-text {
          font-size: 13px; font-weight: 600; color: rgba(255,255,255,0.75);
          line-height: 1.4;
        }
        .sticky-bar-text strong { color: white; }
        .sticky-bar-btn {
          flex-shrink: 0;
          background: linear-gradient(135deg, #D9654A, #D9654A);
          color: white; font-size: 13px; font-weight: 700;
          padding: 10px 18px; border-radius: 9px;
          border: none; cursor: pointer;
          display: flex; align-items: center; gap: 6px;
          box-shadow: 0 2px 12px rgba(217,101,74,0.4);
          transition: transform 0.15s, box-shadow 0.15s;
          white-space: nowrap;
        }
        .sticky-bar-btn:hover {
          transform: translateY(-1px);
          box-shadow: 0 4px 18px rgba(217,101,74,0.5);
        }

        /* ── MODAL ── */
        #modal-bg {
          position: fixed; inset: 0; z-index: 200;
          background: rgba(43,35,53,0.55);
          backdrop-filter: blur(4px);
          display: flex; align-items: flex-end; justify-content: center;
          opacity: 0; pointer-events: none;
          transition: opacity 0.3s ease;
        }
        @media (min-width: 540px) {
          #modal-bg { align-items: center; }
        }
        #modal-bg.open { opacity: 1; pointer-events: auto; }
        .modal-box {
          background: white; width: 100%; max-width: 480px;
          border-radius: 24px 24px 0 0;
          padding: 8px 0 0;
          box-shadow: 0 -4px 40px rgba(43,35,53,0.15);
          transform: translateY(40px);
          transition: transform 0.35s cubic-bezier(0.16, 1, 0.3, 1);
          max-height: 92vh; overflow-y: auto;
        }
        @media (min-width: 540px) {
          .modal-box {
            border-radius: 20px;
            transform: scale(0.96) translateY(10px);
            max-height: 80vh;
          }
        }
        #modal-bg.open .modal-box {
          transform: translateY(0);
        }
        @media (min-width: 540px) {
          #modal-bg.open .modal-box { transform: scale(1) translateY(0); }
        }
        .modal-handle {
          width: 36px; height: 4px; border-radius: 100px;
          background: #EEE4D8; margin: 0 auto 20px;
        }
        @media (min-width: 540px) { .modal-handle { display: none; } }
        .modal-close {
          position: absolute; top: 16px; right: 16px;
          width: 28px; height: 28px; border-radius: 50%;
          background: #FBF4EC; border: none; cursor: pointer;
          display: flex; align-items: center; justify-content: center;
          color: #71687A; transition: background 0.15s;
        }
        .modal-close:hover { background: #EEE4D8; }
        .modal-inner { padding: 0 24px 32px; position: relative; }
        .modal-progress {
          display: flex; gap: 6px; margin-bottom: 24px;
        }
        .mpd {
          flex: 1; height: 3px; border-radius: 100px;
          background: #FBF4EC; overflow: hidden;
          transition: background 0.3s;
        }
        .mpd.active { background: #D9654A; }
        .mpd.done { background: #E2D4C3; }

        /* question steps */
        .q-step { display: none; }
        .q-step.active { display: block; }
        .q-label {
          font-size: 10px; font-weight: 700; letter-spacing: 0.1em; text-transform: uppercase;
          color: #9A91A3; margin-bottom: 10px;
        }
        .q-title {
          font-size: clamp(17px, 4vw, 20px); font-weight: 800;
          color: #2B2335; letter-spacing: -0.4px; line-height: 1.35;
          margin-bottom: 20px;
        }
        .q-opts { display: flex; flex-direction: column; gap: 10px; }
        .q-opt {
          padding: 14px 16px;
          border: 1.5px solid #EEE4D8; border-radius: 12px;
          font-size: 14px; font-weight: 600; color: #2B2335;
          background: white; cursor: pointer; text-align: left;
          transition: border-color 0.15s, background 0.15s, color 0.15s;
          display: flex; align-items: center; gap: 10px;
          line-height: 1.4;
        }
        .q-opt:hover { border-color: #D9654A; background: #FBE9E1; color: #D9654A; }
        .q-opt.selected { border-color: #D9654A; background: #FBE9E1; color: #D9654A; }
        .q-opt-icon {
          width: 32px; height: 32px; border-radius: 8px; flex-shrink: 0;
          background: #FBF4EC;
          display: flex; align-items: center; justify-content: center;
          font-size: 16px;
        }
        .q-opt:hover .q-opt-icon,
        .q-opt.selected .q-opt-icon { background: #FBE9E1; }

        /* ── FOOTER ── */
        .pf { display: flex; align-items: center; gap: 14px; padding-top: 24px; border-top: 1px solid #EEE4D8; flex-wrap: wrap; }
        .pf-img { width: 42px; height: 42px; border-radius: 50%; object-fit: cover; flex-shrink: 0; border: 1.5px solid #EEE4D8; }
        .pf-name { font-size: 13px; font-weight: 700; color: #2B2335; margin-bottom: 1px; }
        .pf-sub { font-size: 12px; color: #9A91A3; margin-bottom: 4px; }
        .pf-link { font-size: 12px; color: #D9654A; font-weight: 600; text-decoration: none; }
        .pf-right { margin-left: auto; font-size: 11px; color: #E2D4C3; letter-spacing: 0.05em; }

        @media (max-width: 480px) {
          .qw-body-inner { padding-left: 24px; }
          .crit-body-inner { padding-left: 22px; }
          .qw-idx { width: 36px; font-size: 34px; }
          .cta-body { padding: 28px 20px; }
          .result-cta-call-body, .result-cta-newsletter-body { padding: 28px 20px; }
          .pf-right { display: none; }
          .sticky-bar-text { display: none; }
        }
      
        /* ── Charte Romain Bour : chaleureuse, fine, humaine ── */
        body { background: #FFFBF6 !important; color: #2B2335; font-family: 'DM Sans', system-ui, sans-serif !important; }
        .hero { background: #2B2335 !important; }
        .hero-bg { background:
            radial-gradient(ellipse 60% 55% at 100% 100%, rgba(217,101,74,0.38) 0%, transparent 65%),
            radial-gradient(ellipse 45% 35% at 0% 0%, rgba(233,182,92,0.07) 0%, transparent 60%) !important; }
        .hero-dots { display: none !important; }
        .hero-name, .score-num, .score-denom, .recap-hd-title, .qw-hd-title, .early-cta-title,
        .result-nl-title, .result-h, .cta-h, .q-title, .sec-name, .qw-idx {
          font-family: 'Newsreader', Georgia, serif !important; font-weight: 400 !important; letter-spacing: -0.01em !important;
        }
        .score-num { font-weight: 300 !important; letter-spacing: -0.04em !important; }
        .hero-name { font-size: clamp(24px, 5vw, 34px) !important; }
        .recap-hd-title, .qw-hd-title { font-size: 22px !important; }
        .sec-name { font-size: 18px !important; }
        .early-cta-title { font-size: 19px !important; }
        .recap-hd-label, .qw-hd-label, .sec-ft-label, .gauge-label { letter-spacing: 0.12em !important; text-transform: uppercase; font-size: 11px !important; color: #D9654A !important; }
        .early-cta-btn, .result-btn, .pdf-btn, .sticky-bar-btn, .cta-btn, .gate-lock-badge { border-radius: 999px !important; }
        .early-cta, .recap, .qw, .sec-card, .pdf-bar { box-shadow: none !important; border-color: #EEE4D8 !important; }
      `}</style>

      {booked && <style>{`.early-cta, #generic-cta, #sticky-bar { display: none !important; }`}</style>}

      {/* ── SCRIPTS ── */}
      <script dangerouslySetInnerHTML={{ __html: `
        (function() {
          document.documentElement.lang = '${lang}';
          var TARGET = ${gPct};
          var COLOR  = '${t.color}';
          var AUDIT_ID = ${JSON.stringify(auditId).replace(/</g, '\\u003c')};
          var CALENDLY_URL = '/api/track/calendly?id=' + AUDIT_ID;
          var LOCK_KEY = 'optin_unlocked_' + AUDIT_ID;
          var ANS_KEY  = 'optin_ans3_' + AUDIT_ID;
          var FROM_RDV = ${booked ? 'true' : 'false'};

          var answers = { q1: null, q2: null, q3: null };
          var currentStep = 1;

          function easeOut(t) { return 1 - Math.pow(1 - t, 3); }

          /* ── Score counter + gauge ── */
          window.addEventListener('DOMContentLoaded', function() {
            var numEl  = document.getElementById('score-num');
            var fillEl = document.getElementById('gauge-fill');
            var tierEl = document.getElementById('score-tier');

            if (numEl) {
              setTimeout(function() {
                var start = null, dur = 1400;
                function step(ts) {
                  if (!start) start = ts;
                  var p = Math.min((ts - start) / dur, 1);
                  var e = easeOut(p);
                  numEl.textContent = Math.round(e * TARGET);
                  if (p > 0.65) numEl.style.color = COLOR;
                  if (p < 1) { requestAnimationFrame(step); }
                  else {
                    numEl.textContent = TARGET;
                    numEl.style.color = COLOR;
                    if (tierEl) tierEl.classList.add('visible');
                  }
                }
                if (fillEl) fillEl.style.width = TARGET + '%';
                requestAnimationFrame(step);
              }, 200);
            }

            /* ── Accordions: quick wins ── */
            document.querySelectorAll('.qw-row').forEach(function(row) {
              row.addEventListener('click', function() {
                var body = row.querySelector('.qw-body');
                var inner = row.querySelector('.qw-body-inner');
                if (!body || !inner) return;
                var isOpen = row.classList.contains('open');
                if (isOpen) {
                  body.style.maxHeight = '0';
                  row.classList.remove('open');
                } else {
                  body.style.maxHeight = inner.scrollHeight + 'px';
                  row.classList.add('open');
                }
              });
            });

            /* ── Accordions: criteria ── */
            document.querySelectorAll('.crit').forEach(function(crit) {
              crit.addEventListener('click', function() {
                var body = crit.querySelector('.crit-body');
                var inner = crit.querySelector('.crit-body-inner');
                if (!body || !inner) return;
                var isOpen = crit.classList.contains('open');
                if (isOpen) {
                  body.style.maxHeight = '0';
                  crit.classList.remove('open');
                } else {
                  body.style.maxHeight = inner.scrollHeight + 'px';
                  crit.classList.add('open');
                }
              });
            });

            /* ── Scroll-triggered bars ── */
            var bars = document.querySelectorAll('[data-bar]');
            var observed = new Set();
            if (window.IntersectionObserver) {
              var obs = new IntersectionObserver(function(entries) {
                entries.forEach(function(entry) {
                  if (entry.isIntersecting && !observed.has(entry.target)) {
                    observed.add(entry.target);
                    var el = entry.target;
                    var pct = el.getAttribute('data-bar');
                    setTimeout(function() { el.style.width = pct + '%'; }, 100);
                  }
                });
              }, { threshold: 0.1 });
              bars.forEach(function(b) { obs.observe(b); });
            } else {
              bars.forEach(function(b) { b.style.width = b.getAttribute('data-bar') + '%'; });
            }

            /* ── Mini donut circles ── */
            document.querySelectorAll('[data-ring]').forEach(function(el) {
              var pct = parseFloat(el.getAttribute('data-ring'));
              var r = 14; var circ = 2 * Math.PI * r;
              el.style.strokeDasharray = circ;
              el.style.strokeDashoffset = circ;
              setTimeout(function() {
                el.style.strokeDashoffset = circ - (pct / 100) * circ;
              }, 300);
            });

            /* ── Sticky bar: show after hero scrolls out ── */
            var hero = document.querySelector('.hero');
            var stickyBar = document.getElementById('sticky-bar');
            var alreadyUnlocked = localStorage.getItem(LOCK_KEY);

            if ((alreadyUnlocked || FROM_RDV) && stickyBar) {
              var savedAns = FROM_RDV ? 'rdv' : localStorage.getItem(ANS_KEY);
              unlockContent(savedAns, false);
            } else if (stickyBar && hero) {
              setTimeout(function() {
                var heroObs = new IntersectionObserver(function(entries) {
                  entries.forEach(function(entry) {
                    if (!entry.isIntersecting) {
                      stickyBar.classList.add('visible');
                    } else {
                      stickyBar.classList.remove('visible');
                    }
                  });
                }, { threshold: 0 });
                heroObs.observe(hero);
              }, 1000);
            }

            /* ── Gate mask click → open modal ── */
            document.querySelectorAll('.gate-mask, .sec-card-gate-mask').forEach(function(mask) {
              mask.addEventListener('click', function(e) { e.stopPropagation(); openModal(); });
            });

            /* ── Sticky bar button ── */
            var sBtn = document.getElementById('sticky-bar-btn');
            if (sBtn) sBtn.addEventListener('click', openModal);

            /* ── Modal close ── */
            var modalBg = document.getElementById('modal-bg');
            var mClose = document.getElementById('modal-close');
            if (modalBg) {
              modalBg.addEventListener('click', function(e) {
                if (e.target === modalBg) closeModal();
              });
            }
            if (mClose) mClose.addEventListener('click', closeModal);

            /* ── Q options ── */
            document.querySelectorAll('.q-opt').forEach(function(opt) {
              opt.addEventListener('click', function() {
                var step = opt.closest('.q-step');
                step.querySelectorAll('.q-opt').forEach(function(o) { o.classList.remove('selected'); });
                opt.classList.add('selected');
                var q = opt.getAttribute('data-q');
                var val = opt.getAttribute('data-val');
                answers[q] = val;
                setTimeout(function() { goNext(); }, 320);
              });
            });
          });

          function openModal() {
            var modalBg = document.getElementById('modal-bg');
            if (modalBg) modalBg.classList.add('open');
            document.body.style.overflow = 'hidden';
            setStep(1);
          }

          function closeModal() {
            var modalBg = document.getElementById('modal-bg');
            if (modalBg) modalBg.classList.remove('open');
            document.body.style.overflow = '';
          }

          function setStep(n) {
            currentStep = n;
            document.querySelectorAll('.q-step').forEach(function(s) { s.classList.remove('active'); });
            var target = document.getElementById('q-step-' + n);
            if (target) target.classList.add('active');
            updateProgress(n);
          }

          function updateProgress(n) {
            var dots = document.querySelectorAll('.mpd');
            dots.forEach(function(d, i) {
              d.classList.remove('active', 'done');
              if (i + 1 === n) d.classList.add('active');
              else if (i + 1 < n) d.classList.add('done');
            });
          }

          function goNext() {
            if (currentStep < 3) {
              setStep(currentStep + 1);
            } else {
              finishForm();
            }
          }

          function finishForm() {
            var ans3 = answers.q3;
            /* Save to localStorage */
            localStorage.setItem(LOCK_KEY, '1');
            localStorage.setItem(ANS_KEY, ans3 || '');
            /* Save to Supabase via API route (best-effort) */
            fetch('/api/qualify', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ auditId: AUDIT_ID, q1: answers.q1, q2: answers.q2, q3: answers.q3 })
            }).catch(function() {});
            closeModal();
            unlockContent(ans3, true);
          }

          function unlockContent(ans3, animate) {
            var stickyBar = document.getElementById('sticky-bar');
            /* Remove all gates */
            document.querySelectorAll('.gated-zone').forEach(function(z) {
              if (animate) {
                z.classList.add('unlocked');
                setTimeout(function() { z.classList.remove('locked'); }, 500);
              } else {
                z.classList.remove('locked');
                z.classList.add('unlocked');
              }
            });
            document.querySelectorAll('.sec-card-gated').forEach(function(z) {
              if (animate) {
                z.classList.add('unlocked');
                setTimeout(function() { z.classList.remove('locked'); }, 500);
              } else {
                z.classList.remove('locked');
                z.classList.add('unlocked');
              }
            });
            /* Hide sticky bar */
            if (stickyBar) { stickyBar.classList.remove('visible'); stickyBar.classList.add('hidden'); }
            /* Show personalized CTA */
            var resultCta = document.getElementById('result-cta');
            var genericCta = document.getElementById('generic-cta');
            if (resultCta) resultCta.classList.add('visible');
            if (genericCta) genericCta.style.display = 'none';
            /* Show correct result variant */
            var callBox = document.getElementById('result-call');
            var nlBox   = document.getElementById('result-nl');
            if (ans3 === 'rdv') {
              /* a déjà réservé : ni appel à prendre, ni newsletter */
              if (callBox) callBox.style.display = 'none';
              if (nlBox)   nlBox.style.display   = 'none';
              if (resultCta) resultCta.style.display = 'none';
            } else if (ans3 === 'accompagne') {
              if (callBox) callBox.style.display = 'block';
              if (nlBox)   nlBox.style.display   = 'none';
            } else {
              if (callBox) callBox.style.display = 'none';
              if (nlBox)   nlBox.style.display   = 'block';
            }
            /* Scroll to result */
            if (animate && resultCta) {
              setTimeout(function() {
                resultCta.scrollIntoView({ behavior: 'smooth', block: 'center' });
              }, 600);
            }
          }
        })();
      ` }} />

      {/* ── NAV ── */}
      <nav className="nav">
        <div className="nav-brand">
          <div className="nav-logo">R</div>
          <span className="nav-name">Romain Bour</span>
        </div>
        <span className="nav-tag">{tr.navTag}</span>
      </nav>

      {/* ── HERO ── */}
      <div className="hero" lang={lang}>
        <div className="hero-bg" />
        <div className="hero-dots" />
        <div className="hero-inner">
          {data.photo_url && (
            <img className="hero-avatar" src={data.photo_url} alt={`${data.first_name} ${data.last_name}`} />
          )}
          <h1 className="hero-name">{data.first_name} {data.last_name}</h1>
          <p className="hero-date">
            {tr.analysisOf}{new Date(data.analyzed_at).toLocaleDateString(tr.locale, { day: 'numeric', month: 'long', year: 'numeric' })}
          </p>

          <div className="score-num-row">
            <span id="score-num" className="score-num">0</span>
            <span className="score-denom">/100</span>
          </div>

          <div id="score-tier" className="score-tier" style={{ background: t.bg, color: t.color, border: `1px solid ${t.border}` }}>
            <span className="score-tier-dot" style={{ background: t.color }} />
            {t.label}
          </div>

          <div className="gauge">
            <div className="gauge-track">
              <div
                id="gauge-fill"
                className="gauge-fill"
                style={{ background: `linear-gradient(90deg, ${t.color}CC, ${t.color})`, width: '0%' }}
              />
            </div>
            <div className="gauge-labels">
              {['0', '25', '50', '75', '100'].map(v => (
                <span key={v} className="gauge-label">{v}</span>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="wrap" lang={lang}>

        {/* ── QUICK WINS ── */}
        {quickWins.length > 0 && (
          <div className="qw">
            <div className="qw-hd">
              <div className="qw-hd-left">
                <p className="qw-hd-label">{tr.qwLabel}</p>
                <p className="qw-hd-title">{tr.qwTitle}</p>
                <p className="qw-hd-sub">{tr.qwSub}</p>
              </div>
            </div>

            {/* Priority 01 — free */}
            {quickWins[0] && (
              <div className="qw-row">
                <div className="qw-row-hd">
                  <span className="qw-idx">01</span>
                  <div className="qw-content">
                    <p className="qw-section-tag">{quickWins[0].section}</p>
                    <p className="qw-title">{quickWins[0].titre}</p>
                    {quickWins[0].explication && (
                      <p className="qw-preview">{quickWins[0].explication.slice(0, 70)}{quickWins[0].explication.length > 70 ? '…' : ''}</p>
                    )}
                  </div>
                  <svg className="qw-chevron" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
                    <path d="M4 6l4 4 4-4"/>
                  </svg>
                </div>
                {quickWins[0].explication && (
                  <div className="qw-body">
                    <div className="qw-body-inner">
                      <div className="qw-body-text">{quickWins[0].explication}</div>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Priorities 02 & 03 — gated */}
            {quickWins.length > 1 && (
              <div className="gated-zone locked" style={{ minHeight: '120px' }}>
                <div className="gate-content">
                  {quickWins.slice(1).map((w, i) => (
                    <div key={i} className="qw-row">
                      <div className="qw-row-hd">
                        <span className="qw-idx">0{i + 2}</span>
                        <div className="qw-content">
                          <p className="qw-section-tag">{w.section}</p>
                          <p className="qw-title">{w.titre}</p>
                          {w.explication && (
                            <p className="qw-preview">{w.explication.slice(0, 70)}{w.explication.length > 70 ? '…' : ''}</p>
                          )}
                        </div>
                        <svg className="qw-chevron" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
                          <path d="M4 6l4 4 4-4"/>
                        </svg>
                      </div>
                      {w.explication && (
                        <div className="qw-body">
                          <div className="qw-body-inner">
                            <div className="qw-body-text">{w.explication}</div>
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
                <div className="gate-mask">
                  <div className="gate-lock-badge">
                    <svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                      <rect x="3" y="7" width="10" height="8" rx="2"/>
                      <path d="M5.5 7V5a2.5 2.5 0 015 0v2"/>
                    </svg>
                    {tr.unlockMore(quickWins.length - 1)}
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* ── EARLY CALL CTA (visible to everyone) ── */}
        <div className="early-cta">
          <img className="early-cta-img" src="/romain-face.jpeg" alt="Romain Bour" />
          <div className="early-cta-txt">
            <p className="early-cta-title">{tr.earlyTitle}</p>
            <p className="early-cta-sub">{tr.earlySub}</p>
          </div>
          <a className="early-cta-btn" href={`/api/track/calendly?id=${auditId}`} target="_blank" rel="noreferrer">
            {tr.earlyBtn}
          </a>
        </div>

        {/* ── RECAP ── */}
        <div className="recap">
          <div className="recap-hd">
            <p className="recap-hd-label">{tr.recapLabel}</p>
            <p className="recap-hd-title">{tr.recapTitle}</p>
          </div>
          <div className="recap-list">
            {SECTIONS.map((s) => {
              const max = s.max
              const pts = sectionPts(s.key, max)
              const c = scoreColor(pts / max)
              const pct = Math.round((pts / max) * 100)
              return (
                <div key={s.key} className="recap-row">
                  <div
                    className="recap-icon"
                    style={{ background: c.soft }}
                    dangerouslySetInnerHTML={{ __html: ICONS[s.key] || '' }}
                  />
                  <span className="recap-name">{s.label}</span>
                  <div className="recap-bar-wrap">
                    <div className="recap-bar-track">
                      <div
                        className="recap-bar-fill"
                        data-bar={pct}
                        style={{ width: '0%', background: c.bar }}
                      />
                    </div>
                  </div>
                  <span className="recap-pts" style={{ color: c.text }}>{pts}/{max}</span>
                </div>
              )
            })}
          </div>
        </div>

        {/* ── SECTION DETAIL CARDS — all gated ── */}
        {SECTIONS.map((s) => {
          const max = s.max
          const pts = sectionPts(s.key, max)
          const c = scoreColor(pts / max)
          const pct = Math.round((pts / max) * 100)
          const criteres = getCriteres(data, s.key)
          return (
            <div key={s.key} className="sec-card sec-card-gated locked">
              <div className="sec-card-body">
                <div className="sec-card">
                  <div className="sec-strip" style={{ background: c.bar }} />
                  <div className="sec-hd">
                    <div
                      className="sec-icon"
                      style={{ background: c.soft, color: c.text }}
                      dangerouslySetInnerHTML={{ __html: ICONS[s.key] || '' }}
                    />
                    <div className="sec-info">
                      <p className="sec-name">{s.label}</p>
                      <p className="sec-desc">{s.desc}</p>
                    </div>
                    <span className="sec-score" style={{ background: c.soft, color: c.text, border: `1px solid ${c.border}` }}>
                      {pts}/{max}
                    </span>
                  </div>

                  {s.key === 'banner' && data.cover_url && <img className="sec-banner" src={data.cover_url} alt={tr.altBanner} />}
                  {s.key === 'photo' && data.photo_url && (
                    <div className="sec-photo-row">
                      <img className="sec-photo" src={data.photo_url} alt={tr.altPhoto} />
                    </div>
                  )}

                  {criteres.map((cr, i) => {
                    const cc = scoreColor(cr.pts / cr.max)
                    const r = 14; const circ = 2 * Math.PI * r
                    const initOffset = circ
                    return (
                      <div key={i} className="crit">
                        <div className="crit-hd">
                          <div className="crit-bar-mini">
                            <svg width="36" height="36" viewBox="0 0 36 36">
                              <circle className="crit-mini-track" cx="18" cy="18" r={r} />
                              <circle
                                className="crit-mini-fill"
                                cx="18" cy="18" r={r}
                                stroke={cc.bar}
                                data-ring={Math.round((cr.pts / cr.max) * 100)}
                                style={{ strokeDasharray: circ, strokeDashoffset: initOffset }}
                              />
                            </svg>
                          </div>
                          <span className="crit-name">{cr.titre}</span>
                          <span className="crit-pts" style={{ color: cc.text }}>{cr.pts}/{cr.max}</span>
                          {cr.explication && (
                            <div className="crit-chev-wrap">
                              <span className="crit-chev-label">{tr.see}</span>
                              <svg className="crit-chev" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                                <path d="M4 6l4 4 4-4"/>
                              </svg>
                            </div>
                          )}
                        </div>
                        {cr.explication && (
                          <div className="crit-body">
                            <div className="crit-body-inner">
                              <div className="crit-expl" style={{ borderLeftColor: cc.bar }}>{cr.explication}</div>
                            </div>
                          </div>
                        )}
                      </div>
                    )
                  })}

                  <div className="sec-ft">
                    <div className="sec-ft-track">
                      <div
                        className="sec-ft-fill"
                        data-bar={pct}
                        style={{ width: '0%', background: c.bar }}
                      />
                    </div>
                    <span className="sec-ft-label" style={{ color: c.text }}>{pct}%</span>
                  </div>
                </div>
              </div>
              <div className="sec-card-gate-mask">
                <div className="gate-lock-badge">
                  <svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                    <rect x="3" y="7" width="10" height="8" rx="2"/>
                    <path d="M5.5 7V5a2.5 2.5 0 015 0v2"/>
                  </svg>
                  {tr.gateFull}
                </div>
                <p className="sec-card-gate-hint">{tr.gateHint}</p>
              </div>
            </div>
          )
        })}

        {/* ── GENERIC CTA (shown before form) ── */}
        <div id="generic-cta" className="cta">
          <div className="cta-top-bar" />
          <div className="cta-body">
            <p className="cta-eyebrow">{tr.ctaEyebrow}</p>
            <h2 className="cta-h">{tr.ctaH1}<br />{tr.ctaH2}</h2>
            <p className="cta-sub">
              {tr.ctaSub}
            </p>
            <button
              className="cta-btn"
              onClick={undefined}
              style={{ border: 'none', cursor: 'pointer' }}
              id="generic-cta-btn"
            >
              {tr.ctaBtn}
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <path d="M2 7h10M8 3l4 4-4 4"/>
              </svg>
            </button>
          </div>
        </div>

        {/* ── RESULT CTA (shown after form) ── */}
        <div id="result-cta">
          {/* Accompagné → Calendly */}
          <div id="result-call" className="result-cta-call" style={{ display: 'none' }}>
            <div className="result-cta-call-bar" />
            <div className="result-cta-call-body">
              <p className="result-eyebrow">{tr.callEyebrow}</p>
              <h2 className="result-h">{tr.callH1}<br />{tr.callH2}</h2>
              <p className="result-sub">
                {tr.callSub}
              </p>
              <a className="result-btn-call" href={`/api/track/calendly?id=${auditId}`} target="_blank" rel="noreferrer">
                {tr.callBtn}
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <path d="M2 7h10M8 3l4 4-4 4"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Seul → Newsletter */}
          <div id="result-nl" className="result-cta-newsletter" style={{ display: 'none' }}>
            <div className="result-cta-newsletter-bar" />
            <div className="result-cta-newsletter-body">
              <div className="result-check-icon">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 10l4.5 4.5 7.5-8"/>
                </svg>
              </div>
              <h2 className="result-nl-title">{tr.nlTitle}</h2>
              <p className="result-nl-sub">
                {tr.nlSub}
              </p>
              <a className="result-btn-li" href="https://www.linkedin.com/in/romainbour/" target="_blank" rel="noreferrer">
                {tr.followLi}
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <path d="M2 7h10M8 3l4 4-4 4"/>
                </svg>
              </a>
              <a className="result-nl-call" href={`/api/track/calendly?id=${auditId}`} target="_blank" rel="noreferrer">
                {tr.nlCall}
              </a>
            </div>
          </div>
        </div>

        {/* ── PDF DOWNLOAD BAR ── */}
        <div className="pdf-bar">
          <p className="pdf-hint">{tr.pdfHint}</p>
          <button className="pdf-btn" id="pdf-btn">
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M8 2v9M5 8l3 3 3-3M2 13h12"/>
            </svg>
            {tr.pdfBtn}
          </button>
        </div>

        {/* ── FOOTER ── */}
        <div className="pf">
          <img className="pf-img" src="/romain-face.jpeg" alt="Romain Bour" />
          <div>
            <p className="pf-name">Romain Bour</p>
            <p className="pf-sub">{tr.pfSub}</p>
            <a className="pf-link" href="https://www.linkedin.com/in/romainbour/" target="_blank" rel="noreferrer">{tr.pfLink}</a>
          </div>
          <span className="pf-right">Optin.ia</span>
        </div>

      </div>

      {/* ── STICKY BAR ── */}
      <div id="sticky-bar">
        <p className="sticky-bar-text"><strong>{tr.stickyStrong}</strong>{tr.stickyRest}</p>
        <button className="sticky-bar-btn" id="sticky-bar-btn">
          {tr.stickyBtn}
          <svg width="13" height="13" viewBox="0 0 13 13" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <path d="M2 6.5h9M7 3l3.5 3.5L7 10"/>
          </svg>
        </button>
      </div>

      {/* ── MODAL ── */}
      <div id="modal-bg">
        <div className="modal-box">
          <div className="modal-handle" />
          <div className="modal-inner" style={{ position: 'relative' }}>
            <button className="modal-close" id="modal-close" aria-label={tr.close}>
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <path d="M1 1l10 10M11 1L1 11"/>
              </svg>
            </button>

            {/* Progress dots */}
            <div className="modal-progress">
              <div className="mpd active" />
              <div className="mpd" />
              <div className="mpd" />
            </div>

            {/* Step 1 */}
            <div id="q-step-1" className="q-step active">
              <p className="q-label">{tr.qLabel(1)}</p>
              <h3 className="q-title">{tr.q1}</h3>
              <div className="q-opts">
                {[
                  { val: 'methode',   icon: '🗺️', label: tr.q1o.methode },
                  { val: 'message',   icon: '💬', label: tr.q1o.message },
                  { val: 'temps',     icon: '⏱️', label: tr.q1o.temps },
                  { val: 'convert',   icon: '📉', label: tr.q1o.convert },
                ].map(o => (
                  <button key={o.val} className="q-opt" data-q="q1" data-val={o.val}>
                    <span className="q-opt-icon">{o.icon}</span>
                    {o.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Step 2 */}
            <div id="q-step-2" className="q-step">
              <p className="q-label">{tr.qLabel(2)}</p>
              <h3 className="q-title">{tr.q2}</h3>
              <div className="q-opts">
                {[
                  { val: 'leads',     icon: '🎯', label: tr.q2o.leads },
                  { val: 'autorite',  icon: '📣', label: tr.q2o.autorite },
                  { val: 'les-deux',  icon: '🚀', label: tr.q2o['les-deux'] },
                ].map(o => (
                  <button key={o.val} className="q-opt" data-q="q2" data-val={o.val}>
                    <span className="q-opt-icon">{o.icon}</span>
                    {o.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Step 3 */}
            <div id="q-step-3" className="q-step">
              <p className="q-label">{tr.qLabel(3)}</p>
              <h3 className="q-title">{tr.q3}</h3>
              <div className="q-opts">
                {[
                  { val: 'seul',       icon: '📚', label: tr.q3o.seul },
                  { val: 'accompagne', icon: '🤝', label: tr.q3o.accompagne },
                ].map(o => (
                  <button key={o.val} className="q-opt" data-q="q3" data-val={o.val}>
                    <span className="q-opt-icon">{o.icon}</span>
                    {o.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Wire generic CTA + PDF button */}
      <script dangerouslySetInnerHTML={{ __html: `
        document.addEventListener('DOMContentLoaded', function() {
          /* Generic CTA → open modal */
          var btn = document.getElementById('generic-cta-btn');
          if (btn) btn.addEventListener('click', function() {
            var opener = document.getElementById('sticky-bar-btn');
            if (opener) opener.click();
          });

          /* PDF button → print only already-unlocked content */
          var pdfBtn = document.getElementById('pdf-btn');
          if (pdfBtn) pdfBtn.addEventListener('click', function() {
            document.querySelectorAll('.crit-body').forEach(function(b) {
              b.style.maxHeight = 'none';
            });
            document.querySelectorAll('.qw-body').forEach(function(b) {
              b.style.maxHeight = 'none';
            });
            setTimeout(function() { window.print(); }, 150);
          });
        });
      ` }} />
    </>
  )
}
