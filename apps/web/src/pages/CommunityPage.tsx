import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft, MessageSquare, Heart, Share2, Star, Send } from 'lucide-react'
import { useAuthStore } from '@/stores/authStore'

const POSTS = [
  {
    id: 1,
    user: 'Amara K.',
    role: 'Commerçante à Dantokpa',
    avatar: 'AK',
    content: 'Grâce à OneHand, j\'ai pu acheter mon nouveau congélateur sans faire de prêt bancaire. La tontine avec mes collègues est devenue tellement simple !',
    likes: 42,
    comments: 5,
    image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=600',
  },
  {
    id: 2,
    user: 'Yao M.',
    role: 'Enseignant',
    avatar: 'YM',
    content: 'La transparence est incroyable. On sait exactement qui paye et quand. Fini les discussions interminables sur l\'ordre des bénéficiaires.',
    likes: 28,
    comments: 2,
  },
]

export default function CommunityPage() {
  const navigate = useNavigate()
  const { user } = useAuthStore()
  const [posts, setPosts] = useState(POSTS)
  const [newPost, setNewPost] = useState('')
  const [isPosting, setIsPosting] = useState(false)

  const handlePost = () => {
    if (!newPost.trim()) return
    const post = {
      id: posts.length + 1,
      user: user?.name || 'Membre Anonyme',
      role: 'Membre OneHand',
      avatar: user?.name ? user.name.split(' ').map(n => n[0]).join('') : 'U',
      content: newPost,
      likes: 0,
      comments: 0
    }
    setPosts([post, ...posts])
    setNewPost('')
    setIsPosting(false)
  }

  return (
    <div className="animate-fade-in pb-20">
      {/* Header */}
      <div className="pt-10 pb-6 px-4 bg-primary text-white sticky top-0 z-20">
        <div className="flex items-center gap-3 mb-4">
          <button onClick={() => navigate(-1)} className="p-2 -ml-2">
            <ArrowLeft size={20} />
          </button>
          <h1 className="text-xl font-bold tracking-tight">Mur de la Communauté</h1>
        </div>
        <p className="text-xs opacity-80 font-medium">Découvrez les témoignages et réussites de nos membres au Bénin.</p>
      </div>

      <div className="p-4 space-y-6">
        {/* Trust Stats */}
        <div className="rounded-card border border-border bg-white p-4 flex justify-between items-center">
          <div className="text-center flex-1 border-r border-border">
            <p className="text-xl font-bold text-primary">15K+</p>
            <p className="text-[9px] font-semibold uppercase text-text-muted">Membres Actifs</p>
          </div>
          <div className="text-center flex-1 border-r border-border">
            <p className="text-xl font-bold text-success">98%</p>
            <p className="text-[9px] font-semibold uppercase text-text-muted">Confiance</p>
          </div>
          <div className="text-center flex-1">
            <p className="text-xl font-bold text-secondary">4.9</p>
            <p className="text-[9px] font-semibold uppercase text-text-muted">Note Globale</p>
          </div>
        </div>

        {/* Posts */}
        {posts.map((post) => (
          <div key={post.id} className="rounded-card border border-border bg-white overflow-hidden">
            <div className="p-4 flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg flex items-center justify-center font-bold text-white bg-primary">
                {post.avatar}
              </div>
              <div>
                <p className="font-semibold text-sm text-text">{post.user}</p>
                <p className="text-[10px] font-medium text-text-muted">{post.role}</p>
              </div>
              <div className="ml-auto flex gap-1">
                {[1, 2, 3, 4, 5].map(s => <Star key={s} size={10} className="fill-secondary text-secondary" />)}
              </div>
            </div>

            {post.image && (
              <img src={post.image} alt="Community" className="w-full h-48 object-cover border-y border-border" />
            )}

            <div className="p-4">
              <p className="text-sm font-medium leading-relaxed italic text-text-secondary">
                "{post.content}"
              </p>

              <div className="mt-4 pt-4 border-t border-border flex items-center gap-6">
                <button className="flex items-center gap-2 text-xs font-semibold text-text-muted">
                  <Heart size={16} /> {post.likes}
                </button>
                <button className="flex items-center gap-2 text-xs font-semibold text-text-muted">
                  <MessageSquare size={16} /> {post.comments}
                </button>
                <button className="ml-auto flex items-center gap-2 text-xs font-semibold text-text-muted">
                  <Share2 size={16} />
                </button>
              </div>
            </div>
          </div>
        ))}

        {isPosting ? (
          <div className="rounded-card border border-border bg-white p-4 animate-slide-up space-y-3">
            <textarea
              value={newPost}
              onChange={(e) => setNewPost(e.target.value)}
              placeholder="Racontez votre réussite avec OneHand..."
              className="w-full h-24 bg-transparent outline-none text-sm font-medium resize-none text-text"
            />
            <div className="flex gap-2">
              <button onClick={() => setIsPosting(false)} className="btn btn-outline flex-1 py-2 text-[10px]">Annuler</button>
              <button onClick={handlePost} className="btn btn-primary flex-1 py-2 text-[10px] flex items-center justify-center gap-2">
                <Send size={14} /> Publier
              </button>
            </div>
          </div>
        ) : (
          <button
            onClick={() => setIsPosting(true)}
            className="btn btn-outline w-full py-3 text-xs uppercase tracking-widest"
          >
            Partager mon expérience
          </button>
        )}
      </div>
    </div>
  )
}
