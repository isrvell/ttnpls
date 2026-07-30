import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuthStore } from '@/stores/authStore'
import { MOCK_USER } from '@/lib/mockData'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Phone, Lock, Eye, EyeOff, ArrowRight, Shield, ArrowLeft } from 'lucide-react'

const otpSchema = z.object({
  otp: z.string().length(6, 'Code à 6 chiffres').regex(/^\d+$/, 'Chiffres uniquement'),
})
type OtpForm = z.infer<typeof otpSchema>
type Step = 'phone' | 'otp' | 'pin'

const STEP_INFO: Record<Step, { label: string; desc: string }> = {
  phone: { label: 'Téléphone', desc: 'Entrez votre numéro pour vous connecter' },
  otp:   { label: 'Vérification', desc: 'Confirmez votre identité' },
  pin:   { label: 'Code PIN', desc: 'Entrez votre code PIN sécurisé' },
}

export default function LoginPage() {
  const navigate = useNavigate()
  const { login } = useAuthStore()
  const [step, setStep] = useState<Step>('phone')
  const [phone, setPhone] = useState('')
  const [showPin, setShowPin] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  const phoneForm = useForm<{ phone: string }>({ defaultValues: { phone: '' } })
  const otpForm = useForm<OtpForm>({ resolver: zodResolver(otpSchema), defaultValues: { otp: '' } })
  const pinForm = useForm<{ pin: string }>({ defaultValues: { pin: '' } })

  const onPhoneSubmit = async (data: { phone: string }) => {
    setIsLoading(true)
    await new Promise((r) => setTimeout(r, 1000))
    setPhone(data.phone)
    setIsLoading(false)
    setStep('otp')
  }

  const onOtpSubmit = async (data: OtpForm) => {
    setIsLoading(true)
    await new Promise((r) => setTimeout(r, 800))
    setIsLoading(false)
    setStep('pin')
  }

  const onPinSubmit = async (data: { pin: string }) => {
    setIsLoading(true)
    await new Promise((r) => setTimeout(r, 800))
    login(MOCK_USER, 'mock-token-xxx')
    setIsLoading(false)
    navigate('/dashboard')
  }

  const info = STEP_INFO[step]
  const stepIndex = ['phone', 'otp', 'pin'].indexOf(step)

  const goBack = () => {
    if (step === 'otp') setStep('phone')
    else if (step === 'pin') setStep('otp')
    else navigate(-1)
  }

  return (
    <div className="min-h-[100dvh] flex flex-col max-w-md mx-auto bg-white">
      {/* Header */}
      <div className="pt-12 pb-10 px-6 bg-primary text-white">
        <div className="flex items-center gap-3 mb-6">
          <button
            onClick={goBack}
            className="w-10 h-10 rounded-btn bg-white/10 flex items-center justify-center active:bg-white/20 transition-colors"
          >
            <ArrowLeft size={18} />
          </button>
          <div>
            <h1 className="text-xl font-bold">Bon retour !</h1>
            <p className="text-white/50 text-[10px] font-medium uppercase tracking-widest mt-0.5">
              {info.label}
            </p>
          </div>
        </div>

        {/* Progress */}
        <div className="flex gap-2">
          {(['phone', 'otp', 'pin'] as Step[]).map((s, i) => (
            <div
              key={s}
              className="h-1 flex-1 rounded-full transition-all duration-300"
              style={{ background: i <= stepIndex ? '#ffcb18' : 'rgba(255,255,255,0.15)' }}
            />
          ))}
        </div>
      </div>

      <div className="flex-1 px-6 py-8">
        {/* Step icon */}
        <div className="flex items-center gap-3 mb-6 animate-fade-in" key={`info-${step}`}>
          <div className="w-10 h-10 rounded-btn bg-primary/5 flex items-center justify-center">
            {step === 'phone' && <Phone size={20} strokeWidth={1.6} className="text-primary" />}
            {step === 'otp' && <Shield size={20} strokeWidth={1.6} className="text-primary" />}
            {step === 'pin' && <Lock size={20} strokeWidth={1.6} className="text-primary" />}
          </div>
          <p className="text-sm font-normal text-text-secondary">{info.desc}</p>
        </div>

        {/* Step 1 — Phone */}
        {step === 'phone' && (
          <form onSubmit={phoneForm.handleSubmit(onPhoneSubmit)} className="animate-slide-up space-y-5">
            <div className="space-y-2">
              <label className="text-xs font-medium text-text-muted">Numéro de téléphone</label>
              <div className="flex gap-2">
                <div className="input !w-auto flex items-center px-3 text-sm font-medium">
                  🇧🇯 +229
                </div>
                <input
                  {...phoneForm.register('phone', { required: true })}
                  type="tel"
                  placeholder="97 12 34 56"
                  className="input flex-1"
                  autoFocus
                />
              </div>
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

            <p className="text-center text-xs font-normal text-text-muted">
              Pas encore de compte ?{' '}
              <button type="button" onClick={() => navigate('/register')} className="font-semibold text-primary">
                Créer un compte
              </button>
            </p>
          </form>
        )}

        {/* Step 2 — OTP */}
        {step === 'otp' && (
          <form onSubmit={otpForm.handleSubmit(onOtpSubmit)} className="animate-slide-up space-y-5">
            <div className="text-center mb-1">
              <p className="text-sm font-normal text-text flex items-center justify-center gap-2">
                +229 {phone}
                <button type="button" onClick={() => setStep('phone')} className="text-xs font-semibold text-primary">
                  Modifier
                </button>
              </p>
            </div>

            <input
              {...otpForm.register('otp')}
              type="number"
              placeholder="000000"
              className="input text-center !text-2xl font-bold tracking-[0.25em] !h-16"
              autoFocus
            />

            <div className="text-center space-y-2">
              <button type="button" className="text-xs font-medium text-text-muted hover:text-primary transition-colors">
                Renvoyer le code
              </button>
              <div className="rounded-btn p-2.5 bg-gray-50">
                <p className="text-[10px] font-medium text-text-muted">Mode Prototype — Entrez 6 chiffres</p>
              </div>
            </div>

            <button type="submit" className="btn btn-primary w-full" disabled={isLoading}>
              {isLoading ? <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : <>Vérifier <ArrowRight size={16} /></>}
            </button>
          </form>
        )}

        {/* Step 3 — PIN */}
        {step === 'pin' && (
          <form onSubmit={pinForm.handleSubmit(onPinSubmit)} className="animate-slide-up space-y-5">
            <div className="text-center mb-2">
              <div className="w-14 h-14 rounded-card bg-primary/5 flex items-center justify-center mx-auto mb-4">
                <Lock size={28} strokeWidth={1.4} className="text-primary" />
              </div>
            </div>

            <div className="relative">
              <input
                {...pinForm.register('pin', { required: true })}
                type={showPin ? 'number' : 'password'}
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

            <button type="submit" className="btn btn-primary w-full" disabled={isLoading}>
              {isLoading ? <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : <>Se connecter <ArrowRight size={16} /></>}
            </button>

            <p className="text-center">
              <button type="button" className="text-xs font-medium text-text-muted hover:text-primary transition-colors">
                PIN oublié ?
              </button>
            </p>
          </form>
        )}
      </div>
    </div>
  )
}
