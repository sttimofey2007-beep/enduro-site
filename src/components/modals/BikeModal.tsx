import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import type { Bike } from '../../data/bikes'
import ImageLightbox from './ImageLightbox'

interface BikeModalProps {
  bike: Bike | null
  onClose: () => void
}

export default function BikeModal({ bike, onClose }: BikeModalProps) {
  const [lightbox, setLightbox] = useState<string | null>(null)
  const gallery = bike ? (bike.images?.length ? bike.images : [bike.image]) : []

  return (
    <>
      <AnimatePresence>
        {bike && (
          <motion.div
            className="fixed inset-0 z-[1000] flex items-center justify-center bg-black/75 backdrop-blur-md p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          >
            <motion.div
              className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl bg-[#14161a] text-stone-200 p-6 md:p-8"
              initial={{ opacity: 0, y: 40, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 30, scale: 0.96 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={onClose}
                className="absolute top-4 right-5 text-3xl text-stone-500 hover:text-amber-500 transition"
                aria-label="Закрыть"
              >
                ×
              </button>

              <h2 className="text-2xl font-bold text-white">
                {bike.brand} {bike.model}
              </h2>
              <p className="mt-1 text-amber-400 font-semibold text-lg">
                {bike.price.toLocaleString('ru-RU')} ₽
              </p>

              <div className="mt-5 grid grid-cols-2 md:grid-cols-3 gap-3">
                {gallery.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setLightbox(img)}
                    className="group relative overflow-hidden rounded-xl aspect-video bg-black/40"
                  >
                    <img
                      src={img}
                      alt={`${bike.brand} ${bike.model} фото ${i + 1}`}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-110"
                      loading="lazy"
                    />
                  </button>
                ))}
              </div>

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                <div className="rounded-xl bg-white/[0.04] p-3"><span className="text-stone-500">Объём:</span> <span className="text-stone-200">{bike.engine} см³</span></div>
                <div className="rounded-xl bg-white/[0.04] p-3"><span className="text-stone-500">Тип:</span> <span className="text-stone-200">{bike.stroke}</span></div>
                <div className="rounded-xl bg-white/[0.04] p-3"><span className="text-stone-500">Мощность:</span> <span className="text-stone-200">{bike.power}</span></div>
                <div className="rounded-xl bg-white/[0.04] p-3"><span className="text-stone-500">Расход:</span> <span className="text-stone-200">{bike.consumption}</span></div>
                <div className="rounded-xl bg-white/[0.04] p-3"><span className="text-stone-500">Габариты:</span> <span className="text-stone-200">{bike.dimensions}</span></div>
                <div className="rounded-xl bg-white/[0.04] p-3"><span className="text-stone-500">База:</span> <span className="text-stone-200">{bike.wheelbase}</span></div>
                <div className="rounded-xl bg-white/[0.04] p-3"><span className="text-stone-500">Седло:</span> <span className="text-stone-200">{bike.seatHeight}</span></div>
                <div className="rounded-xl bg-white/[0.04] p-3"><span className="text-stone-500">Масса:</span> <span className="text-stone-200">{bike.weight}</span></div>
                <div className="rounded-xl bg-white/[0.04] p-3"><span className="text-stone-500">Бак:</span> <span className="text-stone-200">{bike.tank}</span></div>
                <div className="rounded-xl bg-white/[0.04] p-3"><span className="text-stone-500">Рама:</span> <span className="text-stone-200">{bike.frame}</span></div>
                <div className="rounded-xl bg-white/[0.04] p-3"><span className="text-stone-500">Посадка:</span> <span className="text-stone-200">{bike.seating}</span></div>
                <div className="rounded-xl bg-white/[0.04] p-3"><span className="text-stone-500">Страна:</span> <span className="text-stone-200">{bike.country}</span></div>
              </div>

              <p className="mt-5 text-sm text-stone-400 leading-relaxed">{bike.description}</p>
              <p className="mt-2 text-sm text-amber-400/90">{bike.features}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <ImageLightbox src={lightbox} onClose={() => setLightbox(null)} />
    </>
  )
}