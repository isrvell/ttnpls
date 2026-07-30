import { useNavigate } from 'react-router-dom'
import { ArrowRight, Shield, Star, Users, TrendingUp, Lock } from 'lucide-react'

const FEATURES = [
  { icon: Lock, title: 'Sécurisé', desc: 'Chiffrement bancaire pour vos fonds' },
  { icon: TrendingUp, title: 'Instantané', desc: 'Intégration MTN MoMo, Moov & Celtiis' },
  { icon: Users, title: 'Communauté', desc: 'Gérez vos cercles en confiance' },
  { icon: Shield, title: 'Transparent', desc: 'Suivi en temps réel de chaque cycle' },
]

export default function LandingPage() {
  const navigate = useNavigate()

  return (
    <div className="min-h-[100dvh] max-w-md mx-auto flex flex-col bg-white">
      {/* Hero */}
      <div className="pt-16 pb-14 px-6 bg-primary text-white">
        {/* Logo */}
        <div className="flex items-center gap-3 mb-12">
          <div className="w-10 h-10 rounded-btn bg-white flex items-center justify-center">
            <span className="text-primary font-bold text-base">OH</span>
          </div>
          <span className="text-white font-bold text-lg">OneHand</span>
        </div>

        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 text-white/80 text-[10px] font-medium uppercase tracking-widest mb-5">
          🇧🇯 Fait pour le Bénin
        </div>

        <h1 className="text-[2.25rem] font-bold leading-[1.15] mb-4 tracking-tight">
          Tontine Digitale,<br />
          <span className="text-secondary">Simple & Sécurisée.</span>
        </h1>

        <p className="text-white/60 text-sm font-normal mb-10 leading-relaxed max-w-[280px]">
          Gérez vos cercles d'épargne avec MTN MoMo, Moov Money et Celtiis Cash. Approuvé par des milliers d'utilisateurs.
        </p>

        <div className="flex flex-col gap-3">
          <button
            onClick={() => navigate('/onboarding')}
            className="btn bg-white text-primary w-full font-bold active:opacity-90"
          >
            Commencer gratuitement
            <ArrowRight size={16} />
          </button>
          <button
            onClick={() => navigate('/login')}
            className="btn bg-transparent text-white/80 border border-white/20 w-full font-medium active:bg-white/10"
          >
            Se connecter
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="py-8 border-b border-border">
        <div className="flex justify-around px-6">
          {[
            { value: '1 500+', label: 'Utilisateurs' },
            { value: '350+', label: 'Groupes' },
            { value: '2M+', label: 'FCFA Gérés' },
          ].map(({ value, label }) => (
            <div key={label} className="text-center">
              <p className="text-xl font-bold text-primary">{value}</p>
              <p className="text-[10px] font-medium uppercase tracking-wider text-text-muted mt-1">{label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Features */}
      <div className="px-6 py-12 space-y-8">
        <div className="text-center">
          <h2 className="text-xl font-bold text-text">Pourquoi OneHand ?</h2>
          <p className="text-sm font-normal text-text-muted mt-1">La tontine que vous connaissez, digitalisée.</p>
        </div>

        <div className="grid grid-cols-2 gap-4">
          {FEATURES.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="p-5 rounded-card border border-border">
              <div className="w-10 h-10 rounded-btn bg-primary/5 flex items-center justify-center mb-3">
                <Icon size={20} strokeWidth={1.6} className="text-primary" />
              </div>
              <p className="font-semibold text-xs text-text mb-1">{title}</p>
              <p className="text-[11px] font-normal text-text-muted leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Testimonial */}
      <div className="px-6 py-10 border-t border-border">
        <div className="flex items-center gap-0.5 mb-3">
          {[1,2,3,4,5].map(i => <Star key={i} size={14} className="fill-secondary text-secondary" />)}
        </div>
        <p className="font-medium text-base leading-snug text-text mb-4">
          "Enfin une application qui comprend nos tontines ! Plus de disputes sur les paiements."
        </p>
        <p className="text-xs font-medium text-text-muted">— Aïssatou D., Cotonou</p>
      </div>

      {/* CTA */}
      <div className="px-6 py-12 text-center space-y-6">
        <h2 className="text-xl font-bold text-text">Prêt à digitaliser votre tontine ?</h2>
        <button onClick={() => navigate('/onboarding')} className="btn btn-primary w-full">
          Créer un compte gratuit
        </button>
        <div className="flex items-center justify-center gap-2">
          <Shield size={14} className="text-text-muted" />
          <span className="text-[10px] font-medium text-text-muted tracking-wide">Sécurisé · KYC Vérifié · 🇧🇯</span>
        </div>
      </div>

      {/* Footer */}
      <footer className="px-6 py-10 text-center bg-primary mt-auto">
        <div className="w-8 h-8 rounded-btn bg-white/15 flex items-center justify-center mx-auto mb-4">
          <span className="font-bold text-xs text-white">OH</span>
        </div>
        <p className="text-xs font-normal text-white/50 mb-4">Plateforme de Tontines Digitales du Bénin</p>
        <div className="flex justify-center gap-6 text-[10px] font-medium text-white/40">
          <button className="hover:text-white transition-colors">Confidentialité</button>
          <button className="hover:text-white transition-colors">Conditions</button>
          <button className="hover:text-white transition-colors">Aide</button>
        </div>
        <div className="mt-8 pt-6 border-t border-white/10">
          <p className="text-[10px] font-normal text-white/40">© 2026 OneHand · Bénin 🇧🇯</p>
        </div>
      </footer>
    </div>
  )
}
