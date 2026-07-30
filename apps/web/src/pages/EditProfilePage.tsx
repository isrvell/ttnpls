import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuthStore } from '@/stores/authStore'
import { useNotificationStore } from '@/stores/notificationStore'
import { ArrowLeft, Camera, User, Phone, Mail, MapPin, Save } from 'lucide-react'
import toast from 'react-hot-toast'

export default function EditProfilePage() {
  const { user, updateUser } = useAuthStore()
  const { addNotification } = useNotificationStore()
  const navigate = useNavigate()

  const [name, setName] = useState(user?.name || '')
  const [email, setEmail] = useState('mariam.d@email.bj')
  const [location, setLocation] = useState('Cotonou, Bénin')
  const [isLoading, setIsLoading] = useState(false)

  const handleSave = async () => {
    setIsLoading(true)
    await new Promise(r => setTimeout(r, 1000))
    updateUser({ name })
    addNotification({
      type: 'system',
      title: 'Profil mis à jour',
      message: 'Vos modifications ont été enregistrées avec succès.'
    })
    setIsLoading(false)
    toast.success('Profil mis à jour !')
    navigate('/profil')
  }

  return (
    <div className="animate-fade-in pb-20">
      {/* Header */}
      <div className="pt-10 pb-16 px-4 bg-primary text-white relative overflow-hidden">
        <div className="relative z-10">
          <button onClick={() => navigate(-1)} className="p-2 -ml-2 mb-4">
            <ArrowLeft size={20} />
          </button>
          <h1 className="text-2xl font-bold tracking-tight">Modifier le profil</h1>
        </div>
      </div>

      <div className="px-4 -mt-10 relative z-20">
        {/* Avatar Edit */}
        <div className="flex flex-col items-center mb-8">
          <div className="relative">
            <div className="w-28 h-28 rounded-full bg-white p-1 border border-border">
              <div className="w-full h-full rounded-full bg-primary/10 flex items-center justify-center text-3xl font-bold text-primary">
                {name.split(' ').map(n => n[0]).join('')}
              </div>
            </div>
            <button className="absolute bottom-1 right-1 w-9 h-9 rounded-full bg-primary text-white flex items-center justify-center border-2 border-white active:scale-90 transition-transform">
              <Camera size={16} />
            </button>
          </div>
        </div>

        {/* Form */}
        <div className="space-y-4">
          <div className="space-y-2">
            <label className="text-[10px] font-bold uppercase tracking-widest ml-1 text-text-muted">Nom Complet</label>
            <div className="rounded-card border border-border bg-white p-1 flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                <User size={18} />
              </div>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="flex-1 bg-transparent outline-none text-sm font-semibold py-3 text-text"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-bold uppercase tracking-widest ml-1 text-text-muted">Numéro de téléphone</label>
            <div className="rounded-card border border-border bg-disabled p-1 flex items-center gap-3 opacity-60">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                <Phone size={18} />
              </div>
              <input
                type="text"
                value={user?.phone}
                disabled
                className="flex-1 bg-transparent outline-none text-sm font-semibold py-3 text-text"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-bold uppercase tracking-widest ml-1 text-text-muted">Adresse Email</label>
            <div className="rounded-card border border-border bg-white p-1 flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                <Mail size={18} />
              </div>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1 bg-transparent outline-none text-sm font-semibold py-3 text-text"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-bold uppercase tracking-widest ml-1 text-text-muted">Localisation</label>
            <div className="rounded-card border border-border bg-white p-1 flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                <MapPin size={18} />
              </div>
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="flex-1 bg-transparent outline-none text-sm font-semibold py-3 text-text"
              />
            </div>
          </div>
        </div>

        <div className="mt-10">
          <button
            onClick={handleSave}
            disabled={isLoading}
            className="btn btn-primary w-full"
          >
            {isLoading ? (
              <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              <><Save size={18} className="mr-2" /> Enregistrer les modifications</>
            )}
          </button>
        </div>
      </div>
    </div>
  )
}
