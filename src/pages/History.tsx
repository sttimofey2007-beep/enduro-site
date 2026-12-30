import { useState } from 'react'
import { motion } from 'framer-motion'
import ImageLightbox from '../components/modals/ImageLightbox'

const PHOTOS = [
  { src: '/images/history/1.jpg', caption: 'Первый питбайк — Regulmoto Seven' },
  { src: '/images/history/2.jpg', caption: 'Regulmoto Sport 003 — шаг в большой эндуро' },
  { src: '/images/history/3.jpg', caption: 'Дорога, грязь и характер' },
]

export default function History() {
  const [lightbox, setLightbox] = useState<string | null>(null)

  return (
    <section className="mx-auto max-w-5xl px-4 py-16">
      {/* Заголовок */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="glass rounded-3xl p-8 md:p-12 relative overflow-hidden"
      >
        <div className="absolute -top-24 -right-24 h-72 w-72 rounded-full bg-amber-600/20 blur-3xl" />
        <div className="absolute -bottom-32 -left-16 h-80 w-80 rounded-full bg-amber-900/30 blur-3xl" />
        <div className="relative">
          <p className="text-sm uppercase tracking-[0.2em] text-amber-400/80">История</p>
          <h1 className="mt-4 text-3xl md:text-5xl font-bold leading-tight">
            Как всё <span className="gradient-text">началось</span>
          </h1>
          <p className="mt-4 max-w-2xl text-stone-300 text-base md:text-lg">
            История сайта и компании Тимофея Старкова — от первого питбайка в 14 лет до проекта,
            который помогает райдерам выбирать мотоциклы осознанно.
          </p>
        </div>
      </motion.div>

      {/* Блоки истории */}
      <div className="mt-12 space-y-6">
        <motion.section
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="glass rounded-2xl p-6 md:p-8 relative overflow-hidden"
        >
          <div className="absolute -top-16 -right-16 h-48 w-48 rounded-full bg-amber-600/10 blur-3xl" />
          <div className="relative">
            <h2 className="text-2xl font-bold text-white mb-3">
              Как всё началось: детство и первый питбайк
            </h2>
            <div className="space-y-4 text-stone-300 leading-relaxed">
              <p>
                Тимофей Старков вырос с чувством, которое знакомо каждому, кто хоть раз слышал рёв
                двигателя за окном, — с любовью к мотоциклам. Ещё ребёнком он мог часами смотреть на
                проезжающие мимо эндуро, разглядывать фотографии байков в журналах и мысленно
                представлять, как сам сидит за рулём, чувствуя под собой вибрацию мотора и запах
                горячего асфальта и пыльной грунтовки.
              </p>
              <p>
                В <b className="text-white">14 лет</b> мечта стала реальностью: ему подарили{' '}
                <b className="text-white">первый питбайк — Regulmoto Seven</b>. Это был не просто
                подарок — это был ключ в новый мир. Мир, где скорость встречается с ответственностью,
                где каждое падение учит, а каждая поездка становится маленькой победой. С того момента
                Тимофей проникся всей историей мотоциклов: не только техникой, но и культурой,
                сообществом, духом свободы и товарищества, который объединяет людей на двух колёсах.
              </p>
            </div>
          </div>
        </motion.section>

        <motion.section
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.05 }}
          className="glass rounded-2xl p-6 md:p-8 relative overflow-hidden"
        >
          <div className="absolute -bottom-16 -left-16 h-48 w-48 rounded-full bg-amber-900/20 blur-3xl" />
          <div className="relative">
            <h2 className="text-2xl font-bold text-white mb-3">
              От питбайка к настоящему эндуро
            </h2>
            <div className="space-y-4 text-stone-300 leading-relaxed">
              <p>
                Шли годы, и любовь к мотоциклам только крепла. Тимофей не остановился на первом
                питбайке — он хотел большего, хотел настоящего бездорожья, настоящих испытаний. Так в
                его жизни появился <b className="text-white">Regulmoto Sport 003</b> — полноценный
                эндуро-байк, который стал следующим шагом в его мотоциклетной истории. На нём он
                познавал, что такое длинные грунтовые маршруты, лесные тропы, подъёмы и спуски, где
                техника и навык работают в связке. Этот байк научил его главному: мотоцикл — это не
                просто средство передвижения, это продолжение характера райдера.
              </p>
            </div>
          </div>
        </motion.section>

        <motion.section
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="glass rounded-2xl p-6 md:p-8 relative overflow-hidden"
        >
          <div className="absolute -top-16 -right-16 h-48 w-48 rounded-full bg-amber-600/10 blur-3xl" />
          <div className="relative">
            <h2 className="text-2xl font-bold text-white mb-3">
              Идея, которая выросла в миссию
            </h2>
            <div className="space-y-4 text-stone-300 leading-relaxed">
              <p>
                Но чем глубже Тимофей погружался в мир эндуро, тем чаще он замечал одну и ту же
                картину. К нему начали обращаться друзья, знакомые, а потом и совсем незнакомые люди с
                вопросами: «Какой мотоцикл выбрать?», «Чем отличается 250 от 300?», «Что такое
                кубатура, класс, подвеска, рама?», «Где искать нормальную информацию?». И каждый раз
                он видел одно и то же: люди{' '}
                <b className="text-white">путаются в терминах, теряются в характеристиках</b>, не
                понимают, где правда, а где маркетинг. Интернет переполнен разрозненными данными, но
                цельной, понятной и честной картины для новичка почти нет.
              </p>
              <p>
                Тимофей всегда хотел <b className="text-white">помогать людям</b> — это было его
                внутренним двигателем не меньше, чем любовь к мотоциклам. И когда он понял, что
                обращающиеся к нему люди не понимают, где искать информацию и путаются в значениях и
                знаниях про мотоциклы, он принял решение:{' '}
                <b className="text-white">создать сайт</b>, который станет для них надёжным
                проводником. Не просто каталогом, а местом, где сложное объясняется простым языком,
                где характеристики — это не сухие цифры, а понятные ориентиры, а выбор мотоцикла
                превращается из мучительного поиска в осознанное и уверенное решение.
              </p>
            </div>
          </div>
        </motion.section>

        <motion.section
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="glass rounded-2xl p-6 md:p-8 relative overflow-hidden"
        >
          <div className="absolute -bottom-16 -left-16 h-48 w-48 rounded-full bg-amber-900/20 blur-3xl" />
          <div className="relative">
            <h2 className="text-2xl font-bold text-white mb-3">
              Сайт как продолжение пути
            </h2>
            <div className="space-y-4 text-stone-300 leading-relaxed">
              <p>
                Так родился сайт Тимофея Старкова — проект, выросший из личной истории в общественную
                миссию. Здесь каждый райдер — от подростка, которому только предстоит получить первый
                питбайк, до опытного эндуриста, выбирающего следующий байк для дальних экспедиций, —
                найдёт понятные объяснения, честные сравнения и практические советы. Сайт помогает
                разобраться в классах и кубатуре, понять, чем отличаются премиум-модели от
                бюджетных, что такое питбайки и почему они становятся первой ступенью в большой
                мотоциклетный мир.
              </p>
              <p>
                Для Тимофея этот проект — не бизнес в первую очередь, а{' '}
                <b className="text-white">продолжение его собственного пути</b>. Того пути, который
                начался с детской мечты, продолжился первым питбайком{' '}
                <b className="text-white">Regulmoto Seven</b> в 14 лет, окреп на{' '}
                <b className="text-white">Regulmoto Sport 003</b> и превратился в желание сделать так,
                чтобы у каждого, кто стоит в начале своего мотоциклетного пути, был надёжный
                ориентир. Сайт — это его способ отдать сообществу то, что он получил сам:
                уверенность, знание и любовь к двум колёсам.
              </p>
            </div>
          </div>
        </motion.section>

        <motion.section
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="glass rounded-2xl p-6 md:p-8 relative overflow-hidden"
        >
          <div className="absolute -top-16 -right-16 h-48 w-48 rounded-full bg-amber-600/10 blur-3xl" />
          <div className="relative">
            <h2 className="text-2xl font-bold text-white mb-4">Философия компании</h2>
            <div className="grid gap-4 sm:grid-cols-3">
              {[
                {
                  t: 'Честность',
                  d: 'Никаких завышенных ожиданий и маркетинговых сказок — только реальные характеристики и понятные объяснения.',
                },
                {
                  t: 'Доступность',
                  d: 'Сложные технические вещи объясняются так, чтобы их понял новичок, но при этом материал остаётся полезным и для опытного райдера.',
                },
                {
                  t: 'Сообщество',
                  d: 'Сайт — это не просто страница в интернете, а точка входа в мир эндуро, где помогают, а не запутывают.',
                },
              ].map((c, i) => (
                <motion.div
                  key={c.t}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.08 * i }}
                  className="rounded-xl bg-white/[0.04] p-5 hover:bg-white/[0.08] transition-colors border border-white/5"
                >
                  <h3 className="text-lg font-semibold text-white">{c.t}</h3>
                  <p className="mt-2 text-sm text-stone-400">{c.d}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.section>

        <motion.section
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.25 }}
          className="glass rounded-2xl p-6 md:p-8 relative overflow-hidden"
        >
          <div className="absolute -bottom-16 -left-16 h-48 w-48 rounded-full bg-amber-900/20 blur-3xl" />
          <div className="relative">
            <h2 className="text-2xl font-bold text-white mb-3">Что дальше</h2>
            <p className="text-stone-300 leading-relaxed">
              История сайта и компании Тимофея Старкова только начинается. Впереди — новые материалы,
              разборы, сравнения, гайды по выбору мотоциклов и, конечно, продолжение личной истории
              самого Тимофея, который по-прежнему садится за руль, проверяет технику на практике и
              делится тем, что знает. Потому что главное в этом проекте — не количество страниц, а
              количество людей, которым он помог сделать правильный выбор и полюбить мотоциклы так
              же сильно, как любит их он сам.
            </p>
          </div>
        </motion.section>
      </div>

      {/* Галерея фото */}
      <div className="mt-16">
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-2xl font-bold mb-6"
        >
          Фото из истории
        </motion.h2>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {PHOTOS.map((photo, i) => (
            <motion.button
              key={photo.src}
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.08 * i }}
              whileHover={{ y: -6, scale: 1.02 }}
              onClick={() => setLightbox(photo.src)}
              className="group relative overflow-hidden rounded-2xl aspect-[4/3] bg-black/40 text-left"
            >
              <img
                src={photo.src}
                alt={photo.caption}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-4">
                <p className="text-sm text-stone-200 font-medium">{photo.caption}</p>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      <ImageLightbox src={lightbox} onClose={() => setLightbox(null)} />
    </section>
  )
}