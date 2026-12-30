import { useState } from 'react'
import { motion } from 'framer-motion'
import Button from '../components/ui/Button'
import RidePlacesModal from '../components/modals/RidePlacesModal'

export default function Home() {
  const [rideOpen, setRideOpen] = useState(false)

  return (
    <section className="mx-auto max-w-6xl px-4 py-16">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="glass rounded-3xl p-8 md:p-14 relative overflow-hidden"
      >
        <div className="absolute -top-24 -right-24 h-72 w-72 rounded-full bg-amber-600/20 blur-3xl" />
        <div className="absolute -bottom-32 -left-16 h-80 w-80 rounded-full bg-amber-900/30 blur-3xl" />
        <div className="relative">
          <p className="text-sm uppercase tracking-[0.2em] text-amber-400/80">Enduro • Starkov</p>
          <h1 className="mt-4 text-4xl md:text-6xl font-bold leading-tight">
            Грязь, скорость и <span className="gradient-text">характер</span>
          </h1>
          <p className="mt-5 max-w-xl text-stone-300 text-base md:text-lg">
            Каталог эндуро-мотоциклов, история компании Тимофея Старкова и всё, что нужно для уверенного движения по бездорожью.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button onClick={() => setRideOpen(true)}>Погнали катем</Button>
          </div>
        </div>
      </motion.div>

      <RidePlacesModal isOpen={rideOpen} onClose={() => setRideOpen(false)} />
    </section>
  )
}