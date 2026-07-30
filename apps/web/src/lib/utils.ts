import { clsx, type ClassValue } from 'clsx'

export function cn(...inputs: ClassValue[]) {
  return clsx(inputs)
}

/** Formate un montant en FCFA */
export function formatFCFA(amount: number): string {
  return new Intl.NumberFormat('fr-BJ', {
    style: 'currency',
    currency: 'XOF',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount)
}

/** Formate une date en français */
export function formatDate(date: string | Date, options?: Intl.DateTimeFormatOptions): string {
  return new Intl.DateTimeFormat('fr-BJ', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    ...options,
  }).format(new Date(date))
}

/** Formate une date courte */
export function formatDateShort(date: string | Date): string {
  return new Intl.DateTimeFormat('fr-BJ', {
    day: '2-digit',
    month: '2-digit',
    year: '2-digit',
  }).format(new Date(date))
}

/** Calcule les initiales d'un nom */
export function getInitials(name: string): string {
  return name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2)
}

/** Calcule la commission OneHand */
export function calculateFee(amount: number, type: 'contribution' | 'withdrawal'): number {
  const rate = type === 'contribution' ? 0.025 : 0.01
  return Math.round(amount * rate)
}

/** Retourne une couleur d'avatar déterministe */
const AVATAR_COLORS = [
  'bg-brand-950', 'bg-brand-800', 'bg-brand-700',
  'bg-brand-600', 'bg-brand-500', 'bg-brand-400',
  'bg-brand-300', 'bg-brand-200',
]

export function getAvatarColor(name: string): string {
  const index = name.charCodeAt(0) % AVATAR_COLORS.length
  return AVATAR_COLORS[index]
}

/** Traduit la fréquence en français */
export function formatFrequency(freq: string): string {
  const map: Record<string, string> = {
    weekly: 'Hebdomadaire',
    biweekly: 'Bimensuel',
    monthly: 'Mensuel',
  }
  return map[freq] ?? freq
}

/** Traduit le statut d'une tontine */
export function formatStatus(status: string): { label: string; className: string } {
  const map: Record<string, { label: string; className: string }> = {
    active:    { label: 'En cours',  className: 'badge-success' },
    completed: { label: 'Terminée',  className: 'badge-info' },
    draft:     { label: 'Brouillon', className: 'badge-warning' },
    paused:    { label: 'En pause',  className: 'badge-warning' },
    paid:      { label: 'Payé',      className: 'badge-success' },
    pending:   { label: 'En attente',className: 'badge-warning' },
    late:      { label: 'En retard', className: 'badge-error' },
  }
  return map[status] ?? { label: status, className: 'badge-info' }
}

/** Génère un ID temporaire */
export function generateId(): string {
  return Math.random().toString(36).substring(2, 11)
}

/** Tronque un texte */
export function truncate(text: string, maxLength: number): string {
  return text.length > maxLength ? `${text.slice(0, maxLength)}...` : text
}
