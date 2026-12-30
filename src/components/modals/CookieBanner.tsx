import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import Button from '../ui/Button'

export default function CookieBanner() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const accepted = localStorage.getItem('enduro_cookie')
    if (!accepted) {
      const t = setTimeout(() => setVisible(true), 800)
      return () => clearTimeout(t)
    }
  }, [])

  const accept = () => {
    localStorage.setItem('enduro_cookie', '1')
    setVisible(false)
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 80, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 260, damping: 24 }}
          className="fixed bottom-4 left-1/2 z-40 w-[calc(100%-2rem)] max-w-xl -translate-x-1/2"
        >
          <div className="glass-strong flex flex-col sm:flex-row items-center gap-4 rounded-2xl p-4 sm:p-5">
            <p className="text-sm text-stone-300 flex-1">
              Мы используем cookie, чтобы сайт работал плавно и запоминал ваши предпочтения.
            </p>
            <div className="flex gap-2 shrink-0">
              <Button variant="ghost" onClick={accept}>Отклонить</Button>
              <Button onClick={accept}>Принять</Button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}