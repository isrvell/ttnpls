import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useTontineStore } from '@/stores/tontineStore'
import { formatFCFA } from '@/lib/utils'
import { ArrowRight, CreditCard, Smartphone } from 'lucide-react'

const OPERATORS = [
  { id: 'mtn', name: 'MTN Mobile Money', fee: '1%', color: '#FFCC00', textColor: '#000' },
  { id: 'moov', name: 'Moov Money', fee: '1%', color: '#0066CC', textColor: '#fff' },
  { id: 'celtiis', name: 'Celtiis Cash', fee: '1%', color: '#E30613', textColor: '#fff' },
]

export default function ContribuerPage() {
  const navigate = useNavigate()
  const { tontines } = useTontineStore()
  const [selectedGroup, setSelectedGroup] = useState(tontines[0]?.id || '')
  const [selectedOp, setSelectedOp] = useState('')
  const [phone, setPhone] = useState('')

  const group = tontines.find(t => t.id === selectedGroup)

  return (
    <div className="p-4 space-y-5 animate-fade-in pb-20">
      {/* Header */}
      <div>
        <h1 className="font-bold text-lg text-text">Contribuer</h1>
        <p className="text-[10px] font-bold uppercase tracking-wider text-text-muted">
          Effectuez un paiement rapide
        </p>
      </div>

      {/* Group selector */}
      <div className="bg-white rounded-card border border-border p-4">
        <p className="text-[10px] font-bold uppercase tracking-widest mb-3 text-text-muted">
          Groupe sélectionné
        </p>
        <div className="space-y-2">
          {tontines.map(t => (
            <button
              key={t.id}
              onClick={() => setSelectedGroup(t.id)}
              className={`w-full flex items-center justify-between p-3 rounded-btn transition-all border-2 ${
                selectedGroup === t.id ? 'border-primary bg-primary/5' : 'border-transparent bg-gray-50'
              }`}
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-btn flex items-center justify-center text-xs font-bold bg-primary/10 text-primary">
                  {t.name.split(' ').map(w => w[0]).join('')}
                </div>
                <div className="text-left">
                  <p className="font-bold text-sm text-text">{t.name}</p>
                  <p className="text-[11px] text-text-muted">
                    {t.status === 'active' ? '● En cours' : t.status}
                  </p>
                </div>
              </div>
              <span className="font-bold text-sm text-primary">
                {formatFCFA(t.amount)}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Amount */}
      {group && (
        <div className="bg-white rounded-card border border-border p-5 text-center">
          <p className="text-[10px] font-bold uppercase tracking-widest mb-2 text-text-muted">Montant à payer</p>
          <p className="text-3xl font-bold text-text">{formatFCFA(group.amount)}</p>
          <p className="text-xs font-medium mt-1 text-text-muted">FCFA</p>
        </div>
      )}

      {/* Payment method */}
      <div>
        <p className="font-bold text-sm mb-3 text-text">Sélectionnez le moyen de paiement</p>
        <div className="space-y-2">
          {OPERATORS.map(op => (
            <button
              key={op.id}
              onClick={() => setSelectedOp(op.id)}
              className={`w-full flex items-center justify-between p-4 rounded-card transition-all bg-white border-2 ${
                selectedOp === op.id ? 'border-primary' : 'border-border'
              }`}
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-btn flex items-center justify-center font-bold text-xs" style={{ background: op.color, color: op.textColor }}>
                  {op.id === 'wave' ? '~' : op.id.toUpperCase().slice(0, 4)}
                </div>
                <div className="text-left">
                  <p className="font-bold text-sm text-text">{op.name}</p>
                  <p className="text-[11px] text-text-muted">Frais: {op.fee}</p>
                </div>
              </div>
              <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                selectedOp === op.id ? 'border-primary' : 'border-border'
              }`}>
                {selectedOp === op.id && <div className="w-2.5 h-2.5 rounded-full bg-primary" />}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Phone input */}
      <div>
        <p className="text-[10px] font-bold uppercase tracking-widest mb-2 ml-1 text-text-muted">
          Numéro de téléphone Mobile Money
        </p>
        <div className="flex gap-2">
          <div className="rounded-btn px-4 py-3 text-sm font-bold flex items-center bg-gray-50 border border-border text-text">
            +229
          </div>
          <input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="00 00 00 00 00"
            className="input flex-1"
          />
        </div>
      </div>

      {/* Submit */}
      <button
        className="btn btn-primary w-full"
        onClick={() => group && navigate(`/payment/${group.id}`)}
      >
        <CreditCard size={18} /> Confirmer le Paiement
      </button>
    </div>
  )
}
