import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

export default function SplashScreen() {
  const navigate = useNavigate()

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate('/onboarding')
    }, 2500)
    return () => clearTimeout(timer)
  }, [navigate])

  return (
    <div className="h-[100dvh] w-screen flex flex-col items-center justify-center bg-primary relative">
      {/* Logo */}
      <div className="flex flex-col items-center animate-fade-in">
        <div className="w-20 h-20 rounded-2xl bg-white flex items-center justify-center mb-6">
          <span className="text-primary text-3xl font-bold">OH</span>
        </div>
        <h1 className="text-3xl font-bold text-white tracking-tight">
          OneHand
        </h1>
        <p className="text-white/60 text-xs font-medium uppercase tracking-[0.25em] mt-2">
          Tontine Collective
        </p>
      </div>

      {/* Loading bar */}
      <div className="absolute bottom-16 flex flex-col items-center gap-4">
        <div className="w-12 h-1 rounded-full bg-white/20 overflow-hidden">
          <div className="h-full bg-secondary animate-loading-bar rounded-full"></div>
        </div>
        <p className="text-white/40 text-[10px] font-medium tracking-wider">v1.0.0</p>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes loading-bar-anim {
          0% { width: 0%; }
          50% { width: 80%; }
          100% { width: 100%; }
        }
        .animate-loading-bar {
          animation: loading-bar-anim 2.2s ease-out forwards;
        }
      `}} />
    </div>
  )
}
