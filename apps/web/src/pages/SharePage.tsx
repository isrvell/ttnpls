import { useNavigate } from 'react-router-dom'
import { ArrowLeft, Copy, Share2, MessageCircle, Send, MoreHorizontal } from 'lucide-react'

export default function SharePage() {
  const navigate = useNavigate()

  const handleCopy = () => {
    navigator.clipboard.writeText('https://onehand.bj/invite/mariam-2026')
    // In a real app, I'd show a toast here
  }

  return (
    <div className="animate-fade-in min-h-screen flex flex-col bg-primary">
      {/* Header */}
      <div className="pt-10 pb-6 px-4 text-white flex items-center gap-3">
        <button onClick={() => navigate(-1)} className="p-2 -ml-2">
          <ArrowLeft size={20} />
        </button>
        <h1 className="font-bold text-lg">Inviter des amis</h1>
      </div>

      <div className="flex-1 bg-white rounded-t-[32px] p-6 space-y-8 flex flex-col">
        {/* QR Code Section */}
        <div className="text-center space-y-4">
          <h2 className="text-xl font-bold text-text">Votre QR Code unique</h2>
          <div className="bg-white rounded-card border border-border p-6 w-56 h-56 mx-auto flex items-center justify-center relative overflow-hidden">
            {/* Simulated QR Code */}
            <div className="grid grid-cols-4 grid-rows-4 gap-1 w-full h-full opacity-80">
              {Array.from({ length: 16 }).map((_, i) => (
                <div key={i} className={`rounded-sm ${Math.random() > 0.5 ? 'bg-text' : 'bg-transparent'}`}></div>
              ))}
            </div>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-12 h-12 rounded-btn bg-white border border-border p-2">
                <div className="w-full h-full rounded-md bg-primary"></div>
              </div>
            </div>
          </div>
          <p className="text-xs font-medium text-text-muted max-w-[200px] mx-auto">
            Faites scanner ce code pour inviter instantanément un ami.
          </p>
        </div>

        {/* Share Actions */}
        <div className="space-y-4">
          <p className="text-[10px] font-bold uppercase tracking-widest text-center text-text-muted">Ou partagez via</p>

          <div className="grid grid-cols-3 gap-3">
            <button className="bg-white rounded-card border border-border p-4 flex flex-col items-center gap-2 hover:bg-gray-50 transition-colors">
              <div className="w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center">
                <MessageCircle size={20} />
              </div>
              <span className="text-[10px] font-bold text-text">WhatsApp</span>
            </button>
            <button className="bg-white rounded-card border border-border p-4 flex flex-col items-center gap-2 hover:bg-gray-50 transition-colors">
              <div className="w-10 h-10 rounded-full bg-primary/80 text-white flex items-center justify-center">
                <Send size={20} />
              </div>
              <span className="text-[10px] font-bold text-text">SMS</span>
            </button>
            <button className="bg-white rounded-card border border-border p-4 flex flex-col items-center gap-2 hover:bg-gray-50 transition-colors">
              <div className="w-10 h-10 rounded-full bg-gray-100 text-text-muted flex items-center justify-center">
                <MoreHorizontal size={20} />
              </div>
              <span className="text-[10px] font-bold text-text">Plus</span>
            </button>
          </div>
        </div>

        {/* Link Copy */}
        <div className="mt-auto space-y-4 pb-4">
          <div className="p-4 rounded-card border border-border bg-gray-50 flex items-center gap-3">
            <p className="flex-1 truncate text-xs font-bold text-text-muted">onehand.bj/invite/mariam-2026</p>
            <button onClick={handleCopy} className="btn btn-primary !py-2 !px-4 !text-[10px]">
              <Copy size={12} className="mr-1" /> Copier
            </button>
          </div>

          <button className="btn btn-outline w-full">
            <Share2 size={18} className="mr-2" /> Partage système
          </button>
        </div>
      </div>
    </div>
  )
}
