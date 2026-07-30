import { useState, useEffect, useCallback } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { ArrowLeft, Trophy, Users } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { useTontineStore } from '@/stores/tontineStore'
import { formatFCFA, getInitials } from '@/lib/utils'

interface ConfettiDot {
  id: number
  x: number
  y: number
  color: string
  size: number
  delay: number
}

const CONFETTI_COLORS = ['#001adc', '#ffcb18', '#22C55E', '#EF4444', '#8B5CF6', '#F97316']

export default function DrawPage() {
  const navigate = useNavigate()
  const { tontineId } = useParams<{ tontineId: string }>()
  const { tontines } = useTontineStore()

  const tontine = tontines.find((t) => t.id === tontineId)
  const eligibleMembers = tontine?.members.filter((m) => !m.hasReceived) || []
  const potAmount = tontine ? tontine.amount * tontine.members.length : 0

  const [isDrawing, setIsDrawing] = useState(false)
  const [winner, setWinner] = useState<string | null>(null)
  const [currentIndex, setCurrentIndex] = useState(0)
  const [showConfetti, setShowConfetti] = useState(false)
  const [confettiDots, setConfettiDots] = useState<ConfettiDot[]>([])

  const generateConfetti = useCallback(() => {
    const dots: ConfettiDot[] = []
    for (let i = 0; i < 50; i++) {
      dots.push({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        color: CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)],
        size: Math.random() * 10 + 4,
        delay: Math.random() * 0.5,
      })
    }
    setConfettiDots(dots)
  }, [])

  const startDraw = () => {
    if (eligibleMembers.length === 0) return
    setIsDrawing(true)
    setWinner(null)
    setShowConfetti(false)

    // Pick the winner randomly upfront
    const winnerIndex = Math.floor(Math.random() * eligibleMembers.length)
    const winnerMember = eligibleMembers[winnerIndex]

    // Animate through names with slowing effect
    let interval = 80
    let iterations = 0
    const maxIterations = 30 + Math.floor(Math.random() * 10)

    const cycle = () => {
      iterations++
      setCurrentIndex((prev) => (prev + 1) % eligibleMembers.length)

      if (iterations >= maxIterations) {
        // Land on the winner
        const finalIdx = eligibleMembers.findIndex((m) => m.id === winnerMember.id)
        setCurrentIndex(finalIdx)
        setIsDrawing(false)
        setWinner(winnerMember.name)
        setShowConfetti(true)
        generateConfetti()
        return
      }

      // Slow down progressively
      interval = 80 + (iterations / maxIterations) * 300
      setTimeout(cycle, interval)
    }

    setTimeout(cycle, interval)
  }

  // Reset confetti after a while
  useEffect(() => {
    if (showConfetti) {
      const timer = setTimeout(() => setShowConfetti(false), 5000)
      return () => clearTimeout(timer)
    }
  }, [showConfetti])

  if (!tontine) {
    return (
      <div className="p-4 space-y-5 animate-fade-in">
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate(-1)}
            className="w-9 h-9 flex items-center justify-center rounded-btn border border-border bg-white"
          >
            <ArrowLeft size={18} />
          </button>
          <h1 className="font-bold text-lg text-text">Tirage au Sort</h1>
        </div>
        <div className="bg-white rounded-card border border-border p-8 text-center">
          <p className="text-text-muted text-sm">Tontine introuvable</p>
        </div>
      </div>
    )
  }

  return (
    <div className="p-4 space-y-5 animate-fade-in pb-20 relative overflow-hidden">
      {/* Confetti overlay */}
      <AnimatePresence>
        {showConfetti && (
          <div className="fixed inset-0 pointer-events-none z-50">
            {confettiDots.map((dot) => (
              <motion.div
                key={dot.id}
                initial={{ y: -20, x: `${dot.x}vw`, opacity: 1, scale: 0 }}
                animate={{
                  y: '100vh',
                  opacity: [1, 1, 0],
                  scale: 1,
                  rotate: Math.random() * 720,
                }}
                exit={{ opacity: 0 }}
                transition={{
                  duration: 2.5 + Math.random() * 1.5,
                  delay: dot.delay,
                  ease: 'easeOut',
                }}
                className="absolute rounded-full"
                style={{
                  width: dot.size,
                  height: dot.size,
                  backgroundColor: dot.color,
                  left: `${dot.x}%`,
                }}
              />
            ))}
          </div>
        )}
      </AnimatePresence>

      {/* Header */}
      <div className="flex items-center gap-3">
        <button
          onClick={() => navigate(-1)}
          className="w-9 h-9 flex items-center justify-center rounded-btn border border-border bg-white"
        >
          <ArrowLeft size={18} />
        </button>
        <div>
          <h1 className="font-bold text-lg text-text">Tirage au Sort</h1>
          <p className="text-[10px] font-bold uppercase tracking-wider text-text-muted">
            {tontine.name}
          </p>
        </div>
      </div>

      {/* Pot amount */}
      <div className="bg-white rounded-card border border-border p-5 text-center">
        <p className="text-[10px] font-bold uppercase tracking-widest text-text-muted mb-1">
          Cagnotte du cycle
        </p>
        <p className="text-3xl font-bold text-primary">{formatFCFA(potAmount)}</p>
      </div>

      {/* Drawing area */}
      <div className="bg-white rounded-card border border-border p-6 text-center min-h-[200px] flex flex-col items-center justify-center">
        {!isDrawing && !winner && (
          <div className="space-y-3">
            <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto">
              <Users size={28} className="text-primary" />
            </div>
            <p className="text-sm text-text-muted">
              {eligibleMembers.length} membre{eligibleMembers.length > 1 ? 's' : ''} eligible{eligibleMembers.length > 1 ? 's' : ''}
            </p>
          </div>
        )}

        {isDrawing && (
          <motion.div
            key={currentIndex}
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.08 }}
            className="space-y-2"
          >
            <div className="w-20 h-20 rounded-full bg-primary/10 border-2 border-primary flex items-center justify-center mx-auto">
              <span className="text-xl font-bold text-primary">
                {eligibleMembers[currentIndex]
                  ? getInitials(eligibleMembers[currentIndex].name)
                  : ''}
              </span>
            </div>
            <p className="text-lg font-bold text-text">
              {eligibleMembers[currentIndex]?.name || ''}
            </p>
          </motion.div>
        )}

        {winner && !isDrawing && (
          <motion.div
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: 'spring', stiffness: 200, damping: 15 }}
            className="space-y-3"
          >
            <div className="w-20 h-20 rounded-full bg-secondary/20 border-2 border-secondary flex items-center justify-center mx-auto">
              <Trophy size={32} className="text-secondary" />
            </div>
            <p className="text-[10px] font-bold uppercase tracking-widest text-text-muted">
              Beneficiaire
            </p>
            <p className="text-2xl font-bold text-text">{winner}</p>
            <p className="text-sm text-text-muted">
              Recevra <span className="font-bold text-primary">{formatFCFA(potAmount)}</span>
            </p>
          </motion.div>
        )}
      </div>

      {/* Winner card */}
      {winner && !isDrawing && (
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="bg-primary/5 rounded-card border border-primary/20 p-4"
        >
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center">
              <span className="text-sm font-bold text-white">{getInitials(winner)}</span>
            </div>
            <div className="flex-1">
              <p className="font-bold text-sm text-text">{winner}</p>
              <p className="text-xs text-text-muted">Gagnant du tirage - Cycle {tontine.currentCycle}</p>
            </div>
            <div className="text-right">
              <p className="font-bold text-primary">{formatFCFA(potAmount)}</p>
              <p className="text-[10px] text-text-muted">A recevoir</p>
            </div>
          </div>
        </motion.div>
      )}

      {/* Draw button */}
      <button
        className="btn btn-primary w-full"
        onClick={startDraw}
        disabled={isDrawing || eligibleMembers.length === 0}
      >
        {isDrawing
          ? 'Tirage en cours...'
          : winner
          ? 'Relancer le tirage'
          : 'Lancer le tirage'}
      </button>

      {/* Eligible members list */}
      <div className="bg-white rounded-card border border-border p-4">
        <p className="text-[10px] font-bold uppercase tracking-widest mb-3 text-text-muted">
          Membres eligibles ({eligibleMembers.length})
        </p>
        <div className="space-y-2">
          {eligibleMembers.map((member, idx) => (
            <div
              key={member.id}
              className={`flex items-center gap-3 p-2 rounded-btn transition-all ${
                isDrawing && idx === currentIndex
                  ? 'bg-primary/10 border border-primary'
                  : winner === member.name
                  ? 'bg-secondary/10 border border-secondary'
                  : 'bg-gray-50'
              }`}
            >
              <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                <span className="text-xs font-bold text-primary">
                  {getInitials(member.name)}
                </span>
              </div>
              <span className="text-sm font-medium text-text flex-1">{member.name}</span>
              {winner === member.name && (
                <Trophy size={16} className="text-secondary" />
              )}
            </div>
          ))}
          {eligibleMembers.length === 0 && (
            <p className="text-xs text-text-muted text-center py-4">
              Tous les membres ont deja recu leur part
            </p>
          )}
        </div>
      </div>
    </div>
  )
}
