'use client'

import { useState, useEffect, useRef } from 'react'

const WEBHOOK_URL = process.env.NEXT_PUBLIC_WEBHOOK_URL || ''


type Lang = 'fr' | 'en'

const CRITERES = [
  { label: { fr: 'Photo de profil', en: 'Profile photo' },          score: 12, max: 15, pct: 80,  color: '#5B8A6B', bg: '#EAF2EC', tc: '#4A7358', tag: { fr: 'Bon', en: 'Good' },                  icon: '📸' },
  { label: { fr: 'Bannière', en: 'Banner' },                        score: 6,  max: 15, pct: 40,  color: '#D9654A', bg: '#FBE9E1', tc: '#C4543B', tag: { fr: 'À retravailler', en: 'Needs work' }, icon: '🖼️' },
  { label: { fr: 'Titre du profil', en: 'Headline' },               score: 8,  max: 15, pct: 53,  color: '#E9B65C', bg: '#FBF1DC', tc: '#A9792A', tag: { fr: 'Moyen', en: 'Average' },             icon: '✏️' },
  { label: { fr: 'Section À propos', en: 'About section' },         score: 9,  max: 15, pct: 60,  color: '#E9B65C', bg: '#FBF1DC', tc: '#A9792A', tag: { fr: 'Moyen', en: 'Average' },             icon: '👤' },
  { label: { fr: 'Sélection de posts', en: 'Featured posts' },      score: 5,  max: 15, pct: 33,  color: '#D9654A', bg: '#FBE9E1', tc: '#C4543B', tag: { fr: 'À retravailler', en: 'Needs work' }, icon: '📌' },
  { label: { fr: 'Contenu publié', en: 'Published content' },       score: 5,  max: 10, pct: 50,  color: '#E9B65C', bg: '#FBF1DC', tc: '#A9792A', tag: { fr: 'Moyen', en: 'Average' },             icon: '📝' },
  { label: { fr: 'Expériences', en: 'Experience' },                 score: 3,  max: 5,  pct: 60,  color: '#E9B65C', bg: '#FBF1DC', tc: '#A9792A', tag: { fr: 'Moyen', en: 'Average' },             icon: '💼' },
  { label: { fr: 'Crédibilité', en: 'Credibility' },                score: 8,  max: 10, pct: 80,  color: '#5B8A6B', bg: '#EAF2EC', tc: '#4A7358', tag: { fr: 'Bon', en: 'Good' },                  icon: '⭐' },
]

const T = {
  fr: {
    errConsent: "Merci d'accepter de recevoir votre analyse par mail.",
    errLink: 'Merci de renseigner votre lien LinkedIn.',
    errEmail: 'Merci de renseigner votre adresse email.',
    errGeneric: 'Une erreur est survenue. Réessaie dans quelques secondes.',
    doneTitle: "C'est en route.",
    doneLine1: 'Votre rapport arrive à ',
    doneLine2: ' dans moins de 5 minutes.',
    doneSpam1: "Si vous ne le voyez pas dans votre boite principale, vérifiez l'onglet ",
    doneSpamPromo: 'Promotions',
    doneSpam2: ' ainsi que vos ',
    doneSpamSpam: 'spams',
    navCount: '+700 profils analysés',
    navCta: 'Analyser mon profil →',
    eyebrow: 'Audit LinkedIn gratuit',
    heroBefore: 'Démarquez-vous avec un profil LinkedIn à la hauteur de votre ',
    heroEm: 'expertise',
    heroAfter: '.',
    heroSub: 'Votre profil LinkedIn vous fait perdre des opportunités. Découvrez exactement ce qui bloque, en 5 minutes.',
    heroBullets: ['Votre score sur 100 avec le détail par critère', 'Les 3 points qui freinent le plus votre visibilité', 'Des recommandations concrètes reçues par email'],
    heroCta: 'Analyser mon profil gratuitement →',
    socialStrong: '+700 experts',
    socialRest: ' ont déjà leur score',
    mockRole: 'Consultante RH · Experte formation · Paris',
    mockAbout: 'À propos',
    mockExp: 'Expériences',
    mockResult: "Résultat de l'analyse",
    mockPriorities: '3 priorités identifiées',
    mockPrioList: ['Bannière', 'Titre du profil', 'Sélection de posts'],
    statsBefore: 'Votre profil LinkedIn est votre première ',
    statsEm: 'impression',
    statsAfter: ' en ligne.',
    statsSub: "Quand vous rencontrez quelqu'un, la première chose qu'il fait, c'est vous chercher sur Google. Votre profil LinkedIn arrive en premier résultat. Toujours.",
    stats: [
      { stat: '#1', title: 'Résultat Google', label: 'Avant chaque rendez-vous, chaque mise en relation, chaque opportunité : les gens cherchent votre nom. Votre profil LinkedIn arrive en premier résultat. Toujours.*', source: '* BrightEdge Research, 2024' },
      { stat: '+30%', title: 'De vues en plus', label: 'Un profil LinkedIn complet et optimisé génère 30 % de vues supplémentaires chaque semaine, sans rien changer à votre activité.*', source: '* LinkedIn Official Data, 2026' },
      { stat: '89%', title: 'Des décideurs y sont', label: 'Cadres, dirigeants, acheteurs, recruteurs, partenaires potentiels : 9 professionnels à responsabilités sur 10 sont actifs sur LinkedIn.*', source: '* LinkedIn, 2026' },
    ],
    audStat: '38M',
    audLabel: 'membres en France',
    audSub: '80 % de la population active',
    audIntro: 'Votre cible est là, quelle que soit votre activité :',
    audTags: ['Consultants', 'Coachs', 'Avocats', 'Dirigeants', 'Formateurs', 'Ingénieurs', 'RH & Recruteurs', 'Commerciaux', 'Experts-comptables', 'Médecins', 'Architectes', 'Thérapeutes', 'Freelances', 'Entrepreneurs'],
    reportEyebrow: 'Ce que vous allez recevoir',
    reportBefore: 'Un diagnostic sur chaque ',
    reportEm: 'pilier',
    reportAfter: ' de votre profil LinkedIn.',
    scoreGlobal: 'Score global',
    scoreBadge: 'Profil à fort potentiel · 3 axes prioritaires',
    criteriaTitle: 'Les 8 critères analysés',
    exTitle: 'Bannière',
    exTag: 'À retravailler · 7/20',
    exText: 'Votre bannière ne communique aucun message sur votre expertise. Un visiteur ne comprend pas en une seconde ce que vous faites.',
    exTip: 'Créez une bannière qui exprime votre positionnement en 3 secondes.',
    reportFooter: 'Recommandations concrètes pour chaque critère, reçues directement par email',
    formBadge: 'Gratuit · Résultat en 5 minutes',
    formBefore: 'Où en êtes-vous ',
    formEm: 'vraiment',
    formAfter: ' ?',
    formSub: 'Collez votre lien LinkedIn. Recevez votre score et vos 3 priorités par email, en moins de 5 minutes.',
    phLink: 'Collez votre lien LinkedIn ici',
    exLabel: 'Ex :',
    exUrl: 'https://linkedin.com/in/votre-profil',
    urlWarn: "⚠️ Copiez l'URL complète depuis votre navigateur (avec le https://)",
    phEmail: 'votre@email.com',
    consent: "J'accepte de recevoir mon analyse et des contenus sur la visibilité LinkedIn.",
    loading: 'Analyse en cours…',
    submit: 'Analyser mon profil LinkedIn →',
    reassure: 'Aucun accès à votre compte · Résultat en 5 min · 100% gratuit',
    createdBy: 'Créé par ',
    footerRole: 'Expert Branding B2B · +90 dirigeants',
  },
  en: {
    errConsent: 'Please agree to receive your analysis by email.',
    errLink: 'Please add your LinkedIn profile link.',
    errEmail: 'Please add your email address.',
    errGeneric: 'Something went wrong. Please try again in a few seconds.',
    doneTitle: "It's on its way.",
    doneLine1: 'Your report will land at ',
    doneLine2: ' in less than 5 minutes.',
    doneSpam1: "Can't see it in your main inbox? Check your ",
    doneSpamPromo: 'Promotions',
    doneSpam2: ' tab and your ',
    doneSpamSpam: 'spam folder',
    navCount: '700+ profiles analysed',
    navCta: 'Analyse my profile →',
    eyebrow: 'Free LinkedIn audit',
    heroBefore: 'Stand out with a LinkedIn profile that lives up to your ',
    heroEm: 'expertise',
    heroAfter: '.',
    heroSub: "Your LinkedIn profile is costing you opportunities. Find out exactly what's holding it back, in 5 minutes.",
    heroBullets: ['Your score out of 100, broken down criterion by criterion', 'The 3 things holding your visibility back the most', 'Concrete recommendations sent straight to your inbox'],
    heroCta: 'Analyse my profile for free →',
    socialStrong: '700+ experts',
    socialRest: ' already have their score',
    mockRole: 'HR Consultant · Learning & Development Expert · London',
    mockAbout: 'About',
    mockExp: 'Experience',
    mockResult: 'Analysis result',
    mockPriorities: '3 priorities identified',
    mockPrioList: ['Banner', 'Headline', 'Featured posts'],
    statsBefore: 'Your LinkedIn profile is your first ',
    statsEm: 'impression',
    statsAfter: ' online.',
    statsSub: 'When you meet someone, the first thing they do is Google you. Your LinkedIn profile comes up first. Every time.',
    stats: [
      { stat: '#1', title: 'Google result', label: 'Before every meeting, every introduction, every opportunity, people look up your name. Your LinkedIn profile comes up first. Every time.*', source: '* BrightEdge Research, 2024' },
      { stat: '+30%', title: 'More profile views', label: 'A complete, well-optimised LinkedIn profile gets 30% more views every week, without changing anything else about your work.*', source: '* LinkedIn Official Data, 2026' },
      { stat: '89%', title: 'Of decision-makers', label: 'Executives, business owners, buyers, recruiters, potential partners: 9 out of 10 senior professionals are active on LinkedIn.*', source: '* LinkedIn, 2026' },
    ],
    audStat: '1B+',
    audLabel: 'members worldwide',
    audSub: 'in more than 200 countries',
    audIntro: 'Your audience is there, whatever you do:',
    audTags: ['Consultants', 'Coaches', 'Lawyers', 'Executives', 'Trainers', 'Engineers', 'HR & Recruiters', 'Sales', 'Accountants', 'Doctors', 'Architects', 'Therapists', 'Freelancers', 'Entrepreneurs'],
    reportEyebrow: "What you'll receive",
    reportBefore: 'A diagnosis of every ',
    reportEm: 'pillar',
    reportAfter: ' of your LinkedIn profile.',
    scoreGlobal: 'Overall score',
    scoreBadge: 'High-potential profile · 3 priority areas',
    criteriaTitle: 'The 8 criteria we analyse',
    exTitle: 'Banner',
    exTag: 'Needs work · 7/20',
    exText: "Your banner says nothing about your expertise. A visitor can't tell at a glance what you do.",
    exTip: 'Create a banner that gets your positioning across in 3 seconds.',
    reportFooter: 'Concrete recommendations for every criterion, sent straight to your inbox',
    formBadge: 'Free · Results in 5 minutes',
    formBefore: 'Where do you ',
    formEm: 'really',
    formAfter: ' stand?',
    formSub: 'Paste your LinkedIn link. Get your score and your top 3 priorities by email in less than 5 minutes.',
    phLink: 'Paste your LinkedIn link here',
    exLabel: 'e.g.',
    exUrl: 'https://linkedin.com/in/your-profile',
    urlWarn: '⚠️ Copy the full URL from your browser (including https://)',
    phEmail: 'you@email.com',
    consent: 'I agree to receive my analysis and content about LinkedIn visibility.',
    loading: 'Analysing…',
    submit: 'Analyse my LinkedIn profile →',
    reassure: 'No access to your account · Results in 5 min · 100% free',
    createdBy: 'Created by ',
    footerRole: 'B2B Personal Branding Expert · 90+ business leaders coached',
  },
} as const

