import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft, Search, Phone, MessageCircle, Mail, ChevronDown, ChevronUp, ExternalLink } from 'lucide-react'

const FAQS = [
  { q: 'Comment créer une tontine ?', a: 'Allez sur le tableau de bord, cliquez sur "Nouveau Groupe" et suivez les étapes de configuration.' },
  { q: 'Quels sont les frais de service ?', a: 'OneHand prélève une commission de 2,5% sur chaque cycle pour assurer la sécurité et le fonctionnement de la plateforme.' },
  { q: 'Est-ce légal au Bénin ?', a: 'Oui, OneHand digitalise une pratique ancestrale en respectant les normes de sécurité financière et la conformité KYC.' },
  { q: 'Comment retirer mon argent ?', a: 'L\'argent est automatiquement versé sur votre compte Mobile Money dès que c\'est votre tour de recevoir le pot.' },
]

export default function SupportPage() {
  const navigate = useNavigate()
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <div className="animate-fade-in pb-20">
      {/* Header */}
      <div className="pt-10 pb-16 px-4 text-white relative overflow-hidden bg-primary">
        <div className="relative z-10">
          <button onClick={() => navigate(-1)} className="p-2 -ml-2 mb-4">
            <ArrowLeft size={20} />
          </button>
          <h1 className="text-2xl font-bold tracking-tight">Aide & Support</h1>
          <p className="text-xs opacity-80 mt-1 font-medium">Nous sommes là pour vous accompagner 24h/7j.</p>
        </div>
      </div>

      <div className="px-4 -mt-10 relative z-20 space-y-6">
        {/* Search */}
        <div className="bg-white rounded-card border border-border p-2 flex items-center gap-2">
          <Search size={20} className="ml-2 text-text-muted" />
          <input
            type="text"
            placeholder="Rechercher une solution..."
            className="flex-1 bg-transparent outline-none py-3 text-sm font-medium text-text"
          />
        </div>

        {/* Quick Contact */}
        <div className="grid grid-cols-2 gap-3">
          <button className="bg-white rounded-card border border-border p-4 text-center space-y-2 hover:bg-gray-50 transition-colors">
            <div className="w-10 h-10 rounded-btn bg-primary/10 text-primary flex items-center justify-center mx-auto">
              <MessageCircle size={20} />
            </div>
            <p className="font-bold text-xs text-text">WhatsApp</p>
          </button>
          <button className="bg-white rounded-card border border-border p-4 text-center space-y-2 hover:bg-gray-50 transition-colors">
            <div className="w-10 h-10 rounded-btn bg-primary/10 text-primary flex items-center justify-center mx-auto">
              <Phone size={20} />
            </div>
            <p className="font-bold text-xs text-text">Appeler</p>
          </button>
        </div>

        {/* FAQ */}
        <div>
          <h3 className="font-bold text-sm mb-4 text-text">Questions fréquentes</h3>
          <div className="space-y-3">
            {FAQS.map((faq, i) => (
              <div key={i} className="bg-white rounded-card border border-border overflow-hidden">
                <button
                  onClick={() => setOpenIndex(openIndex === i ? null : i)}
                  className="w-full flex items-center justify-between p-4 text-left"
                >
                  <span className="text-xs font-bold pr-4 text-text">{faq.q}</span>
                  {openIndex === i ? <ChevronUp size={16} className="text-text-muted" /> : <ChevronDown size={16} className="text-text-muted" />}
                </button>
                {openIndex === i && (
                  <div className="px-4 pb-4 animate-fade-in">
                    <p className="text-[11px] font-medium leading-relaxed text-text-muted border-t pt-3 border-border">
                      {faq.a}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Documentation */}
        <div className="bg-white rounded-card border border-border p-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-btn bg-primary/10 flex items-center justify-center text-primary">
              <Mail size={20} />
            </div>
            <div>
              <p className="font-bold text-xs text-text">support@onehand.bj</p>
              <p className="text-[10px] font-medium text-text-muted">Écrivez-nous par email</p>
            </div>
          </div>
          <ExternalLink size={16} className="text-text-muted" />
        </div>
      </div>
    </div>
  )
}
