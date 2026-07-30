import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useTontineStore } from '@/stores/tontineStore'
import { MOCK_TONTINES } from '@/lib/mockData'
import { ArrowLeft, Copy, Share2, Users, CheckCircle2 } from 'lucide-react'
import { useNotificationStore } from '@/stores/notificationStore'

export default function InvitePage() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { tontines } = useTontineStore()
  const { addNotification } = useNotificationStore()

  const [copied, setCopied] = useState(false)
  const tontine = tontines.find(t => t.id === id) || MOCK_TONTINES.find(t => t.id === id)

  if (!tontine) return null

  const inviteLink = `https://tontine.app/j/${tontine.id.slice(-4)}-92x8`

  const handleCopy = () => {
    navigator.clipboard?.writeText(inviteLink)
    setCopied(true)
    addNotification({
      type: 'system',
      title: 'Lien copié',
      message: 'Le lien d\'invitation a été copié dans votre presse-papiers.'
    })
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="min-h-screen bg-white flex flex-col max-w-md mx-auto animate-fade-in relative border-x border-border pb-20">
      {/* Header */}
      <div className="bg-primary px-4 pt-8 pb-6 text-white relative overflow-hidden">
        <button onClick={() => navigate(-1)} className="w-9 h-9 rounded-btn bg-white/20 flex items-center justify-center mb-4 active:scale-95 transition-transform">
          <ArrowLeft size={18} />
        </button>
        <h1 className="text-2xl font-bold relative">Invite Members</h1>
        <p className="text-sm font-medium opacity-80 relative">{tontine.name}</p>
      </div>

      <div className="p-4 space-y-4">
        <div className="bg-white rounded-card border border-border p-6 text-center animate-slide-up">
          <p className="font-bold text-text text-sm mb-1">{tontine.name}</p>
          <p className="text-[11px] text-text-muted font-medium mb-6">
            Share the link or ask members to scan the code below to join the cycle.
          </p>

          {/* QR Code Placeholder */}
          <div className="inline-block border border-border rounded-card p-5 mb-4">
            <p className="text-[9px] font-bold text-text-muted uppercase tracking-widest mb-3">Group Code</p>
            <div className="w-40 h-40 bg-gray-100 rounded-btn flex items-center justify-center relative overflow-hidden">
               {/* Minimal SVG for QR Pattern */}
               <svg width="120" height="120" viewBox="0 0 100 100" className="opacity-80">
                {[0, 20, 40, 60, 80].map(x => [0, 20, 40, 60, 80].map(y => (
                  Math.random() > 0.4 ? <rect key={`${x}${y}`} x={x + 2} y={y + 2} width={16} height={16} fill="#1E293B" /> : null
                ))).flat()}
              </svg>
            </div>
            <p className="text-[10px] font-bold text-text-muted mt-4 uppercase tracking-widest">
              GROUP {tontine.id.toUpperCase()}
            </p>
          </div>

          <div className="flex items-center justify-center gap-2 text-primary font-bold text-[11px] uppercase tracking-widest mb-6">
            <span className="text-lg">🤳</span> Scan to join
          </div>

          {/* Copy Link Section */}
          <div className="space-y-2 text-left">
            <p className="text-[9px] font-bold text-text-muted uppercase tracking-widest ml-1">Join Link</p>
            <div className="flex gap-2">
              <div className="flex-1 bg-gray-50 rounded-btn px-4 py-3 text-[11px] font-mono text-text-muted truncate border border-border">
                {inviteLink}
              </div>
              <button
                onClick={handleCopy}
                className="w-12 rounded-btn flex items-center justify-center transition-all bg-primary text-white"
              >
                {copied ? <CheckCircle2 size={18} /> : <Copy size={18} />}
              </button>
            </div>
          </div>
        </div>

        <div className="space-y-3 pt-2">
          <button className="w-full bg-success text-white p-4 rounded-btn font-bold text-sm uppercase tracking-widest active:scale-95 transition-transform flex items-center justify-center gap-3">
            <span className="text-xl">💬</span> Share via WhatsApp
          </button>

          <button className="btn btn-outline w-full flex items-center justify-center gap-3 text-xs font-bold uppercase tracking-widest">
            <Share2 size={16} /> Send SMS Invite
          </button>
        </div>
      </div>
    </div>
  )
}
