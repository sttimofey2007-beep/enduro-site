import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Profile() {
  const { user, updateProfile } = useAuth() as any

  const [name, setName] = useState('')
  const [city, setCity] = useState('')
  const [bio, setBio] = useState('')
  const [avatar, setAvatar] = useState('')
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    if (user) {
      setName(user.name || '')
      setCity(user.city || '')
      setBio(user.bio || '')
      setAvatar(user.avatar || '')
    }
  }, [user])

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault()
    if (updateProfile) {
      updateProfile({ name, city, bio, avatar })
    }
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  if (!user) {
    return (
      <section className="mx-auto max-w-3xl px-4 py-20">
        <div className="glass rounded-3xl p-8 text-center relative overflow-hidden">
          <div className="absolute -top-24 -right-24 h-56 w-56 rounded-full bg-amber-600/20 blur-3xl" />
          <div className="relative">
            <h1 className="text-2xl font-bold text-white">Профиль</h1>
            <p className="mt-3 text-stone-400">Войди в аккаунт, чтобы редактировать профиль.</p>
            <Link
              to="/login"
              className="mt-6 inline-block rounded-xl px-5 py-2.5 bg-gradient-to-r from-amber-600 to-amber-800 text-white hover:from-amber-500 hover:to-amber-700 transition shadow-lg shadow-amber-900/20"
            >
              Войти
            </Link>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="mx-auto max-w-3xl px-4 py-16">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="glass rounded-3xl p-6 md:p-10 relative overflow-hidden"
      >
        <div className="absolute -top-24 -right-24 h-64 w-64 rounded-full bg-amber-600/20 blur-3xl" />
        <div className="absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-amber-900/20 blur-3xl" />
        <div className="relative">
          <p className="text-sm uppercase tracking-[0.2em] text-amber-400/80">Профиль</p>
          <h1 className="mt-2 text-3xl font-bold text-white">Твой профиль</h1>

          <div className="mt-6 flex items-center gap-4">
            <div className="h-20 w-20 rounded-2xl overflow-hidden bg-white/[0.06] flex items-center justify-center">
              {avatar ? (
                <img src={avatar} alt="Аватар" className="h-full w-full object-cover" />
              ) : (
                <span className="text-2xl text-amber-400">
                  {name?.[0]?.toUpperCase() || 'U'}
                </span>
              )}
            </div>
            <div>
              <p className="text-white font-semibold">{name || 'Без имени'}</p>
              <p className="text-sm text-stone-400">{user.email}</p>
            </div>
          </div>

          <form onSubmit={handleSave} className="mt-8 space-y-4">
            <div>
              <label className="block text-sm text-stone-400 mb-1">Имя</label>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full rounded-xl bg-white/[0.04] border border-white/10 px-4 py-2.5 text-stone-100 outline-none focus:border-amber-500/50"
                placeholder="Как тебя звать?"
              />
            </div>

            <div>
              <label className="block text-sm text-stone-400 mb-1">Город</label>
              <input
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="w-full rounded-xl bg-white/[0.04] border border-white/10 px-4 py-2.5 text-stone-100 outline-none focus:border-amber-500/50"
                placeholder="Где катаешься?"
              />
            </div>

            <div>
              <label className="block text-sm text-stone-400 mb-1">Ссылка на аватар (URL)</label>
              <input
                value={avatar}
                onChange={(e) => setAvatar(e.target.value)}
                className="w-full rounded-xl bg-white/[0.04] border border-white/10 px-4 py-2.5 text-stone-100 outline-none focus:border-amber-500/50"
                placeholder="https://..."
              />
            </div>

            <div>
              <label className="block text-sm text-stone-400 mb-1">О себе</label>
              <textarea
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                rows={4}
                className="w-full rounded-xl bg-white/[0.04] border border-white/10 px-4 py-2.5 text-stone-100 outline-none focus:border-amber-500/50"
                placeholder="Расскажи о себе и своём опыте..."
              />
            </div>

            <div className="flex items-center gap-4">
              <button
                type="submit"
                className="rounded-xl px-6 py-3 font-semibold bg-gradient-to-r from-amber-600 to-amber-800 text-white hover:from-amber-500 hover:to-amber-700 transition shadow-lg shadow-amber-900/20"
              >
                Сохранить
              </button>
              {saved && (
                <motion.span
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="text-sm text-emerald-400"
                >
                  Сохранено ✓
                </motion.span>
              )}
            </div>
          </form>
        </div>
      </motion.div>
    </section>
  )
}