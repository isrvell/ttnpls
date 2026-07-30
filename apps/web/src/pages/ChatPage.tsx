import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { ArrowLeft, Send, Paperclip, MoreVertical, Image as ImageIcon } from 'lucide-react'
import { useAuthStore } from '@/stores/authStore'
import { useTontineStore } from '@/stores/tontineStore'

const MOCK_MESSAGES = [
  { id: 1, sender: 'Mariam D.', text: 'Salut tout le monde ! J\'ai bien reçu mon pot du mois. Merci !', time: '09:20', isMe: false },
  { id: 2, sender: 'Koffi A.', text: 'Félicitations Mariam ! On attend le tour de Jean maintenant.', time: '09:25', isMe: false },
  { id: 3, sender: 'Moi', text: 'Super ! Je viens de faire mon dépôt pour le cycle suivant.', time: '10:05', isMe: true },
  { id: 4, sender: 'Moi', text: '', image: 'https://images.unsplash.com/photo-1554224155-169641357599?auto=format&fit=crop&q=80&w=400', time: '10:06', isMe: true },
  { id: 5, sender: 'Admin', text: 'Reçu ! Merci pour le justificatif.', time: '10:10', isMe: false },
]

export default function ChatPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { user } = useAuthStore()
  const { tontines } = useTontineStore()

  const tontine = tontines.find(t => t.id === id)
  const [messages, setMessages] = useState(MOCK_MESSAGES)
  const [msg, setMsg] = useState('')

  const handleSend = () => {
    if (!msg.trim()) return
    const newMsg = {
      id: messages.length + 1,
      sender: user?.name || 'Moi',
      text: msg,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      isMe: true
    }
    setMessages([...messages, newMsg])
    setMsg('')
  }

  return (
    <div className="flex flex-col h-screen bg-white">
      {/* Header */}
      <div className="pt-10 pb-4 px-4 flex items-center gap-3 text-white sticky top-0 z-20 bg-primary">
        <button onClick={() => navigate(-1)} className="p-2 -ml-2">
          <ArrowLeft size={20} />
        </button>
        <div className="flex-1 min-w-0">
          <h1 className="font-bold text-sm truncate">{tontine?.name || 'Groupe de Discussion'}</h1>
          <p className="text-[10px] opacity-70 font-semibold uppercase tracking-widest">{tontine?.currentMembers || 12} Membres - En ligne</p>
        </div>
        <button className="p-2">
          <MoreVertical size={20} />
        </button>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        <div className="text-center py-2">
          <span className="px-3 py-1 rounded-full bg-disabled border border-border text-[10px] font-semibold text-text-muted uppercase tracking-widest">
            Aujourd'hui
          </span>
        </div>

        {messages.map((m) => (
          <div key={m.id} className={`flex flex-col ${m.isMe ? 'items-end' : 'items-start'}`}>
            {!m.isMe && <p className="text-[10px] font-bold mb-1 ml-2 uppercase tracking-wider text-text-muted">{m.sender}</p>}
            <div
              className={`max-w-[80%] rounded-card p-3 ${
                m.isMe
                  ? 'bg-primary text-white rounded-tr-none'
                  : 'bg-white border border-border rounded-tl-none'
              }`}
            >
              {m.image ? (
                <img src={m.image} alt="Receipt" className="rounded-btn mb-1 w-full" />
              ) : (
                <p className="text-sm font-medium leading-relaxed">{m.text}</p>
              )}
              <p className={`text-[9px] mt-1 font-semibold opacity-60 ${m.isMe ? 'text-right' : ''}`}>{m.time}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Input */}
      <div className="p-4 safe-bottom">
        <div className="rounded-card border border-border bg-white p-2 flex items-center gap-2">
          <button className="p-2 text-primary opacity-70">
            <Paperclip size={20} />
          </button>
          <input
            type="text"
            value={msg}
            onChange={(e) => setMsg(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Tapez votre message..."
            className="flex-1 bg-transparent outline-none text-sm font-medium py-2 text-text"
          />
          <button
            onClick={handleSend}
            className="w-10 h-10 rounded-btn flex items-center justify-center text-white bg-primary transition-all active:scale-90"
          >
            <Send size={18} />
          </button>
        </div>
      </div>
    </div>
  )
}
