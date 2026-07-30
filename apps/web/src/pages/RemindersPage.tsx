import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft, Bell } from 'lucide-react'
import toast from 'react-hot-toast'

interface ReminderToggle {
  id: string
  label: string
  description: string
  enabled: boolean
}

export default function RemindersPage() {
  const navigate = useNavigate()

  const [reminders, setReminders] = useState<ReminderToggle[]>([
    {
      id: 'before-3',
      label: '3 jours avant l\'échéance',
      description: 'Rappel anticipé pour préparer votre contribution',
      enabled: true,
    },
    {
      id: 'before-1',
      label: '1 jour avant l\'échéance',
      description: 'Dernier rappel avant la date limite',
      enabled: true,
    },
    {
      id: 'due-day',
      label: 'Le jour de l\'échéance',
      description: 'Notification le jour même du paiement',
      enabled: true,
    },
    {
      id: 'member-paid',
      label: 'Quand un membre paie',
      description: 'Soyez informé des contributions reçues',
      enabled: false,
    },
    {
      id: 'next-beneficiary',
      label: 'Quand je suis prochain bénéficiaire',
      description: 'Notification quand c\'est bientôt votre tour',
      enabled: true,
    },
  ])

  const [channels, setChannels] = useState({
    sms: true,
    push: true,
    whatsapp: false,
  })

  const toggleReminder = (id: string) => {
    setReminders((prev) =>
      prev.map((r) => (r.id === id ? { ...r, enabled: !r.enabled } : r))
    )
  }

  const toggleChannel = (channel: keyof typeof channels) => {
    setChannels((prev) => ({ ...prev, [channel]: !prev[channel] }))
  }

  const handleSave = () => {
    toast.success('Préférences sauvegardées')
  }

  return (
    <div className="animate-fade-in pb-20">
      {/* Header */}
      <div className="pt-10 pb-16 px-4 text-white relative overflow-hidden bg-primary">
        <div className="relative z-10">
          <button onClick={() => navigate(-1)} className="p-2 -ml-2 mb-4">
            <ArrowLeft size={20} />
          </button>
          <h1 className="text-2xl font-bold tracking-tight">Rappels</h1>
          <p className="text-xs opacity-80 mt-1 font-medium">
            Configurez vos notifications de rappel.
          </p>
        </div>
      </div>

      <div className="px-4 -mt-10 relative z-20 space-y-6">
        {/* Reminder Toggles */}
        <div className="bg-white rounded-card border border-border divide-y divide-border">
          {reminders.map((reminder) => (
            <div key={reminder.id} className="p-4 flex items-center justify-between gap-4">
              <div className="flex-1">
                <p className="font-semibold text-sm text-text">{reminder.label}</p>
                <p className="text-[10px] text-text-muted mt-0.5">{reminder.description}</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer shrink-0">
                <input
                  type="checkbox"
                  className="sr-only peer"
                  checked={reminder.enabled}
                  onChange={() => toggleReminder(reminder.id)}
                />
                <div className="w-11 h-6 bg-disabled peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-border after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
              </label>
            </div>
          ))}
        </div>

        {/* Notification Channels */}
        <div>
          <p className="text-[10px] font-bold uppercase tracking-widest ml-1 text-text-muted mb-3">
            Canaux de notification
          </p>
          <div className="bg-white rounded-card border border-border divide-y divide-border">
            {[
              { key: 'sms' as const, label: 'SMS', description: 'Recevoir par message texte' },
              { key: 'push' as const, label: 'Push', description: 'Notifications de l\'application' },
              { key: 'whatsapp' as const, label: 'WhatsApp', description: 'Recevoir via WhatsApp' },
            ].map((channel) => (
              <div key={channel.key} className="p-4 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3 flex-1">
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      className="sr-only peer"
                      checked={channels[channel.key]}
                      onChange={() => toggleChannel(channel.key)}
                    />
                    <div className="w-5 h-5 border-2 border-border rounded bg-white peer-checked:bg-primary peer-checked:border-primary flex items-center justify-center transition-colors">
                      {channels[channel.key] && (
                        <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                          <path d="M2.5 6L5 8.5L9.5 4" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      )}
                    </div>
                  </label>
                  <div>
                    <p className="font-semibold text-sm text-text">{channel.label}</p>
                    <p className="text-[10px] text-text-muted">{channel.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Save Button */}
        <button onClick={handleSave} className="btn btn-primary w-full">
          Sauvegarder les préférences
        </button>
      </div>
    </div>
  )
}
