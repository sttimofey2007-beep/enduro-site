import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { bikes, bikeTypes, countries, brands } from '../data/bikes'
import type { Bike, BikeType } from '../data/bikes'
import Button from '../components/ui/Button'
import BikeModal from '../components/modals/BikeModal'

type SortBy = 'default' | 'price-asc' | 'price-desc'

export default function Catalog() {
  const [selected, setSelected] = useState<Bike | null>(null)
  const [query, setQuery] = useState('')
  const [country, setCountry] = useState('Все')
  const [brand, setBrand] = useState('Все')
  const [type, setType] = useState<BikeType | 'all'>('all')
  const [sortBy, setSortBy] = useState<SortBy>('default')
  const [priceFrom, setPriceFrom] = useState('')
  const [priceTo, setPriceTo] = useState('')

  const filtered = useMemo(() => {
    const from = priceFrom ? Number(priceFrom) : 0
    const to = priceTo ? Number(priceTo) : Infinity

    const list = bikes.filter((b) => {
      const okCountry = country === 'Все' || b.country === country
      const okBrand = brand === 'Все' || b.brand === brand
      const okType = type === 'all' || b.type === type
      const okPrice = b.price >= from && b.price <= to
      const okQuery =
        `${b.brand} ${b.model} ${b.engine} ${b.country}`
          .toLowerCase()
          .includes(query.toLowerCase())
      return okCountry && okBrand && okType && okPrice && okQuery
    })

    if (sortBy === 'price-asc') return [...list].sort((a, b) => a.price - b.price)
    if (sortBy === 'price-desc') return [...list].sort((a, b) => b.price - a.price)
    return list
  }, [country, brand, type, query, sortBy, priceFrom, priceTo])

  return (
    <section className="mx-auto max-w-6xl px-4 py-16">
      <h1 className="text-3xl md:text-4xl font-bold mb-6">Каталог эндуро-мотоциклов</h1>

      <div className="flex flex-wrap gap-3 mb-4">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Поиск: бренд, модель, кубатура..."
          className="glass rounded-xl px-4 py-2.5 text-sm text-stone-100 outline-none flex-1 min-w-[220px]"
        />

        <div className="flex flex-col gap-1">
          <span className="text-xs uppercase tracking-wide text-stone-500">Страны</span>
          <select
            value={country}
            onChange={(e) => setCountry(e.target.value)}
            className="glass rounded-xl px-4 py-2.5 text-sm text-stone-100 outline-none"
          >
            {countries.map((c) => (
              <option key={c} value={c} className="bg-[#14161a]">
                {c === 'Все' ? 'Все страны' : c}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-col gap-1">
          <span className="text-xs uppercase tracking-wide text-stone-500">Бренды</span>
          <select
            value={brand}
            onChange={(e) => setBrand(e.target.value)}
            className="glass rounded-xl px-4 py-2.5 text-sm text-stone-100 outline-none"
          >
            {brands.map((b) => (
              <option key={b} value={b} className="bg-[#14161a]">
                {b === 'Все' ? 'Все бренды' : b}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-col gap-1">
          <span className="text-xs uppercase tracking-wide text-stone-500">Тип</span>
          <select
            value={type}
            onChange={(e) => setType(e.target.value as BikeType | 'all')}
            className="glass rounded-xl px-4 py-2.5 text-sm text-stone-100 outline-none"
          >
            {bikeTypes.map((t) => (
              <option key={t.value} value={t.value} className="bg-[#14161a]">
                {t.label}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-col gap-1">
          <span className="text-xs uppercase tracking-wide text-stone-500">Сортировка</span>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortBy)}
            className="glass rounded-xl px-4 py-2.5 text-sm text-stone-100 outline-none"
          >
            <option value="default" className="bg-[#14161a]">Цена: по умолчанию</option>
            <option value="price-asc" className="bg-[#14161a]">Цена: сначала дешевле</option>
            <option value="price-desc" className="bg-[#14161a]">Цена: сначала дороже</option>
          </select>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3 mb-6">
        <span className="text-sm text-stone-400">Цена, ₽:</span>
        <input
          type="number"
          inputMode="numeric"
          min={0}
          value={priceFrom}
          onChange={(e) => setPriceFrom(e.target.value)}
          placeholder="от"
          className="glass rounded-xl px-4 py-2.5 text-sm text-stone-100 outline-none w-32"
        />
        <span className="text-stone-500">—</span>
        <input
          type="number"
          inputMode="numeric"
          min={0}
          value={priceTo}
          onChange={(e) => setPriceTo(e.target.value)}
          placeholder="до"
          className="glass rounded-xl px-4 py-2.5 text-sm text-stone-100 outline-none w-32"
        />
        {(priceFrom || priceTo) && (
          <button
            onClick={() => {
              setPriceFrom('')
              setPriceTo('')
            }}
            className="text-sm text-amber-400 hover:underline"
          >
            Сбросить
          </button>
        )}
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((bike, i) => (
          <motion.div
            key={bike.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.02 * i, duration: 0.4 }}
            className="glass rounded-2xl overflow-hidden flex flex-col"
          >
            <div className="aspect-video bg-black/40 overflow-hidden">
              <img
                src={bike.image}
                alt={`${bike.brand} ${bike.model}`}
                className="h-full w-full object-cover hover:scale-105 transition-transform duration-300"
                loading="lazy"
              />
            </div>
            <div className="p-5 flex flex-col flex-1">
              <h3 className="text-lg font-semibold text-white">
                {bike.brand} {bike.model}
              </h3>
              <p className="text-sm text-stone-400 mt-1">
                {bike.engine} см³ · {bike.stroke} · {bike.country}
              </p>
              <p className="mt-3 text-amber-400 font-bold text-lg">
                {bike.price.toLocaleString('ru-RU')} ₽
              </p>
              <Button className="mt-4" onClick={() => setSelected(bike)}>
                Подробнее
              </Button>
            </div>
          </motion.div>
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="text-stone-400 mt-10">Ничего не найдено — попробуй изменить фильтры.</p>
      )}

      <BikeModal bike={selected} onClose={() => setSelected(null)} />
    </section>
  )
}