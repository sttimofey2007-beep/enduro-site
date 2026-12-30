// Локальная генерация SVG-картинки под каждую модель.
// Не требует интернета, не повторяется, у каждой карточки своя.

function hashCode(str: string): number {
  let h = 0
  for (let i = 0; i < str.length; i++) {
    h = (h * 31 + str.charCodeAt(i)) >>> 0
  }
  return h
}

function pickColors(id: string): [string, string] {
  const h = hashCode(id)
  const hue1 = h % 360
  const hue2 = (hue1 + 40) % 360
  return [`hsl(${hue1}, 70%, 45%)`, `hsl(${hue2}, 70%, 25%)`]
}

function escapeXml(s: string): string {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')
}

function makeSvg(id: string, label: string, n: number): string {
  const [c1, c2] = pickColors(id + n)
  const title = escapeXml(label)
  const sub = escapeXml(id)

  const svg = `
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800" viewBox="0 0 1200 800">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${c1}" />
      <stop offset="100%" stop-color="${c2}" />
    </linearGradient>
  </defs>
  <rect width="1200" height="800" fill="url(#g)" />
  <circle cx="980" cy="160" r="220" fill="rgba(255,255,255,0.08)" />
  <circle cx="180" cy="680" r="260" fill="rgba(0,0,0,0.18)" />

  <!-- условный силуэт мотоцикла -->
  <g transform="translate(600 430) scale(1.1)" fill="rgba(0,0,0,0.35)">
    <circle cx="-170" cy="60" r="90" />
    <circle cx="170" cy="60" r="90" />
    <circle cx="-170" cy="60" r="38" fill="rgba(255,255,255,0.25)" />
    <circle cx="170" cy="60" r="38" fill="rgba(255,255,255,0.25)" />
    <path d="M-170 60 L-60 -30 L40 -30 L170 60 L90 60 L40 10 L-40 10 L-90 60 Z" />
    <rect x="-20" y="-80" width="120" height="26" rx="13" />
    <rect x="-150" y="-70" width="90" height="22" rx="11" />
  </g>

  <text x="600" y="700" text-anchor="middle" font-family="Arial, sans-serif" font-size="44" font-weight="700" fill="#ffffff">${title}</text>
  <text x="600" y="750" text-anchor="middle" font-family="Arial, sans-serif" font-size="22" fill="rgba(255,255,255,0.7)">${sub} · фото ${n}</text>
</svg>`.trim()

  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`
}

// Публичные функции — их использует bikes.ts
const cache = new Map<string, string[]>()

export function getBikeImages(id: string, label = id): string[] {
  if (cache.has(id)) return cache.get(id)!
  const arr = [makeSvg(id, label, 1), makeSvg(id, label, 2), makeSvg(id, label, 3)]
  cache.set(id, arr)
  return arr
}

export function getBikeImage(id: string, label = id): string {
  return getBikeImages(id, label)[0]
}