import { motion } from 'framer-motion'
import type { ButtonHTMLAttributes } from 'react'

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'glass' | 'ghost'
}

export default function Button({ variant = 'primary', className = '', children, ...rest }: Props) {
  const base = 'px-5 py-2.5 rounded-xl text-sm font-medium transition-colors cursor-pointer'
  const styles = {
    primary: 'bg-gradient-to-r from-amber-600 to-amber-800 text-white hover:from-amber-500 hover:to-amber-700 shadow-lg shadow-amber-900/20',
    glass: 'glass text-stone-100 hover:bg-white/10',
    ghost: 'text-stone-300 hover:text-white hover:bg-white/5',
  }[variant]

  return (
    <motion.button
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
      className={`${base} ${styles} ${className}`}
      {...(rest as any)}
    >
      {children}
    </motion.button>
  )
}