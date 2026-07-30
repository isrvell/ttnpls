import { useNavigate, useParams } from 'react-router-dom'
import { ArrowLeft, Download, Share2, CheckCircle2, ShieldCheck, Copy } from 'lucide-react'
import { formatFCFA } from '@/lib/utils'

export default function ReceiptPage() {
  const { id } = useParams()
  const navigate = useNavigate()

  const ref = id || 'FDP-2026-X89K2L'
  const date = '30 Avr 2026, 10:45'
  const amount = 50000
  const fee = 1250
  const total = amount + fee

  return (
    <div className="animate-fade-in min-h-screen bg-gray-50 pb-20">
      {/* Header */}
      <div className="pt-10 pb-6 px-4 bg-white border-b border-border flex items-center justify-between sticky top-0 z-20">
        <button onClick={() => navigate(-1)} className="p-2 -ml-2 text-primary">
          <ArrowLeft size={20} />
        </button>
        <h1 className="font-bold text-sm uppercase tracking-widest text-text">Reçu de paiement</h1>
        <button className="p-2 -mr-2 text-primary">
          <Share2 size={20} />
        </button>
      </div>

      <div className="p-4 flex flex-col items-center">
        {/* Receipt Visual */}
        <div className="w-full bg-white rounded-card overflow-hidden relative border border-border">
          {/* Top Notch decorative circles */}
          <div className="absolute top-1/2 -left-3 w-6 h-6 rounded-full bg-gray-50"></div>
          <div className="absolute top-1/2 -right-3 w-6 h-6 rounded-full bg-gray-50"></div>

          <div className="p-8 text-center border-b-2 border-dashed border-border pb-10">
            <div className="w-16 h-16 rounded-full bg-success/10 text-success flex items-center justify-center mx-auto mb-4">
              <CheckCircle2 size={40} />
            </div>
            <h2 className="text-2xl font-bold text-text mb-1">Paiement Réussi</h2>
            <p className="text-xs font-bold text-text-muted uppercase tracking-widest">{date}</p>
          </div>

          <div className="p-8 space-y-6 pt-10">
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-xs font-bold text-text-muted uppercase tracking-widest">Montant</span>
                <span className="text-sm font-bold text-text">{formatFCFA(amount)}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-xs font-bold text-text-muted uppercase tracking-widest">Frais OneHand (2.5%)</span>
                <span className="text-sm font-bold text-text">{formatFCFA(fee)}</span>
              </div>
              <div className="pt-4 border-t border-border flex justify-between items-center">
                <span className="text-sm font-bold text-text uppercase">Total débité</span>
                <span className="text-2xl font-bold text-primary">{formatFCFA(total)}</span>
              </div>
            </div>

            <div className="space-y-4 pt-6 border-t border-border">
              <div className="flex justify-between items-center">
                <span className="text-xs font-bold text-text-muted uppercase tracking-widest">Tontine</span>
                <span className="text-sm font-bold text-text">Amis de Cotonou</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-xs font-bold text-text-muted uppercase tracking-widest">Opérateur</span>
                <span className="text-sm font-bold text-text">MTN Mobile Money</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-xs font-bold text-text-muted uppercase tracking-widest">Référence</span>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-mono font-bold text-primary">{ref}</span>
                  <button className="p-1 text-text-muted active:text-primary">
                    <Copy size={12} />
                  </button>
                </div>
              </div>
            </div>

            <div className="mt-8 flex items-center justify-center gap-2 py-3 rounded-btn bg-success/10 text-success border border-success/20">
              <ShieldCheck size={16} />
              <span className="text-[10px] font-bold uppercase tracking-widest">Transactions Sécurisée par OneHand</span>
            </div>
          </div>
        </div>

        <div className="w-full mt-8 space-y-3">
          <button className="btn btn-primary w-full">
            <Download size={18} className="mr-2" /> Télécharger le Reçu
          </button>
          <button onClick={() => navigate('/dashboard')} className="btn btn-outline w-full text-xs font-bold uppercase tracking-widest">
            Retour à l'accueil
          </button>
        </div>
      </div>
    </div>
  )
}
