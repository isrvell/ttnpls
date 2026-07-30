import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft, Lock, Smartphone, ShieldCheck, ChevronRight, Fingerprint } from 'lucide-react'
import toast from 'react-hot-toast'

export default function SecurityPage() {
  const navigate = useNavigate()
  const [useBiometrics, setUseBiometrics] = useState(true)

  return (
    <div className="animate-fade-in pb-20">
      {/* Header */}
      <div className="pt-10 pb-16 px-4 text-white relative overflow-hidden bg-primary">
        <div className="relative z-10">
          <button onClick={() => navigate(-1)} className="p-2 -ml-2 mb-4">
            <ArrowLeft size={20} />
          </button>
          <h1 className="text-2xl font-bold tracking-tight">Sécurité</h1>
          <p className="text-xs opacity-80 mt-1 font-medium">Protégez l'accès à votre épargne.</p>
        </div>
      </div>

      <div className="px-4 -mt-10 relative z-20 space-y-6">
        {/* Verification Status */}
        <div className="bg-white rounded-card border border-border p-4 flex items-center gap-4">
          <div className="w-12 h-12 rounded-card bg-primary/10 text-primary flex items-center justify-center">
            <ShieldCheck size={24} />
          </div>
          <div>
            <p className="font-bold text-sm text-text">Compte Sécurisé</p>
            <p className="text-[10px] font-bold text-text-muted uppercase tracking-widest">Niveau de protection : Élevé</p>
          </div>
        </div>

        {/* Options */}
        <div className="space-y-3">
          <p className="text-[10px] font-bold uppercase tracking-widest ml-1 text-text-muted">Méthodes d'authentification</p>

          <button className="bg-white rounded-card border border-border w-full p-4 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-btn bg-primary/10 flex items-center justify-center text-primary">
                <Lock size={20} />
              </div>
              <div className="text-left">
                <p className="font-bold text-sm text-text">Modifier le Code PIN</p>
                <p className="text-[10px] font-medium text-text-muted">Dernière modification il y a 3 mois</p>
              </div>
            </div>
            <ChevronRight size={18} className="text-text-muted" />
          </button>

          <div className="bg-white rounded-card border border-border w-full p-4 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-btn bg-primary/10 flex items-center justify-center text-primary">
                <Fingerprint size={20} />
              </div>
              <div className="text-left">
                <p className="font-bold text-sm text-text">Biométrie (FaceID/TouchID)</p>
                <p className="text-[10px] font-medium text-text-muted">Activer pour une connexion rapide</p>
              </div>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                className="sr-only peer"
                checked={useBiometrics}
                onChange={() => setUseBiometrics(!useBiometrics)}
              />
              <div className="w-11 h-6 bg-disabled peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-border after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
            </label>
          </div>
        </div>

        <div className="space-y-3">
          <p className="text-[10px] font-bold uppercase tracking-widest ml-1 text-text-muted">Appareils connectés</p>
          <div className="bg-white rounded-card border border-border p-4 flex items-center gap-4">
            <div className="w-10 h-10 rounded-btn bg-primary/10 flex items-center justify-center text-primary">
              <Smartphone size={20} />
            </div>
            <div className="flex-1">
              <p className="font-bold text-sm text-text">iPhone 13 Pro (Cet appareil)</p>
              <p className="text-[10px] font-medium text-text-muted">Dernière activité : Maintenant · Cotonou</p>
            </div>
            <div className="w-2 h-2 rounded-full bg-success"></div>
          </div>
        </div>

        <button
          onClick={() => toast.success('Session sécurisée !')}
          className="btn btn-outline w-full text-xs font-bold uppercase tracking-widest"
        >
          Se déconnecter de tous les appareils
        </button>
      </div>
    </div>
  )
}
