import { useNavigate } from 'react-router-dom'
import { useForm, Controller } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useState } from 'react'
import { useTontineStore } from '@/stores/tontineStore'
import { useAuthStore } from '@/stores/authStore'
import { useNotificationStore } from '@/stores/notificationStore'
import { generateId, formatFCFA } from '@/lib/utils'
import toast from 'react-hot-toast'
import { ArrowLeft, ArrowRight, Users, DollarSign, Calendar, Shuffle, Info } from 'lucide-react'
import type { Tontine } from '@/stores/tontineStore'

const schema = z.object({
  name: z.string().min(3, 'Nom requis (min. 3 caractères)').max(50),
  description: z.string().max(150).optional(),
  amount: z.coerce.number().min(1000, 'Minimum 1 000 FCFA').max(5000000),
  frequency: z.enum(['weekly', 'biweekly', 'monthly']),
  maxMembers: z.coerce.number().min(2, 'Minimum 2 membres').max(50),
  orderType: z.enum(['random', 'designated', 'bidding']),
})

type CreateForm = z.infer<typeof schema>

const FREQUENCY_OPTIONS = [
  { value: 'weekly',   label: 'Hebdomadaire', desc: 'Chaque semaine' },
  { value: 'biweekly', label: 'Bimensuel',    desc: 'Toutes les 2 semaines' },
  { value: 'monthly',  label: 'Mensuel',      desc: 'Chaque mois' },
]

const ORDER_OPTIONS = [
  { value: 'random',     label: 'Tirage au sort', desc: 'L\'ordre est tiré aléatoirement', icon: '🎲' },
  { value: 'designated', label: 'Désigné',         desc: 'L\'administrateur fixe l\'ordre',  icon: '📋' },
  { value: 'bidding',    label: 'Enchères',         desc: 'Les membres font des offres',      icon: '💡' },
]

