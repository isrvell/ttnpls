import { useNavigate } from 'react-router-dom'
import { ArrowLeft, TrendingUp, Calendar, Target, Award, PieChart, BarChart } from 'lucide-react'

export default function StatsPage() {
  const navigate = useNavigate()

  return (
    <div className="animate-fade-in pb-20">
      {/* Header */}
      <div className="pt-10 pb-8 px-4 bg-primary text-white relative overflow-hidden">
        <div className="relative z-10">
          <button onClick={() => navigate(-1)} className="p-2 -ml-2 mb-4">
            <ArrowLeft size={20} />
          </button>
          <h1 className="text-2xl font-bold tracking-tight">Analyses & Stats</h1>
          <p className="text-xs opacity-80 mt-1 font-medium">Suivez votre progression financière.</p>
        </div>
      </div>

      <div className="p-4 space-y-6">
        {/* Main Stat Card */}
        <div className="rounded-card border border-border bg-primary text-white p-6 relative overflow-hidden">
          <div className="absolute right-[-10px] bottom-[-10px] opacity-10">
            <TrendingUp size={120} />
          </div>
          <div className="relative z-10">
            <p className="text-[10px] font-bold uppercase tracking-widest opacity-70 mb-1">Épargne totale projetée</p>
            <p className="text-3xl font-bold mb-6">4 500 000 FCFA</p>

            <div className="flex gap-6">
              <div>
                <p className="text-[9px] font-bold uppercase opacity-60">Collecté</p>
                <p className="text-sm font-bold">1.2M</p>
              </div>
              <div className="w-px h-8 bg-white/20"></div>
              <div>
                <p className="text-[9px] font-bold uppercase opacity-60">Fréquence</p>
                <p className="text-sm font-bold">Mensuel</p>
              </div>
              <div className="w-px h-8 bg-white/20"></div>
              <div>
                <p className="text-[9px] font-bold uppercase opacity-60">Score</p>
                <p className="text-sm font-bold">4.9</p>
              </div>
            </div>
          </div>
        </div>

        {/* Chart Simulation */}
        <div>
          <h3 className="font-bold text-sm mb-4 flex items-center justify-between text-text">
            <span>Progression mensuelle</span>
            <span className="text-[10px] text-text-muted font-semibold uppercase tracking-wider">6 derniers mois</span>
          </h3>
          <div className="rounded-card border border-border bg-white p-4">
            <div className="grid grid-cols-6 grid-rows-5 h-48 border-l border-b border-border">
              {Array.from({ length: 30 }).map((_, i) => (
                <div key={i} className="border-r border-t border-border" />
              ))}
            </div>
            <div className="grid grid-cols-6 mt-2">
              {['M01', 'M02', 'M03', 'M04', 'M05', 'M06'].map((label) => (
                <span key={label} className="text-[9px] font-semibold text-text-muted text-center">{label}</span>
              ))}
            </div>
          </div>
        </div>

        {/* Goals */}
        <div>
          <h3 className="font-bold text-sm mb-4 text-text">Objectifs d'épargne</h3>
          <div className="space-y-3">
            {[
              { label: 'Voyage Noël', current: 150000, target: 500000, color: 'bg-primary' },
              { label: 'Nouvelle Moto', current: 850000, target: 1200000, color: 'bg-success' },
            ].map((goal) => {
              const progress = Math.round((goal.current / goal.target) * 100)
              return (
                <div key={goal.label} className="rounded-card border border-border bg-white p-4">
                  <div className="flex justify-between items-end mb-2">
                    <div>
                      <p className="text-xs font-bold text-text">{goal.label}</p>
                      <p className="text-[10px] font-medium text-text-muted">{progress}% complété</p>
                    </div>
                    <p className="text-xs font-bold text-primary">{progress}%</p>
                  </div>
                  <div className="h-2 rounded-full bg-disabled">
                    <div className={`h-full rounded-full ${goal.color} transition-all`} style={{ width: `${progress}%` }}></div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Insights */}
        <div className="rounded-card border border-border bg-white p-4 flex gap-4">
          <div className="w-10 h-10 rounded-lg bg-secondary/20 text-secondary flex items-center justify-center flex-shrink-0">
            <Award size={20} />
          </div>
          <div>
            <p className="text-xs font-bold text-text">Conseil d'expert</p>
            <p className="text-[10px] font-medium text-text-muted leading-relaxed mt-1">
              En continuant ainsi, vous atteindrez votre objectif "Nouvelle Moto" 2 mois plus tôt que prévu. Continuez vos cotisations régulières !
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
