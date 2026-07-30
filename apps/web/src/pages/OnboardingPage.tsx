import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence, type PanInfo } from 'framer-motion'
import { ArrowRight, Shield, Users, Smartphone, TrendingUp, ChevronRight } from 'lucide-react'

const SLIDES = [
  {
    emoji: '🤝',
    icon: Users,
    title: 'Épargnez ensemble',
    subtitle: 'en toute confiance',
    desc: 'Créez ou rejoignez des tontines digitales avec vos proches. Transparence et sécurité garanties.',
    accent: '#001adc',
  },
  {
    emoji: '💸',
    icon: Smartphone,
    title: 'Payez en un tap',
    subtitle: 'depuis votre mobile',
    desc: 'Contribuez instantanément via MTN MoMo, Moov Money ou Celtiis Cash. Aucun déplacement nécessaire.',
    accent: '#ffcb18',
  },
  {
    emoji: '📊',
    icon: TrendingUp,
    title: 'Suivez tout',
    subtitle: 'en temps réel',
    desc: 'Cycles, paiements, bénéficiaires — tout est visible. Plus jamais de doute sur qui a payé.',
    accent: '#22C55E',
  },
]

const swipeThreshold = 50

export default function OnboardingPage() {
  const navigate = useNavigate()
  const [current, setCurrent] = useState(0)
  const [direction, setDirection] = useState(0)
  const slide = SLIDES[current]
  const isLast = current === SLIDES.length - 1

  const goTo = (index: number) => {
    setDirection(index > current ? 1 : -1)
    setCurrent(index)
  }

  const next = () => {
    if (isLast) {
      navigate('/register')
    } else {
      goTo(current + 1)
    }
  }

  const prev = () => {
    if (current > 0) goTo(current - 1)
  }

  const onDragEnd = (_: unknown, info: PanInfo) => {
    if (info.offset.x < -swipeThreshold) next()
    else if (info.offset.x > swipeThreshold) prev()
  }

  const variants = {
    enter: (dir: number) => ({ x: dir > 0 ? '100%' : '-100%', opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (dir: number) => ({ x: dir > 0 ? '-100%' : '100%', opacity: 0 }),
  }

  return (
    <div className="min-h-[100dvh] flex flex-col max-w-md mx-auto bg-white overflow-hidden">
      {/* Skip button */}
      <div className="absolute top-6 right-6 z-20">
        <button
          onClick={() => navigate('/register')}
          className="text-[10px] font-semibold uppercase tracking-wider px-4 py-2 rounded-full border border-border text-text-muted active:bg-gray-50 transition-colors"
        >
          Passer
        </button>
      </div>

      {/* Slide content — swipeable */}
      <div className="flex-1 flex flex-col relative">
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={current}
            custom={direction}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.2}
            onDragEnd={onDragEnd}
            className="flex-1 flex flex-col"
          >
            {/* Illustration area */}
            <div className="flex-1 flex items-center justify-center pt-20 pb-8 bg-primary relative">
              <div className="text-center text-white">
                {/* Animated icon container */}
                <motion.div
                  initial={{ scale: 0.5, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: 0.15, type: 'spring', stiffness: 200 }}
                  className="w-28 h-28 rounded-3xl bg-white/10 flex items-center justify-center mx-auto mb-8"
                >
                  <span className="text-6xl">{slide.emoji}</span>
                </motion.div>

                {/* Title */}
                <motion.h1
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.25 }}
                  className="text-3xl font-bold leading-tight tracking-tight px-6"
                >
                  {slide.title}
                </motion.h1>
                <motion.p
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.35 }}
                  className="text-2xl font-bold text-white/60 mt-1"
                >
                  {slide.subtitle}
                </motion.p>
              </div>

              {/* Slide counter */}
              <div className="absolute bottom-4 right-6">
                <span className="text-white/30 text-xs font-bold">
                  {String(current + 1).padStart(2, '0')}/{String(SLIDES.length).padStart(2, '0')}
                </span>
              </div>
            </div>

            {/* Description area */}
            <div className="px-8 pt-8 pb-6">
              <motion.p
                initial={{ y: 10, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="text-center text-sm font-normal text-text-secondary leading-relaxed max-w-[280px] mx-auto"
              >
                {slide.desc}
              </motion.p>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Bottom controls */}
      <div className="px-8 pb-10 space-y-6">
        {/* Progress dots */}
        <div className="flex items-center justify-center gap-2">
          {SLIDES.map((_, i) => (
            <button
              key={i}
              onClick={() => goTo(i)}
              className="relative h-2 rounded-full transition-all duration-300"
              style={{
                width: i === current ? 28 : 8,
                background: i === current ? '#001adc' : '#E2E8F0',
              }}
            />
          ))}
        </div>

        {/* CTA Button */}
        <motion.button
          onClick={next}
          whileTap={{ scale: 0.97 }}
          className="btn btn-primary w-full"
        >
          {isLast ? 'Commencer maintenant' : 'Suivant'}
          {isLast ? <ChevronRight size={16} /> : <ArrowRight size={16} />}
        </motion.button>

        {/* Login link */}
        <p className="text-center text-xs font-normal text-text-muted">
          Déjà un compte ?{' '}
          <button onClick={() => navigate('/login')} className="font-semibold text-primary">
            Se connecter
          </button>
        </p>

        {/* Trust badge */}
        <div className="flex items-center justify-center gap-2">
          <Shield size={13} className="text-text-muted" />
          <span className="text-[10px] font-medium text-text-muted tracking-wide">
            Chiffrement bancaire · Données protégées
          </span>
        </div>
      </div>
    </div>
  )
}