function UrlTypingAnimation({ full }: { full: string }) {
  const [displayed, setDisplayed] = useState('')
  const [phase, setPhase] = useState<'typing' | 'pause' | 'erasing'>('typing')

  useEffect(() => {
    let timeout: ReturnType<typeof setTimeout>
    if (phase === 'typing') {
      if (displayed.length < full.length) {
        timeout = setTimeout(() => setDisplayed(full.slice(0, displayed.length + 1)), 60)
      } else {
        timeout = setTimeout(() => setPhase('pause'), 1800)
      }
    } else if (phase === 'pause') {
      timeout = setTimeout(() => setPhase('erasing'), 400)
    } else {
      if (displayed.length > 0) {
        timeout = setTimeout(() => setDisplayed(full.slice(0, displayed.length - 1)), 30)
      } else {
        timeout = setTimeout(() => setPhase('typing'), 600)
      }
    }
    return () => clearTimeout(timeout)
  }, [displayed, phase, full])

  return (
    <span style={{ fontSize: '12px', color: '#71687A', fontFamily: 'monospace', flex: 1 }}>
      {displayed}<span style={{ opacity: phase === 'erasing' ? 0 : 1, animation: 'blink 1s infinite' }}>|</span>
    </span>
  )
}

export default function HomePage() {
  const [displayScore, setDisplayScore] = useState(0)
  const [barsVisible, setBarsVisible] = useState(false)
  const scoreRef = useRef<HTMLDivElement>(null)
  const [profileLink, setProfileLink] = useState('')
  const [email, setEmail] = useState('')
  const [consent, setConsent] = useState(false)
  const [loading, setLoading] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState('')
  const [scanPhase, setScanPhase] = useState(0)
  const [overlayScore, setOverlayScore] = useState(0)
  const scanTimers = useRef<ReturnType<typeof setTimeout>[]>([])
  const [lang, setLang] = useState<Lang>('fr')
  const t = T[lang]

  // Lien depuis le mail "avant notre rendez-vous" : l'email arrive déjà rempli (?email=…)
  useEffect(() => {
    try {
      const e = new URLSearchParams(window.location.search).get('email')
      if (e && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e)) setEmail(e.trim())
    } catch {}
  }, [])

  useEffect(() => {
    const param = new URLSearchParams(window.location.search).get('lang')
    let initial: Lang
    if (param === 'en' || param === 'fr') {
      initial = param
    } else {
      let stored: string | null = null
      try { stored = window.localStorage.getItem('optinia_lang') } catch {}
      if (stored === 'en' || stored === 'fr') initial = stored
      else initial = (navigator.language || 'fr').toLowerCase().startsWith('fr') ? 'fr' : 'en'
    }
    setLang(initial)
  }, [])

  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])

  const chooseLang = (l: Lang) => {
    setLang(l)
    setError('')
    try { window.localStorage.setItem('optinia_lang', l) } catch {}
  }

  // Count-up 0→67 when score reveal starts
  useEffect(() => {
    if (scanPhase < 6) { setOverlayScore(0); return }
    let frame = 0
    const target = 67
    const duration = 60
    const tick = () => {
      frame++
      const progress = Math.min(frame / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setOverlayScore(Math.round(eased * target))
      if (frame < duration) requestAnimationFrame(tick)
    }
    requestAnimationFrame(tick)
  }, [scanPhase])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!consent) { setError(t.errConsent); return }
    if (!profileLink) { setError(t.errLink); return }
    if (!email) { setError(t.errEmail); return }
    // Normalise le lien : ajoute https:// si absent
    let lien = profileLink.trim()
    if (!/^https?:\/\//i.test(lien)) lien = 'https://' + lien
    setError('')
    setLoading(true)
    try {
      if (!WEBHOOK_URL) throw new Error('missing webhook')
      const res = await fetch(WEBHOOK_URL, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email, lien, lang }) })
      if (!res.ok) throw new Error(`webhook ${res.status}`)
      setSubmitted(true)
    } catch {
      setError(t.errGeneric)
    } finally {
      setLoading(false)
    }
  }

  const total = CRITERES.reduce((a, c) => a + c.score, 0)
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let animId: number

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resize()
    window.addEventListener('resize', resize)

    const ORBS = [
      { color: [41,  121, 255], opacity: 0.55, r: 0.42, fx: 0.0055, fy: 0.0037, phase: 0.0  },
      { color: [99,  57,  229], opacity: 0.48, r: 0.38, fx: 0.0031, fy: 0.0063, phase: 1.3  },
      { color: [14,  165, 233], opacity: 0.38, r: 0.34, fx: 0.0071, fy: 0.0048, phase: 2.7  },
      { color: [168, 85,  247], opacity: 0.32, r: 0.30, fx: 0.0042, fy: 0.0029, phase: 4.1  },
      { color: [41,  121, 255], opacity: 0.40, r: 0.36, fx: 0.0058, fy: 0.0082, phase: 5.5  },
    ]

    let t = 0
    function draw() {
      const W = canvas.width
      const H = canvas.height
      ctx.clearRect(0, 0, W, H)

      ORBS.forEach(o => {
        const x = W * (0.5 + 0.42 * Math.sin(t * o.fx + o.phase))
        const y = H * (0.5 + 0.42 * Math.cos(t * o.fy + o.phase * 0.7))
        const r = o.r * Math.max(W, H)

        const g = ctx.createRadialGradient(x, y, 0, x, y, r)
        g.addColorStop(0,   `rgba(${o.color},${o.opacity})`)
        g.addColorStop(0.45,`rgba(${o.color},${+(o.opacity * 0.25).toFixed(2)})`)
        g.addColorStop(1,   `rgba(${o.color},0)`)

        ctx.fillStyle = g
        ctx.beginPath()
        ctx.arc(x, y, r, 0, Math.PI * 2)
        ctx.fill()
      })

      t++
      animId = requestAnimationFrame(draw)
    }
    draw()

    return () => { cancelAnimationFrame(animId); window.removeEventListener('resize', resize) }
  }, [])

  useEffect(() => {
    const els = document.querySelectorAll('.reveal')
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); obs.unobserve(e.target) } })
    }, { threshold: 0.1 })
    els.forEach(el => obs.observe(el))
    return () => obs.disconnect()
  }, [])

  useEffect(() => {
    const el = scoreRef.current
    if (!el) return
    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setBarsVisible(true); obs.disconnect() }
    }, { threshold: 0.3 })
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  useEffect(() => {
    // Full-screen hero: slower scan to cross full viewport height
    const timings = [0, 1600, 2400, 3100, 3700, 4300, 5200, 8500]
    const runLoop = () => {
      scanTimers.current.forEach(clearTimeout)
      scanTimers.current = []
      timings.forEach((ms, i) => {
        scanTimers.current.push(setTimeout(() => setScanPhase(i === 7 ? 0 : i), ms))
      })
      scanTimers.current.push(setTimeout(runLoop, 9200))
    }
    runLoop()
    return () => scanTimers.current.forEach(clearTimeout)
  }, [])

  useEffect(() => {
    if (!barsVisible) return
    let frame = 0
    const target = total
    const duration = 90
    const tick = () => {
      frame++
      const progress = Math.min(frame / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setDisplayScore(Math.round(eased * target))
      if (frame < duration) requestAnimationFrame(tick)
    }
    requestAnimationFrame(tick)
  }, [barsVisible, total])

  if (submitted) {
    return (
      <div style={{ minHeight: '100vh', background: '#FFFBF6', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '24px', fontFamily: 'DM Sans, sans-serif' }}>
        <div style={{ textAlign: 'center', maxWidth: '380px' }}>
          <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: '#FBE9E1', border: '1px solid #F2B9A4', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 24px', color: '#D9654A', fontWeight: 700, fontSize: '18px' }}>✓</div>
          <h2 style={{ color: '#2B2335', fontSize: '22px', fontWeight: 800, marginBottom: '12px', letterSpacing: '-0.5px' }}>{t.doneTitle}</h2>
          <p style={{ color: '#71687A', fontSize: '15px', lineHeight: 1.7 }}>{t.doneLine1}<span style={{ color: '#2B2335', fontWeight: 600 }}>{email}</span>{t.doneLine2}</p>
          <p style={{ color: '#9A91A3', fontSize: '13px', lineHeight: 1.7, marginTop: '16px', padding: '14px 16px', background: '#FBF4EC', borderRadius: '10px', textAlign: 'left' }}>
            {t.doneSpam1}<strong style={{ color: '#71687A' }}>{t.doneSpamPromo}</strong>{t.doneSpam2}<strong style={{ color: '#71687A' }}>{t.doneSpamSpam}</strong>.
          </p>
        </div>
      </div>
    )
  }

  return (
    <>
      {/* ── Nav bar ── */}
      <nav className="nav-bar">
        <a href="/" className="nav-logo">
          <div className="nav-logo-mark">O</div>
          <span className="nav-logo-text">optin<span>.ia</span></span>
        </a>
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
          <div className="nav-badge-nav" style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <span style={{ width: '5px', height: '5px', borderRadius: '50%', background: '#5B8A6B', display: 'inline-block', animation: 'blink 2.5s infinite' }} />
              <span style={{ color: '#9A91A3', fontSize: '11px', fontWeight: 500 }}>{t.navCount}</span>
            </div>
            <a href="#formulaire" className="nav-cta-small">{t.navCta}</a>
          </div>
          <div className="lang-toggle" role="group" aria-label="Language">
            {(['fr', 'en'] as const).map(l => (
              <button key={l} type="button" onClick={() => chooseLang(l)} aria-pressed={lang === l} className={lang === l ? 'on' : ''}>{l.toUpperCase()}</button>
            ))}
          </div>
        </div>
      </nav>

      {/* Canvas animé global — couvre toute la page en fixed */}
      <canvas ref={canvasRef} aria-hidden style={{ display: 'none' }} />

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:ital,wght@0,400;0,500;0,600;0,700;1,400&family=Newsreader:ital,opsz,wght@0,6..72,300;0,6..72,400;0,6..72,500;1,6..72,300;1,6..72,400&display=swap');
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        body { font-family: 'DM Sans', sans-serif; -webkit-font-smoothing: antialiased; background: #FFFBF6; color: #2B2335; }

        .nav-bar {
          position: fixed; top: 0; left: 0; right: 0; z-index: 100;
          display: flex; align-items: center; justify-content: space-between;
          padding: 0 40px; height: 60px;
          background: rgba(249,248,246,0.88);
          backdrop-filter: blur(20px) saturate(180%);
          -webkit-backdrop-filter: blur(20px) saturate(180%);
          border-bottom: 1px solid rgba(43,35,53,0.08);
        }
        .nav-logo {
          display: flex; align-items: center; gap: 10px; text-decoration: none;
        }
        .nav-logo-mark {
          width: 30px; height: 30px; border-radius: 8px;
          background: linear-gradient(135deg, #C4543B 0%, #D9654A 60%, #F2B9A4 100%);
          display: flex; align-items: center; justify-content: center;
          font-size: 14px; font-weight: 900; color: #fff; letter-spacing: -0.5px;
          font-family: 'DM Sans', sans-serif;
        }
        .nav-logo-text {
          font-size: 16px; font-weight: 800; letter-spacing: -0.5px; color: #2B2335;
        }
        .nav-logo-text span { color: #D9654A; }
        .nav-cta-small {
          display: inline-flex; align-items: center; gap: 6px;
          background: #2B2335; border: none;
          color: #fff; font-weight: 700; font-size: 13px;
          padding: 8px 18px; border-radius: 8px; text-decoration: none;
          font-family: 'DM Sans', sans-serif;
          transition: background 0.15s, opacity 0.15s;
        }
        .nav-cta-small:hover { background: #D9654A; }
        .lang-toggle { display: inline-flex; align-items: center; padding: 3px; border: 1px solid #EEE4D8; border-radius: 999px; background: #fff; }
        .lang-toggle button { border: none; background: transparent; color: #9A91A3; font-size: 11px; font-weight: 700; letter-spacing: 0.06em; padding: 4px 10px; border-radius: 999px; cursor: pointer; font-family: 'DM Sans', sans-serif; transition: background 0.15s, color 0.15s; }
        .lang-toggle button.on { background: #2B2335; color: #fff; }
        .lang-toggle button:not(.on):hover { color: #2B2335; }
        @media (max-width: 640px) { .nav-bar { padding: 0 20px; } .nav-badge-nav { display: none !important; } }
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(40px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50%       { transform: translateY(-8px); }
        }
        @keyframes pulse-glow {
          0%, 100% { box-shadow: 0 0 0 0 rgba(217,101,74,0); }
          50%       { box-shadow: 0 0 32px 8px rgba(217,101,74,0.15); }
        }
        .reveal { opacity: 0; }
        .reveal.in { animation: fadeUp 0.9s cubic-bezier(0.16,1,0.3,1) forwards; }
        .reveal.in.d1 { animation-delay: 0.12s; }
        .reveal.in.d2 { animation-delay: 0.24s; }
        .reveal.in.d3 { animation-delay: 0.36s; }
        .float { animation: float 6s ease-in-out infinite; }
        .float-slow { animation: float 9s ease-in-out infinite; }
        .pulse { animation: pulse-glow 4s ease-in-out infinite; }

        @keyframes blink  { 0%,100%{opacity:1} 50%{opacity:0.2} }
        @keyframes bar-in { from{width:0} }
        @keyframes grain  { 0%,100%{transform:translate(0,0)} 10%{transform:translate(-2%,-3%)} 30%{transform:translate(3%,2%)} 50%{transform:translate(-1%,4%)} 70%{transform:translate(2%,-2%)} 90%{transform:translate(-3%,1%)} }
        @keyframes spin   { from{transform:rotate(0deg)} to{transform:rotate(360deg)} }
        @keyframes badge-pop {
          0%   { transform: scale(0.6) translateY(8px); opacity: 0; }
          65%  { transform: scale(1.06) translateY(-1px); opacity: 1; }
          100% { transform: scale(1)   translateY(0);    opacity: 1; }
        }
        @keyframes scan-descend {
          0%   { top: 0%;   opacity: 1; }
          95%  { top: 100%; opacity: 1; }
          100% { top: 100%; opacity: 0; }
        }
        @keyframes score-in {
          0%   { opacity: 0; transform: scale(0.7); }
          65%  { opacity: 1; transform: scale(1.05); }
          100% { opacity: 1; transform: scale(1); }
        }
        @keyframes overlay-in {
          from { opacity: 0; }
          to   { opacity: 1; }
        }
        /* Bande scan IA — large, lumineuse */
        .li-scan-band {
          position: absolute; left: 0; right: 0; height: 90px;
          z-index: 20; pointer-events: none;
          background: linear-gradient(180deg,
            transparent 0%,
            rgba(217,101,74,0.04) 15%,
            rgba(217,101,74,0.13) 40%,
            rgba(217,101,74,0.20) 50%,
            rgba(217,101,74,0.13) 60%,
            rgba(217,101,74,0.04) 85%,
            transparent 100%
          );
          border-top: 2px solid rgba(217,101,74,0.75);
          box-shadow:
            0 0 0 1px rgba(255,255,255,0.08) inset,
            0 -2px 0 rgba(217,101,74,0.3),
            0 0 60px rgba(217,101,74,0.5),
            0 0 160px rgba(217,101,74,0.18);
          animation: scan-descend 3.3s cubic-bezier(0.4,0,0.55,1) forwards;
        }
        /* Ligne fine au bord avant de la bande */
        .li-scan-band::before {
          content: '';
          position: absolute; top: -1px; left: 0; right: 0; height: 2px;
          background: linear-gradient(90deg,
            transparent 0%, rgba(255,255,255,0.4) 8%,
            #F2B9A4 25%, #fff 50%, #F2B9A4 75%,
            rgba(255,255,255,0.4) 92%, transparent 100%
          );
          filter: blur(0.5px);
        }
        @keyframes stagger-in {
          from { opacity: 0; transform: translateY(16px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .s0 { animation: stagger-in 0.5s cubic-bezier(0.16,1,0.3,1) both; animation-delay: 0.05s; }
        .s1 { animation: stagger-in 0.5s cubic-bezier(0.16,1,0.3,1) both; animation-delay: 0.2s; }
        .s2 { animation: stagger-in 0.5s cubic-bezier(0.16,1,0.3,1) both; animation-delay: 0.38s; }
        .s3 { animation: stagger-in 0.5s cubic-bezier(0.16,1,0.3,1) both; animation-delay: 0.52s; }
        .s4 { animation: stagger-in 0.6s cubic-bezier(0.16,1,0.3,1) both; animation-delay: 0.68s; }
        .s5 { animation: stagger-in 0.6s cubic-bezier(0.16,1,0.3,1) both; animation-delay: 0.85s; }
        .li-badge-enter { animation: badge-pop 0.45s cubic-bezier(0.16,1,0.3,1) forwards; }
        .li-score-enter { animation: score-in 0.7s cubic-bezier(0.16,1,0.3,1) forwards; }
        .li-overlay-enter { animation: overlay-in 0.6s ease forwards; }

        @keyframes m1 {
          0%   { transform: translate(0%,   0%)   scale(1);   }
          20%  { transform: translate(8%,  -12%)  scale(1.08); }
          45%  { transform: translate(-6%,  8%)   scale(0.95); }
          70%  { transform: translate(10%, -5%)   scale(1.05); }
          100% { transform: translate(0%,   0%)   scale(1);   }
        }
        @keyframes m2 {
          0%   { transform: translate(0%,  0%)   scale(1);   }
          25%  { transform: translate(-9%, 10%)  scale(1.06); }
          55%  { transform: translate(7%,  -8%)  scale(0.92); }
          80%  { transform: translate(-4%, 6%)   scale(1.03); }
          100% { transform: translate(0%,  0%)   scale(1);   }
        }
        @keyframes m3 {
          0%   { transform: translate(0%,   0%)  scale(1);   }
          30%  { transform: translate(12%, -6%)  scale(0.9);  }
          60%  { transform: translate(-8%, 12%)  scale(1.1);  }
          85%  { transform: translate(5%,  -3%)  scale(0.97); }
          100% { transform: translate(0%,   0%)  scale(1);   }
        }
        @keyframes m4 {
          0%   { transform: translate(0%,  0%)   scale(1);   }
          35%  { transform: translate(-6%,-10%)  scale(1.07); }
          65%  { transform: translate(9%,  7%)   scale(0.93); }
          100% { transform: translate(0%,  0%)   scale(1);   }
        }
        @keyframes m5 {
          0%   { transform: translate(0%,  0%)   scale(1);   }
          40%  { transform: translate(5%,  9%)   scale(1.05); }
          75%  { transform: translate(-7%, -4%)  scale(0.96); }
          100% { transform: translate(0%,  0%)   scale(1);   }
        }

        .score-bar { animation: bar-in 1.4s cubic-bezier(0.16,1,0.3,1) forwards; }

        .field {
          width: 100%; background: #fff; border: 1px solid #EEE4D8; border-radius: 10px;
          padding: 12px 15px; font-size: 14px; font-family: 'DM Sans', sans-serif;
          color: #2B2335; outline: none; transition: border-color 0.15s, box-shadow 0.15s;
        }
        .field::placeholder { color: #9A91A3; }
        .field:focus { border-color: #D9654A; box-shadow: 0 0 0 3px rgba(217,101,74,0.1); }

        .submit {
          width: 100%; background: #D9654A; color: #fff; font-weight: 700; font-size: 15px;
          font-family: 'DM Sans', sans-serif; padding: 14px; border-radius: 10px; border: none;
          cursor: pointer; transition: background 0.15s, box-shadow 0.15s, transform 0.1s;
          box-shadow: 0 4px 18px rgba(217,101,74,0.35);
        }
        .submit:hover:not(:disabled) { background: #D9654A; transform: translateY(-1px); box-shadow: 0 8px 28px rgba(217,101,74,0.48); }
        .submit:disabled { opacity: 0.5; cursor: not-allowed; }

        .hero-cta {
          display: inline-flex; align-items: center; gap: 8px;
          background: #D9654A; color: #fff; font-weight: 700; font-size: 15px;
          font-family: 'DM Sans', sans-serif; padding: 14px 28px; border-radius: 10px; border: none;
          cursor: pointer; text-decoration: none;
          transition: background 0.15s, box-shadow 0.15s, transform 0.1s;
          box-shadow: 0 4px 20px rgba(217,101,74,0.4);
        }
        .hero-cta:hover { background: #D9654A; transform: translateY(-1px); box-shadow: 0 8px 32px rgba(217,101,74,0.5); }

        .tog { padding: 7px 15px; border-radius: 7px; font-size: 13px; font-weight: 600; font-family: 'DM Sans', sans-serif; cursor: pointer; border: none; transition: all 0.15s; }

        @media (max-width: 960px) {
          .hero-inner  { flex-direction: column !important; }
          .hero-right  { display: none !important; }
          .hero-title  { font-size: 42px !important; letter-spacing: -1.5px !important; }
          .carousel-track::-webkit-scrollbar { display: none; }
          .form-inner  { flex-direction: column !important; }
          .form-box    { width: 100% !important; }
          .mock-layout { flex-direction: column !important; }
          .mock-right  { display: none !important; }
          .grid-temoignages { grid-template-columns: 1fr !important; }
          .grid-score       { grid-template-columns: 1fr !important; }
          .grid-dashboard   { grid-template-columns: repeat(2, 1fr) !important; }
          .hero-stats       { display: none !important; }
          .hero-dashboard   { display: none !important; }
          .section-padding  { padding: 64px 24px !important; }
          .hero-cta-row     { flex-direction: column !important; align-items: flex-start !important; }
          .hero-grid { grid-template-columns: 1fr !important; }
          .hero-mockup-col { display: none !important; }
          .hero-section { padding: 48px 24px 56px !important; }
          .stats-section { padding: 48px 24px !important; }
          .grid-3-stats { grid-template-columns: 1fr !important; }
        }
        @media (max-width: 640px) {
          .hero-grid { grid-template-columns: 1fr !important; gap: 32px !important; }
          .hero-mockup-col { display: none !important; }
          .hero-section { padding: 92px 20px 48px !important; min-height: auto !important; }
          .stats-section { padding: 40px 20px !important; }
          .grid-3-stats { grid-template-columns: 1fr !important; }
          .hero-cta { white-space: nowrap !important; width: 100% !important; justify-content: center !important; box-sizing: border-box !important; }
          .score-grid { grid-template-columns: 1fr !important; }
          .score-grid > div:first-child { border-right: none !important; border-bottom: 1px solid #FBF4EC; }
          .section-padding { padding: 48px 20px !important; }
        }
      
        /* ── Charte Romain Bour : chaleureuse, fine, humaine ── */
        body { background: #FFFBF6 !important; color: #2B2335; }
        * { font-family: 'DM Sans', system-ui, sans-serif; }
        h1, h2, h3 { font-family: 'Newsreader', Georgia, serif !important; font-weight: 400 !important; letter-spacing: -0.015em !important; }
        h1 em, h2 em, h3 em { font-style: italic; color: #D9654A; text-decoration: underline; text-decoration-thickness: 1px; text-underline-offset: 0.18em; }
        .hero-cta, .nav-cta-small, button[type="submit"] { border-radius: 999px !important; box-shadow: none !important; }
        .hero-cta:hover, button[type="submit"]:hover { background: #C4543B !important; }
      `}</style>


      {/* ═══════════════════════════════════════
          HERO — 2 colonnes épuré
      ═══════════════════════════════════════ */}
      <section className="hero-section" style={{
        minHeight: 'calc(100vh - 60px)',
        position: 'relative',
        display: 'flex', alignItems: 'center',
        padding: '80px 40px',
        zIndex: 1,
        fontFamily: 'DM Sans, sans-serif',
      }}>

        {/* ── LAYOUT 2 COLONNES ── */}
        <div className="hero-grid" style={{ maxWidth: '1200px', margin: '0 auto', width: '100%', display: 'grid', gridTemplateColumns: '1fr 1.15fr', gap: '64px', alignItems: 'center' }}>

          {/* ─── Colonne gauche : copywriting ─── */}
          <div>
            <p style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', color: '#D9654A', marginBottom: '20px' }}>{t.eyebrow}</p>
            <h1 style={{ fontSize: 'clamp(32px, 3.5vw, 52px)', fontWeight: 900, lineHeight: 1.08, letterSpacing: '-1.5px', color: '#2B2335', marginBottom: '20px' }}>
              {t.heroBefore}<em>{t.heroEm}</em>{t.heroAfter}
            </h1>
            <p style={{ fontSize: '17px', color: '#2B2335', lineHeight: 1.7, marginBottom: '32px', maxWidth: '440px' }}>
              {t.heroSub}
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '36px' }}>
              {t.heroBullets.map((item, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <div style={{ width: '18px', height: '18px', borderRadius: '50%', background: 'rgba(217,101,74,0.1)', border: '1px solid rgba(217,101,74,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <svg width="9" height="9" viewBox="0 0 12 12" fill="none"><polyline points="2,6 5,9 10,3" stroke="#D9654A" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  </div>
                  <span style={{ fontSize: '14px', color: '#2B2335', fontWeight: 500 }}>{item}</span>
                </div>
              ))}
            </div>
            <a href="#formulaire" className="hero-cta" style={{ fontSize: '16px', padding: '15px 32px', marginBottom: '24px', display: 'inline-flex' }}>
              {t.heroCta}
            </a>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginTop: '20px' }}>
              {/* Avatar group */}
              <div style={{ display: 'flex', alignItems: 'center' }}>
                {[
                  { initials: 'ML', bg: '#C4543B' },
                  { initials: 'SR', bg: '#D9654A' },
                  { initials: 'AT', bg: '#A9C6E3' },
                  { initials: 'PD', bg: '#4A7358' },
                  { initials: 'CB', bg: '#C4543B' },
                ].map((a, i) => (
                  <div key={i} style={{
                    width: '28px', height: '28px', borderRadius: '50%',
                    background: a.bg,
                    border: '2px solid #FFFBF6',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: '9px', fontWeight: 800, color: '#fff', letterSpacing: '0.02em',
                    marginLeft: i === 0 ? 0 : '-8px',
                    position: 'relative', zIndex: 5 - i,
                    flexShrink: 0,
                  }}>{a.initials}</div>
                ))}
              </div>
              <span style={{ fontSize: '13px', color: '#2B2335', fontWeight: 500 }}>
                <span style={{ fontWeight: 700 }}>{t.socialStrong}</span>{t.socialRest}
              </span>
            </div>
          </div>

          {/* ─── Colonne droite : profil LinkedIn mockup + overlay résultat ─── */}
          <div className="hero-mockup-col" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', paddingRight: '20px', paddingBottom: '20px' }}>
            <div style={{ width: '100%', maxWidth: '480px', position: 'relative', animation: 'float 7s ease-in-out infinite' }}>

              {/* Conteneur fond neutre */}
              <div style={{ background: 'linear-gradient(140deg, #FBF4EC 0%, #EEE4D8 100%)', borderRadius: '20px', padding: '20px', boxShadow: '0 24px 60px rgba(43,35,53,0.10)' }}>

                {/* Mockup profil professionnel — style original, pas LinkedIn */}
                <div style={{ background: '#fff', borderRadius: '10px', overflow: 'hidden', boxShadow: '0 2px 12px rgba(43,35,53,0.10)', fontFamily: 'DM Sans, sans-serif' }}>

                  {/* Bannière abstraite — palette originale */}
                  <div style={{ height: '88px', background: 'linear-gradient(135deg, #2B2335 0%, #3A2F47 50%, #4A3A55 100%)', position: 'relative' }}>
                    {/* Formes géométriques abstraites */}
                    <div style={{ position: 'absolute', top: '12px', right: '20px', width: '40px', height: '40px', borderRadius: '50%', background: 'rgba(255,255,255,0.06)' }} />
                    <div style={{ position: 'absolute', bottom: '8px', right: '60px', width: '24px', height: '24px', borderRadius: '50%', background: 'rgba(255,255,255,0.04)' }} />
                  </div>

                  {/* Zone profil */}
                  <div style={{ padding: '0 20px 16px', position: 'relative' }}>
                    <div style={{ marginTop: '-32px', marginBottom: '8px' }}>
                      <div style={{ width: '68px', height: '68px', borderRadius: '50%', background: 'linear-gradient(145deg, #2B2335, #2B2335)', border: '3px solid #fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '24px', fontWeight: 800, color: '#fff' }}>S</div>
                    </div>
                    <p style={{ fontWeight: 700, fontSize: '16px', color: '#2B2335', marginBottom: '3px' }}>Sophie Martin</p>
                    <p style={{ fontSize: '12px', color: '#71687A', marginBottom: '12px', lineHeight: 1.4 }}>{t.mockRole}</p>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                      <div style={{ height: '7px', background: '#FBF4EC', borderRadius: '3px', width: '88%' }} />
                      <div style={{ height: '7px', background: '#FBF4EC', borderRadius: '3px', width: '72%' }} />
                    </div>
                  </div>

                  {/* Section À propos simulée */}
                  <div style={{ borderTop: '6px solid #FBF4EC', padding: '14px 20px' }}>
                    <p style={{ fontSize: '13px', fontWeight: 700, color: '#2B2335', marginBottom: '10px' }}>{t.mockAbout}</p>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                      <div style={{ height: '6px', background: '#FBF4EC', borderRadius: '3px', width: '96%' }} />
                      <div style={{ height: '6px', background: '#FBF4EC', borderRadius: '3px', width: '82%' }} />
                      <div style={{ height: '6px', background: '#FBF4EC', borderRadius: '3px', width: '90%' }} />
                    </div>
                  </div>

                  {/* Section Expériences simulée */}
                  <div style={{ borderTop: '6px solid #FBF4EC', padding: '14px 20px 16px' }}>
                    <p style={{ fontSize: '13px', fontWeight: 700, color: '#2B2335', marginBottom: '10px' }}>{t.mockExp}</p>
                    <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                      <div style={{ width: '36px', height: '36px', background: '#EEE4D8', borderRadius: '6px', flexShrink: 0 }} />
                      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '6px', paddingTop: '4px' }}>
                        <div style={{ height: '7px', background: '#FBF4EC', borderRadius: '3px', width: '70%' }} />
                        <div style={{ height: '6px', background: '#FBF4EC', borderRadius: '3px', width: '55%' }} />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Overlay résultat audit — flotte en bas à droite */}
              <div style={{
                position: 'absolute', bottom: '-14px', right: '-14px',
                background: '#fff', border: '1px solid #EEE4D8',
                borderRadius: '16px', padding: '16px 18px',
                boxShadow: '0 12px 40px rgba(43,35,53,0.14)',
                width: '200px',
                fontFamily: 'DM Sans, sans-serif',
              }}>
                <p style={{ fontSize: '9px', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#9A91A3', marginBottom: '8px' }}>{t.mockResult}</p>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: '3px', marginBottom: '6px' }}>
                  <span style={{ fontFamily: "'Newsreader', Georgia, serif", fontSize: '42px', fontWeight: 400, color: '#D9654A', letterSpacing: '-1px', lineHeight: 1 }}>67</span>
                  <span style={{ fontSize: '15px', fontWeight: 600, color: '#E2D4C3' }}>/100</span>
                </div>
                <div style={{ height: '4px', background: '#FBF4EC', borderRadius: '100px', overflow: 'hidden', marginBottom: '12px' }}>
                  <div style={{ height: '100%', width: '67%', background: 'linear-gradient(90deg, #D9654A, #D9654A)', borderRadius: '100px' }} />
                </div>
                <p style={{ fontSize: '10px', fontWeight: 600, color: '#2B2335', marginBottom: '6px' }}>{t.mockPriorities}</p>
                {['#D9654A', '#E9B65C', '#D9654A'].map((color, i) => ({ label: t.mockPrioList[i], color })).map((p, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: i < 2 ? '5px' : 0 }}>
                    <div style={{ width: '5px', height: '5px', borderRadius: '50%', background: p.color, flexShrink: 0 }} />
                    <span style={{ fontSize: '11px', color: '#2B2335' }}>{p.label}</span>
                  </div>
                ))}
              </div>

            </div>
          </div>

        </div>
      </section>


      {/* ═══════════════════════════════
          POURQUOI C'EST IMPORTANT
      ═══════════════════════════════ */}
      <section className="stats-section" style={{ background: '#2B2335', padding: '72px 56px', position: 'relative', zIndex: 1 }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>

          <div className="reveal" style={{ textAlign: 'center', marginBottom: '56px' }}>
            <h2 style={{ fontSize: '32px', fontWeight: 900, letterSpacing: '-1px', lineHeight: 1.15, color: '#fff', maxWidth: '640px', margin: '0 auto' }}>
              {t.statsBefore}<em>{t.statsEm}</em>{t.statsAfter}
            </h2>
            <p style={{ fontSize: '16px', color: 'rgba(255,255,255,0.45)', marginTop: '16px', maxWidth: '520px', margin: '16px auto 0', lineHeight: 1.7 }}>
              {t.statsSub}
            </p>
          </div>

          {/* 3 stat cards */}
          <div className="reveal d1 grid-3-stats" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1px', background: 'rgba(255,255,255,0.08)', borderRadius: '16px', overflow: 'hidden', marginBottom: '1px' }}>
            {t.stats.map((item, i) => (
              <div key={i} style={{ background: '#2B2335', padding: '32px 28px' }}>
                <p style={{ fontFamily: "'Newsreader', Georgia, serif", fontSize: '48px', fontWeight: 300, color: '#fff', letterSpacing: '-1px', lineHeight: 1, marginBottom: '6px' }}>{item.stat}</p>
                <p style={{ fontSize: '11px', fontWeight: 700, color: '#D9654A', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '12px' }}>{item.title}</p>
                <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.50)', lineHeight: 1.7, marginBottom: '12px' }}>{item.label}</p>
                <p style={{ fontSize: '10px', color: 'rgba(255,255,255,0.18)', fontWeight: 600, letterSpacing: '0.06em', textTransform: 'uppercase' }}>{item.source}</p>
              </div>
            ))}
          </div>

          {/* Audience card — who's on LinkedIn */}
          <div className="reveal d2" style={{ background: '#2B2335', borderRadius: '16px', padding: '32px 36px', marginTop: '1px' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '40px', flexWrap: 'wrap' }}>
              <div style={{ flexShrink: 0 }}>
                <p style={{ fontFamily: "'Newsreader', Georgia, serif", fontSize: '48px', fontWeight: 300, color: '#fff', letterSpacing: '-1px', lineHeight: 1, marginBottom: '4px' }}>{t.audStat}</p>
                <p style={{ fontSize: '11px', color: 'rgba(255,255,255,0.25)', fontWeight: 600, letterSpacing: '0.06em', textTransform: 'uppercase' }}>{t.audLabel}</p>
                <p style={{ fontSize: '12px', color: 'rgba(255,255,255,0.35)', marginTop: '6px' }}>{t.audSub}</p>
              </div>
              <div style={{ flex: 1 }}>
                <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.4)', marginBottom: '14px', fontWeight: 500 }}>{t.audIntro}</p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                  {t.audTags.map((tag) => (
                    <span key={tag} style={{ display: 'inline-block', padding: '5px 12px', borderRadius: '100px', background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.1)', fontSize: '12px', color: 'rgba(255,255,255,0.6)', fontWeight: 500 }}>{tag}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* ═══════════════════════════════
          APERÇU DU RAPPORT
      ═══════════════════════════════ */}
      <section className="section-padding" style={{ background: '#fff', padding: '96px 56px', position: 'relative', zIndex: 1 }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>

          <div className="reveal" style={{ marginBottom: '64px', textAlign: 'center' }}>
            <p style={{ color: '#D9654A', fontSize: '11px', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: '14px' }}>{t.reportEyebrow}</p>
            <h2 style={{ fontSize: '38px', fontWeight: 900, letterSpacing: '-1.2px', lineHeight: 1.1, color: '#2B2335', maxWidth: '560px', margin: '0 auto' }}>
              {t.reportBefore}<em>{t.reportEm}</em>{t.reportAfter}
            </h2>
          </div>

          {/* Grand card unifié */}
          <div ref={scoreRef} className="reveal" style={{ background: '#fff', border: '1px solid #EEE4D8', borderRadius: '24px', overflow: 'hidden', boxShadow: '0 4px 32px rgba(43,35,53,0.06)' }}>

            {/* Section principale : score + critères */}
            <div className="score-grid" style={{ display: 'grid', gridTemplateColumns: '220px 1fr' }}>

              {/* Gauche : score */}
              <div style={{ padding: '28px 24px', borderRight: '1px solid #FBF4EC', background: '#FFFBF6', display: 'flex', flexDirection: 'column', gap: '20px' }}>
                <p style={{ fontSize: '10px', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#9A91A3' }}>{t.scoreGlobal}</p>
                <div>
                  <div style={{ display: 'flex', alignItems: 'baseline', gap: '3px', marginBottom: '10px' }}>
                    <span style={{ fontFamily: "'Newsreader', Georgia, serif", fontSize: '68px', fontWeight: 300, color: '#2B2335', lineHeight: 1, letterSpacing: '-1.5px', fontVariantNumeric: 'tabular-nums' }}>{displayScore}</span>
                    <span style={{ fontSize: '20px', fontWeight: 700, color: '#E2D4C3' }}>/100</span>
                  </div>
                  <div style={{ height: '5px', background: '#EEE4D8', borderRadius: '100px', overflow: 'hidden' }}>
                    <div style={{ height: '100%', width: barsVisible ? `${total}%` : '0%', background: 'linear-gradient(90deg, #D9654A, #D9654A)', borderRadius: '100px', transition: 'width 1.6s cubic-bezier(0.16,1,0.3,1)' }} />
                  </div>
                </div>
                <div style={{ padding: '10px 12px', background: '#FBF1DC', border: '1px solid #E9B65C', borderRadius: '8px' }}>
                  <p style={{ fontSize: '11px', color: '#6E4F1C', fontWeight: 600, lineHeight: 1.4 }}>{t.scoreBadge}</p>
                </div>
              </div>

              {/* Droite : 8 critères */}
              <div>
                <div style={{ padding: '16px 24px', borderBottom: '1px solid #FBF4EC' }}>
                  <p style={{ fontSize: '10px', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#9A91A3' }}>{t.criteriaTitle}</p>
                </div>
                {CRITERES.map((c, i) => (
                  <div key={i} style={{ padding: '11px 24px', borderBottom: i < CRITERES.length - 1 ? '1px solid #FBF4EC' : 'none', display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <span style={{ fontSize: '12px', color: '#2B2335', fontWeight: 500, width: '130px', flexShrink: 0 }}>{c.label[lang]}</span>
                    <div style={{ flex: 1, height: '4px', background: '#FBF4EC', borderRadius: '2px', overflow: 'hidden' }}>
                      <div style={{ height: '100%', width: barsVisible ? `${c.pct}%` : '0%', background: c.color, borderRadius: '2px', transition: `width 1.2s cubic-bezier(0.16,1,0.3,1) ${i * 0.07}s` }} />
                    </div>
                    <span style={{ fontSize: '9px', fontWeight: 700, color: c.tc, background: c.bg, padding: '2px 7px', borderRadius: '4px', flexShrink: 0 }}>{c.tag[lang]}</span>
                    <span style={{ fontSize: '11px', fontWeight: 700, color: c.color, width: '32px', textAlign: 'right', flexShrink: 0 }}>{c.score}/{c.max}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Bas : exemple d'analyse */}
            <div style={{ padding: '20px 28px', background: '#FBE9E1', borderTop: '1px solid #F2B9A4', display: 'flex', alignItems: 'flex-start', gap: '20px', flexWrap: 'wrap' }}>
              <div style={{ flex: 1, minWidth: '200px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '5px' }}>
                  <span style={{ fontWeight: 700, fontSize: '13px', color: '#2B2335' }}>{t.exTitle}</span>
                  <span style={{ fontSize: '9px', fontWeight: 700, color: '#D9654A', background: '#FBE9E1', padding: '2px 7px', borderRadius: '4px', textTransform: 'uppercase', letterSpacing: '0.06em' }}>{t.exTag}</span>
                </div>
                <p style={{ fontSize: '12px', color: '#2B2335', lineHeight: 1.6 }}>{t.exText}</p>
              </div>
              <div style={{ background: '#FBE9E1', border: '1px solid #F2B9A4', borderRadius: '8px', padding: '10px 14px', flexShrink: 0, maxWidth: '280px' }}>
                <p style={{ fontSize: '11px', color: '#C4543B', fontWeight: 600, lineHeight: 1.5 }}>{t.exTip}</p>
              </div>
            </div>

            {/* Footer */}
            <div style={{ padding: '12px 28px', borderTop: '1px solid #FBF4EC', background: '#fff' }}>
              <p style={{ fontSize: '11px', color: '#9A91A3' }}>{t.reportFooter}</p>
            </div>

          </div>
        </div>
      </section>

      {/* ═══════════════════════════════
          FORMULAIRE
      ═══════════════════════════════ */}
      <section id="formulaire" className="section-padding" style={{ background: '#FFFBF6', padding: '96px 56px', position: 'relative', zIndex: 1 }}>
        <div style={{ maxWidth: '560px', margin: '0 auto', textAlign: 'center' }}>

          {/* Header centré */}
          <div className="reveal" style={{ marginBottom: '48px' }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '7px', padding: '5px 14px', background: '#FBE9E1', border: '1px solid #F2B9A4', borderRadius: '9999px', marginBottom: '20px' }}>
              <span style={{ width: '5px', height: '5px', borderRadius: '50%', background: '#5B8A6B', display: 'inline-block', animation: 'blink 2.5s infinite' }} />
              <span style={{ color: '#C4543B', fontSize: '11px', fontWeight: 600 }}>{t.formBadge}</span>
            </div>
            <h2 style={{ fontSize: '38px', fontWeight: 900, color: '#2B2335', letterSpacing: '-1.2px', lineHeight: 1.1, marginBottom: '14px' }}>
              {t.formBefore}<em>{t.formEm}</em>{t.formAfter}
            </h2>
            <p style={{ color: '#2B2335', fontSize: '15px', lineHeight: 1.75 }}>
              {t.formSub}
            </p>
          </div>

          {/* Carte formulaire */}
          <div className="reveal d1" style={{
            background: '#fff',
            border: '1px solid #EEE4D8',
            borderRadius: '24px',
            padding: '40px 36px',
            boxShadow: '0 8px 32px rgba(43,35,53,0.06)',
            position: 'relative',
            overflow: 'hidden',
          }}>

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>

              {/* Champ LinkedIn */}
              <div>
                <div style={{ position: 'relative' }}>
                  <div style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="#0A66C2"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.32 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.79M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/></svg>
                  </div>
                  <input className="field" type="text" placeholder={t.phLink} value={profileLink} onChange={e => setProfileLink(e.target.value)} style={{ paddingLeft: '40px' }} />
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginTop: '6px', paddingLeft: '4px' }}>
                  <span style={{ fontSize: '11px', color: '#9A91A3' }}>{t.exLabel}</span>
                  <UrlTypingAnimation full={t.exUrl} />
                </div>
                <div style={{ marginTop: '4px', paddingLeft: '4px', fontSize: '11px', color: '#D9654A', fontWeight: 500 }}>
                  {t.urlWarn}
                </div>
              </div>

              {/* Champ email */}
              <div style={{ position: 'relative' }}>
                <div style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }}>
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#9A91A3" strokeWidth="2"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
                </div>
                <input className="field" type="email" placeholder={t.phEmail} value={email} onChange={e => setEmail(e.target.value)} style={{ paddingLeft: '40px' }} />
              </div>

              {/* Consent */}
              <label style={{ display: 'flex', gap: '10px', alignItems: 'flex-start', cursor: 'pointer', textAlign: 'left', marginTop: '4px' }}>
                <input type="checkbox" checked={consent} onChange={e => setConsent(e.target.checked)} style={{ marginTop: '3px', accentColor: '#D9654A', flexShrink: 0, cursor: 'pointer' }} />
                <span style={{ color: '#2B2335', fontSize: '11px', lineHeight: 1.65 }}>{t.consent}</span>
              </label>

              {error && (
                <div style={{ display: 'flex', gap: '8px', alignItems: 'center', background: 'rgba(239,68,68,0.08)', border: '1px solid rgba(239,68,68,0.2)', borderRadius: '8px', padding: '10px 12px' }}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#D9654A" strokeWidth="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
                  <p style={{ color: '#D9654A', fontSize: '12px', fontWeight: 500 }}>{error}</p>
                </div>
              )}

              <button type="submit" disabled={loading} className="submit" style={{ marginTop: '8px', fontSize: '16px', padding: '15px', position: 'relative', overflow: 'hidden' }}>
                {loading ? (
                  <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' }}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" style={{ animation: 'spin 1s linear infinite' }}><path d="M21 12a9 9 0 1 1-6.219-8.56"/></svg>
                    {t.loading}
                  </span>
                ) : t.submit}
              </button>
            </form>

            {/* Réassurance */}
            <div style={{ marginTop: '20px', paddingTop: '20px', borderTop: '1px solid #FBF4EC', textAlign: 'center' }}>
              <p style={{ fontSize: '11px', color: '#9A91A3', fontWeight: 500 }}>{t.reassure}</p>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ background: '#fff', borderTop: '1px solid rgba(43,35,53,0.08)', padding: '28px 40px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <div style={{ width: '24px', height: '24px', borderRadius: '6px', background: 'linear-gradient(135deg,#C4543B,#D9654A)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '11px', fontWeight: 900, color: '#fff' }}>O</div>
            <span style={{ fontSize: '13px', fontWeight: 800, color: '#2B2335', letterSpacing: '-0.3px' }}>optin<span style={{ color: '#D9654A' }}>.ia</span></span>
          </div>
          <span style={{ width: '1px', height: '16px', background: '#EEE4D8' }} />
          <div style={{ display: 'flex', alignItems: 'center', gap: '9px' }}>
            <img src="/romain-face.jpeg" alt="Romain Bour" style={{ width: '26px', height: '26px', borderRadius: '50%', objectFit: 'cover', border: '1px solid #EEE4D8' }} onError={e => { (e.target as HTMLImageElement).style.display = 'none' }} />
            <div>
              <p style={{ fontWeight: 600, fontSize: '11px', color: '#71687A', lineHeight: 1 }}>{t.createdBy}<span style={{ color: '#2B2335', fontWeight: 700 }}>Romain Bour</span></p>
              <p style={{ fontSize: '10px', color: '#9A91A3', marginTop: '2px' }}>{t.footerRole}</p>
            </div>
          </div>
        </div>
        <a href="https://www.linkedin.com/in/romainbour/" target="_blank" style={{ color: '#9A91A3', fontSize: '12px', textDecoration: 'none', fontWeight: 500, transition: 'color 0.15s' }} onMouseEnter={e => (e.currentTarget.style.color = '#2B2335')} onMouseLeave={e => (e.currentTarget.style.color = '#9A91A3')}>LinkedIn →</a>
      </footer>
    </>
  )
}
