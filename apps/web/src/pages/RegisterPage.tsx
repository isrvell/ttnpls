import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { ArrowLeft, ArrowRight, User, Phone, Lock, CheckCircle, Shield, Eye, EyeOff } from 'lucide-react'
import { useAuthStore } from '@/stores/authStore'
import { useNotificationStore } from '@/stores/notificationStore'

const step1Schema = z.object({ name: z.string().min(3, 'Nom requis (min. 3 caractères)') })
const step2Schema = z.object({ phone: z.string().min(8, 'Numéro invalide') })
const step3Schema = z.object({
  pin: z.string().length(4, 'PIN à 4 chiffres requis').regex(/^\d+$/),
  pinConfirm: z.string().length(4, '4 chiffres'),
}).refine((d) => d.pin === d.pinConfirm, {
  message: 'Les PINs ne correspondent pas',
  path: ['pinConfirm'],
})

const STEP_INFO = [
  { icon: User,  label: 'Identité',     desc: 'Comment vous appelez-vous ?' },
  { icon: Phone, label: 'Téléphone',    desc: 'Nous vous enverrons un code de vérification.' },
  { icon: Lock,  label: 'Sécurité',     desc: 'Créez un code PIN pour protéger votre compte.' },
]

export default function RegisterPage() {
  const navigate = useNavigate()
  const { login } = useAuthStore()
  const { addNotification } = useNotificationStore()
  const [currentStep, setCurrentStep] = useState(0)
  const [isLoading, setIsLoading] = useState(false)
  const [showPin, setShowPin] = useState(false)
  const [formData, setFormData] = useState({ name: '', phone: '', pin: '' })

  const s1 = useForm({ resolver: zodResolver(step1Schema), defaultValues: { name: '' } })
  const s2 = useForm({ resolver: zodResolver(step2Schema), defaultValues: { phone: '' } })
  const s3 = useForm({ resolver: zodResolver(step3Schema), defaultValues: { pin: '', pinConfirm: '' } })

  const onStep1 = async (d: { name: string }) => {
    setFormData((prev) => ({ ...prev, name: d.name }))
    setCurrentStep(1)
  }
  const onStep2 = async (d: { phone: string }) => {
    setIsLoading(true)
    await new Promise((r) => setTimeout(r, 1000))
    setFormData((prev) => ({ ...prev, phone: d.phone }))
    setIsLoading(false)
    setCurrentStep(2)
  }
  const onStep3 = async (d: { pin: string; pinConfirm: string }) => {
    setIsLoading(true)
    await new Promise((r) => setTimeout(r, 1200))
    setFormData((prev) => ({ ...prev, pin: d.pin }))
    setIsLoading(false)
    setCurrentStep(3)
  }

  const stepInfo = STEP_INFO[Math.min(currentStep, 2)]

  return (
    <div className="min-h-[100dvh] flex flex-col max-w-md mx-auto bg-white">
      {/* Header */}
      <div className="pt-12 pb-10 px-6 bg-primary text-white">
        <div className="flex items-center gap-3 mb-6">
          <button
            onClick={() => currentStep > 0 ? setCurrentStep(currentStep - 1) : navigate(-1)}
            className="w-10 h-10 rounded-btn bg-white/10 flex items-center justify-center active:bg-white/20 transition-colors"
          >
            <ArrowLeft size={18} />
          </button>
          <div>
            <h1 className="text-xl font-bold">Créer un compte</h1>
            <p className="text-white/50 text-[10px] font-medium uppercase tracking-widest mt-0.5">
              Étape {Math.min(currentStep + 1, 3)} sur 3 — {stepInfo.label}
            </p>
          </div>
        </div>

        {/* Progress */}
        <div className="flex gap-2">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="h-1 flex-1 rounded-full transition-all duration-300"
              style={{ background: i <= currentStep ? '#ffcb18' : 'rgba(255,255,255,0.15)' }}
            />
          ))}
        </div>
      </div>

      <div className="flex-1 px-6 py-8">
        {/* Step indicator */}
        {currentStep < 3 && (
          <div className="flex items-center gap-3 mb-6 animate-fade-in" key={`header-${currentStep}`}>
            <div className="w-10 h-10 rounded-btn bg-primary/5 flex items-center justify-center">
              <stepInfo.icon size={20} strokeWidth={1.6} className="text-primary" />
            </div>
            <p className="text-sm font-normal text-text-secondary">{stepInfo.desc}</p>
          </div>
        )}

        {/* Step 1 — Name */}
        {currentStep === 0 && (
          <form onSubmit={s1.handleSubmit(onStep1)} className="animate-slide-up space-y-5">
            <div className="space-y-2">
              <label className="text-xs font-medium text-text-muted">Nom complet</label>
              <input
                {...s1.register('name')}
                placeholder="Ex: Kanda Mensah"
                className="input"
                autoFocus
              />
              {s1.formState.errors.name && (
                <p className="text-xs font-medium text-error ml-1">{s1.formState.errors.name.message}</p>
              )}
            </div>

            <button type="submit" className="btn btn-primary w-full">
              Étape suivante <ArrowRight size={16} />
            </button>

            <p className="text-center text-xs font-normal text-text-muted">
              Déjà un compte ?{' '}
              <button type="button" onClick={() => navigate('/login')} className="font-semibold text-primary">Se connecter</button>
            </p>
          </form>
        )}

        {/* Step 2 — Phone */}
        {currentStep === 1 && (
          <form onSubmit={s2.handleSubmit(onStep2)} className="animate-slide-up space-y-5">
            <div className="space-y-2">
              <label className="text-xs font-medium text-text-muted">Numéro de téléphone</label>
              <div className="flex gap-2">
                <div className="input !w-auto flex items-center px-3 text-sm font-medium">
                  🇧🇯 +229
                </div>
                <input
                  {...s2.register('phone')}
                  type="tel"
                  placeholder="97 12 34 56"
                  className="input flex-1"
                  autoFocus
                />
              </div>
              {s2.formState.errors.phone && (
                <p className="text-xs font-medium text-error ml-1">{s2.formState.errors.phone.message}</p>
              )}
            </div>

            <div className="rounded-card border border-border p-3 flex items-start gap-3">
              <Shield size={14} strokeWidth={1.6} className="text-primary flex-shrink-0 mt-0.5" />
              <p className="text-xs font-normal text-text-secondary leading-relaxed">
                Un code de vérification sera envoyé par SMS à ce numéro.
              </p>
            </div>

            <button type="submit" className="btn btn-primary w-full" disabled={isLoading}>
              {isLoading ? <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : <>Envoyer le code <ArrowRight size={16} /></>}
            </button>
          </form>
        )}

        {/* Step 3 — PIN */}
        {currentStep === 2 && (
          <form onSubmit={s3.handleSubmit(onStep3)} className="animate-slide-up space-y-5">
            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-xs font-medium text-text-muted">Code PIN sécurisé</label>
                <div className="relative">
                  <input
                    {...s3.register('pin')}
                    type={showPin ? 'number' : 'password'}
                    maxLength={4}
                    placeholder="0000"
                    className="input text-center !text-2xl font-bold tracking-[0.4em] !h-16 pr-14"
                    autoFocus
                  />
                  <button
                    type="button"
                    onClick={() => setShowPin(!showPin)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-text-muted"
                  >
                    {showPin ? <EyeOff size={20} /> : <Eye size={20} />}
                  </button>
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-medium text-text-muted">Confirmer le PIN</label>
                <input
                  {...s3.register('pinConfirm')}
                  type="password"
                  maxLength={4}
                  placeholder="0000"
                  className="input text-center !text-2xl font-bold tracking-[0.4em] !h-16"
                />
              </div>
            </div>

            {s3.formState.errors.pinConfirm && (
              <p className="text-xs font-medium text-error text-center">
                {s3.formState.errors.pinConfirm.message}
              </p>
            )}

            <button type="submit" className="btn btn-primary w-full" disabled={isLoading}>
              {isLoading ? <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : <>Créer mon compte <ArrowRight size={16} /></>}
            </button>
          </form>
        )}

        {/* Step 4 — Success */}
        {currentStep === 3 && (
          <div className="animate-slide-up text-center py-8 space-y-6">
            <div className="w-20 h-20 rounded-full bg-success/10 flex items-center justify-center mx-auto">
              <CheckCircle size={44} className="text-success" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-text mb-2">
                Bienvenue, {formData.name.split(' ')[0]} !
              </h2>
              <p className="text-sm font-normal text-text-secondary max-w-[240px] mx-auto leading-relaxed">
                Votre compte OneHand est prêt. Commencez à épargner avec votre communauté dès aujourd'hui.
              </p>
            </div>
            <button
              onClick={() => {
                login({
                  id: 'new-user',
                  name: formData.name,
                  phone: formData.phone,
                  kycStatus: 'pending',
                  wallet: 0,
                  createdAt: new Date().toISOString()
                }, 'new-token')
                addNotification({
                  type: 'system',
                  title: 'Bienvenue sur OneHand !',
                  message: 'Votre compte a été créé. Commencez par rejoindre un groupe.'
                })
                navigate('/dashboard')
              }}
              className="btn btn-primary w-full"
            >
              Accéder à l'application <ArrowRight size={16} />
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
