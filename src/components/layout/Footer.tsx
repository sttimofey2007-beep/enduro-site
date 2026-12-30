import { motion } from 'framer-motion'

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-white/10">
      <div className="mx-auto max-w-6xl px-4 py-10">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="glass rounded-3xl p-6 md:p-8 relative overflow-hidden"
        >
          <div className="absolute -top-24 -right-24 h-56 w-56 rounded-full bg-amber-600/15 blur-3xl" />
          <div className="absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-amber-900/20 blur-3xl" />

          <div className="relative grid gap-8 md:grid-cols-3">
            <div>
              <p className="text-sm uppercase tracking-[0.2em] text-amber-400/80">Enduro • Starkov</p>
              <h3 className="mt-2 text-xl font-bold text-white">Связь и сообщество</h3>
              <p className="mt-2 text-sm text-stone-400 leading-relaxed">
                Помогаем выбрать эндуро и разобраться в бездорожье. Пиши — отвечаем.
              </p>
            </div>

            <div className="space-y-3">
              <h4 className="text-sm uppercase tracking-wider text-stone-500">Контакты</h4>
              <a
                href="https://t.me/idigyliychort"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 text-stone-300 hover:text-amber-400 transition-colors"
              >
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-white/[0.06] text-amber-400">TG</span>
                Telegram-канал
              </a>
              <a
                href="mailto:st.timofey@gmail.com"
                className="flex items-center gap-3 text-stone-300 hover:text-amber-400 transition-colors"
              >
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-white/[0.06] text-amber-400">@</span>
                st.timofey@gmail.com
              </a>
              <a
                href="tel:+79037099983"
                className="flex items-center gap-3 text-stone-300 hover:text-amber-400 transition-colors"
              >
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-white/[0.06] text-amber-400">☎</span>
                +7 903 709-99-83
              </a>
            </div>

            <div>
              <h4 className="text-sm uppercase tracking-wider text-stone-500">Навигация</h4>
              <ul className="mt-3 space-y-2 text-sm text-stone-300">
                <li><a href="/catalog" className="hover:text-amber-400 transition-colors">Каталог</a></li>
                <li><a href="/history" className="hover:text-amber-400 transition-colors">История</a></li>
                <li><a href="/profile" className="hover:text-amber-400 transition-colors">Профиль</a></li>
              </ul>
            </div>
          </div>

          <p className="relative mt-8 text-xs text-stone-500">
            © {new Date().getFullYear()} Enduro • Starkov. Все права защищены.
          </p>
        </motion.div>
      </div>
    </footer>
  )
}