export default function CreateTontinePage() {
  const navigate = useNavigate()
  const { addTontine } = useTontineStore()
  const { user } = useAuthStore()
  const { addNotification } = useNotificationStore()
  const [isLoading, setIsLoading] = useState(false)

  const { register, handleSubmit, watch, formState: { errors } } = useForm<CreateForm>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: '',
      description: '',
      amount: 20000,
      frequency: 'monthly',
      maxMembers: 6,
      orderType: 'random',
    },
  })

  const amount = watch('amount') || 0
  const maxMembers = watch('maxMembers') || 0
  const totalPool = amount * maxMembers

  const onSubmit = async (data: CreateForm) => {
    if (!user) return
    setIsLoading(true)
    await new Promise((r) => setTimeout(r, 1500))

    const newTontine: Tontine = {
      id: `tont-${generateId()}`,
      name: data.name,
      description: data.description,
      adminId: user.id,
      amount: data.amount,
      frequency: data.frequency as any,
      maxMembers: data.maxMembers,
      currentMembers: 1,
      orderType: data.orderType as any,
      status: 'draft',
      startDate: new Date().toISOString(),
      currentCycle: 0,
      totalCycles: data.maxMembers,
      members: [{
        id: generateId(),
        userId: user.id,
        name: user.name,
        phone: user.phone,
        position: 1,
        hasReceived: false,
        contributionStatus: 'pending',
      }],
      cycles: [],
      createdAt: new Date().toISOString(),
      totalCollected: 0,
      progressPercent: 0,
    }

    addTontine(newTontine)
    addNotification({
      type: 'group',
      title: 'Tontine créée',
      message: `Votre groupe "${newTontine.name}" est prêt. Invitez des membres !`
    })
    setIsLoading(false)
    toast.success('Tontine créée avec succès !')
    navigate(`/tontines/${newTontine.id}`)
  }

  return (
    <div className="min-h-screen bg-white flex flex-col max-w-md mx-auto animate-fade-in border-x border-border">
      {/* Header */}
      <div className="bg-primary px-4 pt-10 pb-8 text-white relative overflow-hidden rounded-b-3xl">
        <button onClick={() => navigate(-1)} className="w-10 h-10 rounded-btn bg-white/10 flex items-center justify-center mb-6 relative hover:scale-105 active:scale-95 transition-all">
          <ArrowLeft size={20} />
        </button>
        <h1 className="text-3xl font-bold relative tracking-tight">Creer une tontine</h1>
        <p className="opacity-70 text-sm relative mt-1 font-medium">Configurez votre epargne collective en 2 minutes.</p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="flex-1 px-4 py-5 space-y-5">

        {/* Preview card */}
        {amount > 0 && maxMembers > 1 && (
          <div className="bg-primary text-white p-5 rounded-card animate-slide-up relative overflow-hidden mt-2 mb-6">
            <p className="opacity-60 text-[10px] font-bold uppercase tracking-[0.2em] mb-2">Cagnotte Totale</p>
            <p className="text-4xl font-bold tracking-tight">{formatFCFA(totalPool)}</p>
            <p className="opacity-80 text-xs mt-2 font-semibold">{maxMembers} membres x {formatFCFA(amount)}</p>
          </div>
        )}

        {/* Name */}
        <div>
          <label className="label">Nom de la tontine *</label>
          <input {...register('name')} placeholder="Ex: Tontine des Amis, Épargne de Mars..." className="input" />
          {errors.name && <p className="text-error font-bold text-xs mt-1">{errors.name.message}</p>}
        </div>

        {/* Description */}
        <div>
          <label className="label">Description <span className="text-text-muted font-normal">(optionnel)</span></label>
          <textarea {...register('description')} rows={2} placeholder="Décrivez le but de cette tontine..." className="input resize-none" />
        </div>

        {/* Amount */}
        <div>
          <label className="label flex items-center gap-1.5 font-semibold mb-2">
            <DollarSign size={16} className="text-primary" />
            Mise par cycle (FCFA) *
          </label>
          <input {...register('amount')} type="number" placeholder="20000" className="input text-lg font-bold" />
          {errors.amount && <p className="text-error font-bold text-xs mt-2">{errors.amount.message}</p>}
          <p className="text-xs text-text-muted font-semibold mt-2 flex items-center gap-1">
            <Info size={12} /> Frais de plateforme : {formatFCFA(Math.round((amount || 0) * 0.025))} (2,5%)
          </p>
        </div>

        {/* Max Members */}
        <div>
          <label className="label flex items-center gap-1.5">
            <Users size={14} className="text-primary" />
            Nombre de membres *
          </label>
          <input {...register('maxMembers')} type="number" min={2} max={50} className="input" />
          {errors.maxMembers && <p className="text-error font-bold text-xs mt-1">{errors.maxMembers.message}</p>}
        </div>

        {/* Frequency */}
        <div>
          <label className="label flex items-center gap-1.5 font-semibold mb-3">
            <Calendar size={16} className="text-primary" />
            Frequence de cotisation *
          </label>
          <div className="grid grid-cols-3 gap-3">
            {FREQUENCY_OPTIONS.map((opt) => (
              <label key={opt.value} className="cursor-pointer">
                <input {...register('frequency')} type="radio" value={opt.value} className="sr-only peer" />
                <div className="border-2 border-border rounded-card p-4 text-center
                                peer-checked:border-primary peer-checked:bg-primary peer-checked:text-white
                                hover:border-primary transition-all bg-white">
                  <p className="font-bold text-xs uppercase tracking-wider mb-1">{opt.label}</p>
                  <p className="opacity-60 text-[10px] font-semibold">{opt.desc}</p>
                </div>
              </label>
            ))}
          </div>
        </div>

        {/* Order Type */}
        <div>
          <label className="label flex items-center gap-1.5 font-semibold mb-3">
            <Shuffle size={16} className="text-primary" />
            Ordre des beneficiaires *
          </label>
          <div className="space-y-3">
            {ORDER_OPTIONS.map((opt) => (
              <label key={opt.value} className="cursor-pointer flex items-center gap-4
                                                border-2 border-border rounded-card p-4
                                                hover:border-primary transition-all bg-white
                                                has-[:checked]:border-primary has-[:checked]:bg-primary has-[:checked]:text-white group">
                <input {...register('orderType')} type="radio" value={opt.value} className="sr-only" />
                <span className="text-3xl opacity-80 group-has-[:checked]:opacity-100 transition-opacity">{opt.icon}</span>
                <div className="flex-1">
                  <p className="font-bold text-sm mb-0.5">{opt.label}</p>
                  <p className="text-[10px] font-semibold opacity-60 uppercase tracking-wide">{opt.desc}</p>
                </div>
              </label>
            ))}
          </div>
        </div>

        <div className="flex items-start gap-3 bg-white rounded-card p-4 border border-border">
          <Info size={16} className="text-primary flex-shrink-0 mt-0.5" />
          <p className="text-xs font-medium leading-relaxed text-text-muted">
            En creant cette tontine, vous en devenez l'administrateur. Vous pourrez inviter des membres apres la creation.
          </p>
        </div>

        <button type="submit" className="btn btn-primary w-full" disabled={isLoading}>
          {isLoading ? (
            <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
          ) : (
            <>Creer la tontine <ArrowRight size={18} /></>
          )}
        </button>

        <div className="h-4" />
      </form>
    </div>
  )
}
