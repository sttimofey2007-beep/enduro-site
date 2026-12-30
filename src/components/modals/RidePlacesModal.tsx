import { useEffect } from 'react';

interface RidePlacesModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const places = [
  {
    region: 'Юг России',
    items: [
      { name: 'Красная Поляна', area: 'Краснодарский край', desc: 'Горные тропы, серпантины, подъёмы к хребтам Аибга. Рельеф: каменистые грунтовки, лесные дороги, броды. Рядом — курортная инфраструктура, прокат и гиды.', level: 'mid', levelText: 'Средний / Продвинутый' },
      { name: 'Плато Лаго-Наки', area: 'Адыгея', desc: 'Высокогорные плато, альпийские луга, перевалы. Рельеф: грунтовые дороги, камни, ручьи. Одно из самых живописных мест юга.', level: 'mid', levelText: 'Средний' },
      { name: 'Гуамское ущелье и окрестности', area: 'Адыгея / Краснодарский край', desc: 'Лесные тропы, скальные участки, броды. Красивые виды и сложные техничные участки.', level: 'mid', levelText: 'Средний / Продвинутый' },
      { name: 'Домбай', area: 'Карачаево-Черкесия', desc: 'Горные дороги, перевалы, виды на Кавказ. Рельеф: грунт, камни, высота. Требуется опыт и подготовка техники.', level: 'hard', levelText: 'Продвинутый' },
      { name: 'Приэльбрусье', area: 'Кабардино-Балкария', desc: 'Высокогорные маршруты, ледниковые зоны, перевалы. Одно из самых эпичных мест России для эндуро.', level: 'hard', levelText: 'Продвинутый' },
    ],
  },
  {
    region: 'Урал',
    items: [
      { name: 'Таганай', area: 'Челябинская область', desc: 'Каменные гряды, лесные дороги, каменистые подъёмы. Живописные скалы и хребты.', level: 'mid', levelText: 'Средний' },
      { name: 'Зюраткуль', area: 'Челябинская область', desc: 'Озёра, лесные тропы, хребты. Рельеф: грунт, камни, грязь после дождя.', level: 'mid', levelText: 'Средний' },
      { name: 'Конжаковский Камень', area: 'Свердловская область', desc: 'Горные тропы, каменистые склоны, высота 1569 м. Эпичные виды и серьёзный рельеф.', level: 'hard', levelText: 'Продвинутый' },
      { name: 'Усьвинские столбы', area: 'Пермский край', desc: 'Скальные останцы, лесные дороги, броды. Красивые виды и техничные участки.', level: 'mid', levelText: 'Средний' },
    ],
  },
  {
    region: 'Сибирь',
    items: [
      { name: 'Ергаки', area: 'Красноярский край', desc: 'Горные озёра, перевалы, каменистые тропы. Одно из самых красивых мест Сибири.', level: 'hard', levelText: 'Продвинутый' },
      { name: 'Ольхон', area: 'Иркутская область', desc: 'Степные дороги, скальные участки, берег Байкала. Уникальные пейзажи и грунтовые маршруты.', level: 'mid', levelText: 'Средний' },
      { name: 'Алтай, Чуйский тракт и окрестности', area: 'Республика Алтай', desc: 'Горные перевалы, броды, степи. Огромные пространства и разнообразие рельефа.', level: 'mid', levelText: 'Средний / Продвинутый' },
      { name: 'Шерегеш', area: 'Кемеровская область', desc: 'Горные тропы, лесные дороги, каменистые подъёмы. Зимой — снег, летом — эндуро-тропы.', level: 'mid', levelText: 'Средний' },
    ],
  },
  {
    region: 'Северо-Запад',
    items: [
      { name: 'Карелия, Рускеала и окрестности', area: 'Республика Карелия', desc: 'Лесные дороги, скалы, озёра, броды. Много грунтовых маршрутов и красивых мест.', level: 'mid', levelText: 'Средний' },
      { name: 'Хибины', area: 'Мурманская область', desc: 'Горные тропы, каменистые плато, броды. Суровая северная природа и сложный рельеф.', level: 'hard', levelText: 'Продвинутый' },
      { name: 'Валдай', area: 'Новгородская область', desc: 'Лесные дороги, озёра, грунтовки. Отличное место для первых длинных выездов.', level: 'easy', levelText: 'Начинающий / Средний' },
    ],
  },
  {
    region: 'Центр и Поволжье',
    items: [
      { name: 'Мещёрские леса', area: 'Владимирская / Рязанская область', desc: 'Песчаные дороги, лесные тропы, болота. Классика для эндуро-покатушек выходного дня.', level: 'easy', levelText: 'Начинающий / Средний' },
      { name: 'Жигулёвские горы', area: 'Самарская область', desc: 'Холмы, лесные тропы, каменистые участки. Живописные виды на Волгу.', level: 'mid', levelText: 'Средний' },
      { name: 'Марий Чодра', area: 'Республика Марий Эл', desc: 'Леса, озёра, грунтовые дороги. Много маршрутов для любителей.', level: 'easy', levelText: 'Начинающий / Средний' },
    ],
  },
  {
    region: 'Дальний Восток',
    items: [
      { name: 'Камчатка, окрестности Петропавловска-Камчатского', area: '', desc: 'Вулканические плато, каменистые дороги, броды. Одно из самых экстремальных и красивых мест России для эндуро.', level: 'hard', levelText: 'Продвинутый' },
    ],
  },
];

const levelsSummary = [
  { title: 'Начинающим', level: 'easy', text: 'Мещёрские леса, Валдай, Марий Чодра' },
  { title: 'Средний уровень', level: 'mid', text: 'Красная Поляна, Лаго-Наки, Таганай, Зюраткуль, Усьвинские столбы, Ольхон, Шерегеш, Карелия, Жигулёвские горы' },
  { title: 'Продвинутым', level: 'hard', text: 'Домбай, Приэльбрусье, Конжаковский Камень, Ергаки, Алтай, Хибины, Камчатка' },
];

export default function RidePlacesModal({ isOpen, onClose }: RidePlacesModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', onKey);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="modal-overlay active" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose} aria-label="Закрыть">×</button>

        <h2 className="modal-title">20 лучших мест для эндуро-покатушек в России</h2>

        <div className="modal-body">
          {places.map((group) => (
            <div key={group.region}>
              <h3 className="region">{group.region}</h3>
              {group.items.map((place, idx) => (
                <div className="place" key={place.name} style={{ animationDelay: `${idx * 0.05}s` }}>
                  <h4>
                    {place.name}
                    {place.area && <span className="region-tag">{place.area}</span>}
                  </h4>
                  <p>{place.desc}</p>
                  <span className={`level level-${place.level}`}>{place.levelText}</span>
                </div>
              ))}
            </div>
          ))}

          <div className="levels-summary">
            <h3>Коротко по уровням</h3>
            {levelsSummary.map((l) => (
              <div className={`level-card level-${l.level}`} key={l.title}>
                <h4>{l.title}</h4>
                <p>{l.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}