import { useNavigate } from 'react-router-dom'
import { ArrowLeft, Shield, CheckCircle2, Camera, Upload, AlertCircle } from 'lucide-react'
import { useAuthStore } from '@/stores/authStore'
import { useNotificationStore } from '@/stores/notificationStore'
import { useState, useEffect } from 'react'

type KYCStep = 'intro' | 'document' | 'selfie' | 'pending'

export default function KYCPage() {
  const navigate = useNavigate()
  const { updateUser } = useAuthStore()
  const { addNotification } = useNotificationStore()
  const [step, setStep] = useState<KYCStep>('intro')

  useEffect(() => {
    if (step === 'pending') {
      updateUser({ kycStatus: 'pending' })
      addNotification({
        type: 'security',
        title: 'Documents reçus',
        message: 'Votre vérification d\'identité est en cours d\'examen.'
      })
    }
  }, [step])

  return (
    <div className="animate-fade-in flex flex-col min-h-screen">
      {/* Header */}
      <div className="pt-10 pb-6 px-4 flex items-center gap-3 bg-primary text-white">
        <button onClick={() => navigate(-1)} className="p-2 -ml-2">
          <ArrowLeft size={20} />
        </button>
        <h1 className="font-bold text-lg">Vérification d'Identité</h1>
      </div>

      <div className="flex-1 p-6 flex flex-col">
        {/* Progress bar */}
        <div className="flex gap-2 mb-8">
          {['intro', 'document', 'selfie', 'pending'].map((s, i) => (
            <div
              key={s}
              className={`h-1.5 flex-1 rounded-full transition-all duration-300 ${
                ['intro', 'document', 'selfie', 'pending'].indexOf(step) >= i
                  ? 'bg-primary'
                  : 'bg-disabled'
              }`}
            />
          ))}
        </div>

        {step === 'intro' && (
          <div className="flex-1 flex flex-col animate-slide-up">
            <div className="w-20 h-20 rounded-2xl bg-primary/10 flex items-center justify-center text-primary mb-6 mx-auto">
              <Shield size={40} />
            </div>
            <h2 className="text-xl font-bold mb-4 text-center text-text">Pourquoi se vérifier ?</h2>
            <div className="space-y-4 flex-1">
              {[
                { title: 'Sécurité Maximale', desc: 'Protégez votre compte et vos transactions.' },
                { title: 'Limites Rehaussées', desc: 'Épargnez des montants plus importants.' },
                { title: 'Confiance Accordée', desc: 'Badge de vérification sur votre profil.' },
              ].map((item) => (
                <div key={item.title} className="flex gap-4 p-4 rounded-card border border-border bg-white">
                  <CheckCircle2 size={20} className="text-success flex-shrink-0" />
                  <div>
                    <p className="font-bold text-sm text-text">{item.title}</p>
                    <p className="text-xs font-medium text-text-muted">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
            <button onClick={() => setStep('document')} className="btn btn-primary w-full mt-6">
              Commencer la vérification
            </button>
          </div>
        )}

        {step === 'document' && (
          <div className="flex-1 flex flex-col animate-slide-up">
            <h2 className="text-xl font-bold mb-2 text-text">Photo de votre pièce</h2>
            <p className="text-sm font-medium text-text-muted mb-6">Prenez une photo claire de votre CNI ou passeport (Recto).</p>

            <div className="flex-1 border-2 border-dashed border-border rounded-card flex flex-col items-center justify-center bg-white p-6 text-center space-y-4">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                <Camera size={32} />
              </div>
              <p className="text-xs font-semibold uppercase tracking-widest text-text-muted">Cadrez bien le document</p>
            </div>

            <div className="mt-6 space-y-3">
              <button onClick={() => setStep('selfie')} className="btn btn-primary w-full">
                Prendre la photo
              </button>
              <button className="btn btn-outline w-full">
                <Upload size={18} /> Téléverser un fichier
              </button>
            </div>
          </div>
        )}

        {step === 'selfie' && (
          <div className="flex-1 flex flex-col animate-slide-up">
            <h2 className="text-xl font-bold mb-2 text-center text-text">Selfie de contrôle</h2>
            <p className="text-sm font-medium text-text-muted mb-8 text-center">Placez votre visage dans le cercle pour confirmer votre identité.</p>

            <div className="flex-1 flex flex-col items-center justify-center">
              <div className="w-64 h-64 rounded-full border-4 border-dashed border-primary p-2 relative">
                <div className="w-full h-full rounded-full bg-primary/5 flex items-center justify-center">
                  <User size={80} className="opacity-10 text-primary" />
                </div>
                <div className="absolute inset-0 rounded-full border-4 border-primary border-t-transparent animate-spin-slow"></div>
              </div>
            </div>

            <button onClick={() => setStep('pending')} className="btn btn-primary w-full mt-6">
              Capturer
            </button>
          </div>
        )}

        {step === 'pending' && (
          <div className="flex-1 flex flex-col items-center justify-center animate-slide-up text-center space-y-6">
            <div className="w-24 h-24 rounded-full bg-secondary/20 flex items-center justify-center text-secondary mb-2">
              <AlertCircle size={60} />
            </div>
            <div>
              <h2 className="text-2xl font-bold mb-2 text-text">Analyse en cours</h2>
              <p className="text-sm font-medium text-text-muted leading-relaxed">
                Nos agents vérifient vos documents. Cela prend généralement moins de 24 heures.
              </p>
            </div>
            <button onClick={() => navigate('/profile')} className="btn btn-primary w-full">
              Retour au profil
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

function User({ size, className }: { size: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </svg>
  )
}
