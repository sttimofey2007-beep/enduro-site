import { AnimatePresence, motion } from 'framer-motion'
import { Outlet, useLocation, Link } from 'react-router-dom'
import Navbar from './Navbar'
import CookieBanner from '../modals/CookieBanner'

export default function Layout() {
  const location = useLocation()
  return (
    <div className="min-h-screen flex flex-col pt-16">
      <Navbar />
      <AnimatePresence mode="wait">
        <motion.main
          key={location.pathname}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.35, ease: 'easeOut' }}
          className="flex-1"
        >
          <Outlet />
        </motion.main>
      </AnimatePresence>

      <footer className="glass border-t border-white/10 py-8 mt-16">
        <div className="mx-auto max-w-6xl px-4">
          <div className="grid gap-6 sm:grid-cols-3">
            <div>
              <p className="text-sm uppercase tracking-[0.2em] text-amber-400/80">
                Enduro • Starkov
              </p>
              <p className="mt-2 text-sm text-stone-400">
                Помогаем выбрать эндуро и разобраться в бездорожье.
              </p>
            </div>

            <div className="space-y-2 text-sm">
              <h4 className="text-xs uppercase tracking-wider text-stone-500">Контакты</h4>
              <a
                href="https://t.me/idigyliychort"
                target="_blank"
                rel="noreferrer"
                className="block text-stone-300 hover:text-amber-400 transition-colors"
              >
                Telegram-канал
              </a>
              <a
                href="mailto:st.timofey@gmail.com"
                className="block text-stone-300 hover:text-amber-400 transition-colors"
              >
                st.timofey@gmail.com
              </a>
              <a
                href="tel:+79037099983"
                className="block text-stone-300 hover:text-amber-400 transition-colors"
              >
                +7 903 709-99-83
              </a>
            </div>

            <div className="space-y-2 text-sm">
              <h4 className="text-xs uppercase tracking-wider text-stone-500">Навигация</h4>
              <Link to="/catalog" className="block text-stone-300 hover:text-amber-400 transition-colors">
                Каталог
              </Link>
              <Link to="/history" className="block text-stone-300 hover:text-amber-400 transition-colors">
                История
              </Link>
              <Link to="/profile" className="block text-stone-300 hover:text-amber-400 transition-colors">
                Профиль
              </Link>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-2 text-sm text-stone-400">
            <span>© {new Date().getFullYear()} Enduro Starkov</span>
            <span>Сделано с любовью к бездорожью</span>
          </div>
        </div>
      </footer>
      <CookieBanner />
    </div>
  )
}