import { AnimatePresence, motion } from 'framer-motion'
import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import Modal from '../ui/Modal'
import Button from '../ui/Button'

const links = [
  { to: '/', label: 'Главная' },
  { to: '/catalog', label: 'Каталог' },
  { to: '/history', label: 'История' },
  { to: '/profile', label: 'Профиль' }, // ← видно всем
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [authOpen, setAuthOpen] = useState(false)
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const { user, login, logout } = useAuth()
  const location = useLocation()

  const handleAuth = (e: React.FormEvent) => {
    e.preventDefault()
    if (!email) return
    login(email, name)
    setAuthOpen(false)
    setName('')
    setEmail('')
  }

  return (
    <>
      <motion.header
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="glass fixed top-0 left-0 right-0 z-40"
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <Link to="/" className="flex items-center gap-2">
            <span className="h-8 w-8 rounded-lg bg-gradient-to-br from-amber-600 to-amber-900" />
            <span className="logo-font text-sm font-semibold tracking-wide">
              ENDURO<span className="gradient-text"> STARKOV</span>
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-1">
            {links.map(l => (
              <Link
                key={l.to}
                to={l.to}
                className={`px-3 py-2 rounded-lg text-sm transition-colors ${
                  location.pathname === l.to
                    ? 'text-amber-400 bg-white/5'
                    : 'text-stone-300 hover:text-white hover:bg-white/5'
                }`}
              >
                {l.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            {user ? (
              <div className="hidden sm:flex items-center gap-2">
                <Link
                  to="/profile"
                  className="glass px-3 py-1.5 rounded-xl text-sm text-stone-200 hover:text-amber-400 transition-colors"
                >
                  {user.name}
                </Link>
                <Button variant="ghost" onClick={logout}>Выйти</Button>
              </div>
            ) : (
              <div className="hidden sm:flex items-center gap-2">
                <Button variant="ghost" onClick={() => { setAuthMode('login'); setAuthOpen(true) }}>
                  Войти
                </Button>
                <Button variant="glass" onClick={() => { setAuthMode('register'); setAuthOpen(true) }}>
                  Регистрация
                </Button>
              </div>
            )}

            <button
              className="md:hidden glass p-2 rounded-xl"
              onClick={() => setOpen(v => !v)}
              aria-label="Меню"
            >
              <div className="flex flex-col gap-1.5">
                <span className={`block h-0.5 w-5 bg-white transition-transform ${open ? 'rotate-45 translate-y-2' : ''}`} />
                <span className={`block h-0.5 w-5 bg-white transition-opacity ${open ? 'opacity-0' : ''}`} />
                <span className={`block h-0.5 w-5 bg-white transition-transform ${open ? '-rotate-45 -translate-y-2' : ''}`} />
              </div>
            </button>
          </div>
        </div>

        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="md:hidden overflow-hidden glass-strong border-t border-white/10"
            >
              <div className="flex flex-col p-4 gap-2">
                {links.map(l => (
                  <Link
                    key={l.to}
                    to={l.to}
                    onClick={() => setOpen(false)}
                    className="px-3 py-2 rounded-lg text-stone-200 hover:bg-white/5"
                  >
                    {l.label}
                  </Link>
                ))}
                {user ? (
                  <>
                    <Link
                      to="/profile"
                      onClick={() => setOpen(false)}
                      className="px-3 py-2 text-sm text-amber-400 hover:bg-white/5 rounded-lg"
                    >
                      Профиль: {user.name}
                    </Link>
                    <Button variant="ghost" onClick={() => { logout(); setOpen(false) }}>Выйти</Button>
                  </>
                ) : (
                  <>
                    <Button variant="ghost" onClick={() => { setAuthMode('login'); setAuthOpen(true); setOpen(false) }}>Войти</Button>
                    <Button variant="glass" onClick={() => { setAuthMode('register'); setAuthOpen(true); setOpen(false) }}>Регистрация</Button>
                  </>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>

      <Modal open={authOpen} onClose={() => setAuthOpen(false)} title={authMode === 'login' ? 'Вход' : 'Регистрация'}>
        <form onSubmit={handleAuth} className="space-y-3">
          {authMode === 'register' && (
            <input
              type="text"
              placeholder="Имя"
              value={name}
              onChange={e => setName(e.target.value)}
              className="w-full rounded-xl bg-white/5 border border-white/10 px-4 py-2.5 text-sm outline-none focus:border-amber-500"
            />
          )}
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            className="w-full rounded-xl bg-white/5 border border-white/10 px-4 py-2.5 text-sm outline-none focus:border-amber-500"
            required
          />
          <input
            type="password"
            placeholder="Пароль"
            className="w-full rounded-xl bg-white/5 border border-white/10 px-4 py-2.5 text-sm outline-none focus:border-amber-500"
            required
          />
          <Button className="w-full" type="submit">
            {authMode === 'login' ? 'Войти' : 'Создать аккаунт'}
          </Button>
          <p className="text-center text-xs text-stone-400">
            {authMode === 'login' ? 'Нет аккаунта? ' : 'Уже есть аккаунт? '}
            <button
              type="button"
              onClick={() => setAuthMode(authMode === 'login' ? 'register' : 'login')}
              className="text-amber-400 hover:underline"
            >
              {authMode === 'login' ? 'Регистрация' : 'Войти'}
            </button>
          </p>
        </form>
      </Modal>
    </>
  )
}