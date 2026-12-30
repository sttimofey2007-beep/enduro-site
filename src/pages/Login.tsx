import { useState } from 'react'
import { motion } from 'framer-motion'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import Button from '../components/ui/Button'

export default function Login() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const [mode, setMode] = useState<'login' | 'register'>('login')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!email) return
    login(email, name || email.split('@')[0])
    navigate('/profile')
  }

  return (
    <section className="mx-auto max-w-md px-4 py-20">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="glass rounded-3xl p-6 md:p-8 relative overflow-hidden"
      >
        <div className="absolute -top-24 -right-24 h-56 w-56 rounded-full bg-amber-600/20 blur-3xl" />
        <div className="relative">
          <p className="text-sm uppercase tracking-[0.2em] text-amber-400/80">
            {mode === 'login' ? 'Вход' : 'Регистрация'}
          </p>
          <h1 className="mt-2 text-2xl font-bold text-white">
            {mode === 'login' ? 'Войти в аккаунт' : 'Создать аккаунт'}
          </h1>

          <form onSubmit={handleSubmit} className="mt-6 space-y-3">
            {mode === 'register' && (
              <input
                type="text"
                placeholder="Имя"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full rounded-xl bg-white/5 border border-white/10 px-4 py-2.5 text-sm outline-none focus:border-amber-500"
              />
            )}
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-xl bg-white/5 border border-white/10 px-4 py-2.5 text-sm outline-none focus:border-amber-500"
              required
            />
            <input
              type="password"
              placeholder="Пароль"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-xl bg-white/5 border border-white/10 px-4 py-2.5 text-sm outline-none focus:border-amber-500"
              required
            />
            <Button className="w-full" type="submit">
              {mode === 'login' ? 'Войти' : 'Создать аккаунт'}
            </Button>
          </form>

          <p className="mt-4 text-center text-xs text-stone-400">
            {mode === 'login' ? 'Нет аккаунта? ' : 'Уже есть аккаунт? '}
            <button
              type="button"
              onClick={() => setMode(mode === 'login' ? 'register' : 'login')}
              className="text-amber-400 hover:underline"
            >
              {mode === 'login' ? 'Регистрация' : 'Войти'}
            </button>
          </p>

          <p className="mt-6 text-center text-xs text-stone-500">
            <Link to="/" className="hover:text-amber-400">← На главную</Link>
          </p>
        </div>
      </motion.div>
    </section>
  )
}