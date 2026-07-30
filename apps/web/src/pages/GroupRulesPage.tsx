import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { ArrowLeft, Pencil } from 'lucide-react'
import { useTontineStore } from '@/stores/tontineStore'
import { useAuthStore } from '@/stores/authStore'
import { formatFCFA } from '@/lib/utils'
import toast from 'react-hot-toast'

interface GroupRule {
  id: string
  label: string
  value: string
  field: string
  type: 'text' | 'number' | 'select'
  options?: string[]
}

export default function GroupRulesPage() {
  const navigate = useNavigate()
  const { tontineId } = useParams<{ tontineId: string }>()
  const { tontines, updateTontine } = useTontineStore()
  const { user } = useAuthStore()

  const tontine = tontines.find((t) => t.id === tontineId)
  const isAdmin = tontine?.adminId === user?.id

  const [isEditing, setIsEditing] = useState(false)

  const frequencyLabels: Record<string, string> = {
    weekly: 'Hebdomadaire',
    biweekly: 'Bimensuel',
    monthly: 'Mensuel',
  }

  const orderTypeLabels: Record<string, string> = {
    random: 'Aléatoire',
    designated: 'Désigné',
    bidding: 'Enchères',
  }

  const [rules, setRules] = useState<GroupRule[]>([
    {
      id: 'amount',
      label: 'Montant de la contribution',
      value: tontine ? String(tontine.amount) : '10000',
      field: 'amount',
      type: 'number',
    },
    {
      id: 'frequency',
      label: 'Fréquence des paiements',
      value: tontine?.frequency || 'monthly',
      field: 'frequency',
      type: 'select',
      options: ['weekly', 'biweekly', 'monthly'],
    },
    {
      id: 'penalty',
      label: 'Pénalité de retard (% par jour)',
      value: '2',
      field: 'penalty',
      type: 'number',
    },
    {
      id: 'maxMembers',
      label: 'Nombre maximum de membres',
      value: tontine ? String(tontine.maxMembers) : '10',
      field: 'maxMembers',
      type: 'number',
    },
    {
      id: 'orderType',
      label: 'Méthode de tirage',
      value: tontine?.orderType || 'random',
      field: 'orderType',
      type: 'select',
      options: ['random', 'designated', 'bidding'],
    },
    {
      id: 'exclusionRule',
      label: 'Règle en cas de non-paiement',
      value: '3',
      field: 'exclusionRule',
      type: 'number',
    },
  ])

  const getDisplayValue = (rule: GroupRule): string => {
    if (rule.id === 'amount') return formatFCFA(Number(rule.value))
    if (rule.id === 'frequency') return frequencyLabels[rule.value] || rule.value
    if (rule.id === 'orderType') return orderTypeLabels[rule.value] || rule.value
    if (rule.id === 'penalty') return `${rule.value}% par jour`
    if (rule.id === 'maxMembers') return `${rule.value} membres`
    if (rule.id === 'exclusionRule') return `Exclusion après ${rule.value} retards`
    return rule.value
  }

  const handleRuleChange = (id: string, newValue: string) => {
    setRules((prev) =>
      prev.map((r) => (r.id === id ? { ...r, value: newValue } : r))
    )
  }

  const handleSave = () => {
    if (tontineId && tontine) {
      const amountRule = rules.find((r) => r.id === 'amount')
      const frequencyRule = rules.find((r) => r.id === 'frequency')
      const maxMembersRule = rules.find((r) => r.id === 'maxMembers')
      const orderTypeRule = rules.find((r) => r.id === 'orderType')

      updateTontine(tontineId, {
        amount: Number(amountRule?.value) || tontine.amount,
        frequency: (frequencyRule?.value as any) || tontine.frequency,
        maxMembers: Number(maxMembersRule?.value) || tontine.maxMembers,
        orderType: (orderTypeRule?.value as any) || tontine.orderType,
      })
    }
    setIsEditing(false)
    toast.success('Règlement mis à jour')
  }

  return (
    <div className="animate-fade-in pb-20">
      {/* Header */}
      <div className="pt-10 pb-16 px-4 text-white relative overflow-hidden bg-primary">
        <div className="relative z-10">
          <div className="flex items-center justify-between mb-4">
            <button onClick={() => navigate(-1)} className="p-2 -ml-2">
              <ArrowLeft size={20} />
            </button>
            {isAdmin && !isEditing && (
              <button
                onClick={() => setIsEditing(true)}
                className="p-2 -mr-2 flex items-center gap-1.5 text-xs font-medium"
              >
                <Pencil size={14} />
                Modifier
              </button>
            )}
          </div>
          <h1 className="text-2xl font-bold tracking-tight">Règlement du Groupe</h1>
          <p className="text-xs opacity-80 mt-1 font-medium">
            {tontine?.name || 'Règles de la tontine'}
          </p>
        </div>
      </div>

      <div className="px-4 -mt-10 relative z-20 space-y-3">
        {rules.map((rule) => (
          <div
            key={rule.id}
            className="bg-white rounded-card border border-border p-4"
          >
            <p className="text-[10px] font-bold uppercase tracking-widest text-text-muted mb-1.5">
              {rule.label}
            </p>
            {isEditing ? (
              rule.type === 'select' ? (
                <select
                  value={rule.value}
                  onChange={(e) => handleRuleChange(rule.id, e.target.value)}
                  className="input w-full text-sm"
                >
                  {rule.options?.map((opt) => (
                    <option key={opt} value={opt}>
                      {rule.id === 'frequency'
                        ? frequencyLabels[opt]
                        : rule.id === 'orderType'
                        ? orderTypeLabels[opt]
                        : opt}
                    </option>
                  ))}
                </select>
              ) : (
                <input
                  type={rule.type}
                  value={rule.value}
                  onChange={(e) => handleRuleChange(rule.id, e.target.value)}
                  className="input w-full text-sm"
                />
              )
            ) : (
              <p className="font-semibold text-sm text-text">
                {getDisplayValue(rule)}
              </p>
            )}
          </div>
        ))}

        {isEditing && (
          <div className="flex gap-3 pt-2">
            <button
              onClick={() => setIsEditing(false)}
              className="btn btn-outline flex-1"
            >
              Annuler
            </button>
            <button onClick={handleSave} className="btn btn-primary flex-1">
              Sauvegarder
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
