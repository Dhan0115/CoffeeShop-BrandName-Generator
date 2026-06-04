export default defineEventHandler(async (event) => {
  const { brandName, tagline, style, colors, brandIndex } = await readBody(event)

  const primaryColor = (Array.isArray(colors) ? colors[0] : '#2C3E50') || '#2C3E50'
  const accentColor = (Array.isArray(colors) ? colors[1] : '#E74C3C') || '#E74C3C'
  const tertiaryColor = (Array.isArray(colors) ? colors[2] : '#F4A460') || '#F4A460'

  const esc = (t: string) => t
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')

  const name = esc(brandName)
  const tag = esc(tagline.toUpperCase())
  const iconIdx = (typeof brandIndex === 'number' ? brandIndex : 0) % 5
  const nameFontSize = brandName.length <= 6 ? 58 : brandName.length <= 10 ? 46 : brandName.length <= 14 ? 36 : 28

  // ── 5 UNIQUE COFFEE-THEMED ICONS ──────────────────────────────────────────
  // Each brand index gets a visually distinct icon
  function getIcon(cx: number, cy: number, fgColor = primaryColor, bgColor = accentColor) {
    const icons: string[] = [

      // 0 ☕ Classic coffee cup with steam
      `<g transform="translate(${cx},${cy})">
        <rect x="-38" y="-28" width="76" height="66" rx="7" fill="${fgColor}" opacity="0.08" stroke="${fgColor}" stroke-width="4"/>
        <path d="M38,-8 Q64,-8 64,18 Q64,46 38,46" fill="none" stroke="${fgColor}" stroke-width="4" stroke-linecap="round"/>
        <line x1="-38" y1="28" x2="38" y2="28" stroke="${fgColor}" stroke-width="2" opacity="0.35"/>
        <path d="M-14,-50 Q-7,-70 -14,-90" fill="none" stroke="${bgColor}" stroke-width="2.5" stroke-linecap="round"/>
        <path d="M0,-50 Q7,-70 0,-90"      fill="none" stroke="${bgColor}" stroke-width="2.5" stroke-linecap="round"/>
        <path d="M14,-50 Q21,-70 14,-90"   fill="none" stroke="${bgColor}" stroke-width="2.5" stroke-linecap="round"/>
      </g>`,

      // 1 🫘 Pair of coffee beans
      `<g transform="translate(${cx},${cy})">
        <ellipse cx="-22" cy="0" rx="30" ry="46" fill="${fgColor}" opacity="0.09" stroke="${fgColor}" stroke-width="3.5"/>
        <path d="M-22,-44 Q-34,0 -22,44" fill="none" stroke="${fgColor}" stroke-width="2.2" stroke-linecap="round"/>
        <ellipse cx="22" cy="0" rx="30" ry="46" fill="${bgColor}" opacity="0.09" stroke="${bgColor}" stroke-width="3.5"/>
        <path d="M22,-44 Q34,0 22,44" fill="none" stroke="${bgColor}" stroke-width="2.2" stroke-linecap="round"/>
      </g>`,

      // 2 ⬇ Pour-over dripper with drip lines
      `<g transform="translate(${cx},${cy})">
        <path d="M-50,-50 L50,-50 L20,34 L-20,34 Z" fill="${fgColor}" opacity="0.08" stroke="${fgColor}" stroke-width="4" stroke-linejoin="round"/>
        <line x1="-20" y1="34" x2="-20" y2="60" stroke="${fgColor}" stroke-width="3"/>
        <line x1="20" y1="34" x2="20" y2="60" stroke="${fgColor}" stroke-width="3"/>
        <line x1="-20" y1="60" x2="20" y2="60" stroke="${fgColor}" stroke-width="3"/>
        <path d="M-4,60 Q0,82 4,60" fill="none" stroke="${bgColor}" stroke-width="2.5" stroke-linecap="round"/>
        <line x1="-30" y1="-20" x2="30" y2="-20" stroke="${fgColor}" stroke-width="1.5" opacity="0.35"/>
        <line x1="-24" y1="-4"  x2="24" y2="-4"  stroke="${fgColor}" stroke-width="1.5" opacity="0.35"/>
        <line x1="-16" y1="12"  x2="16" y2="12"  stroke="${fgColor}" stroke-width="1.5" opacity="0.35"/>
      </g>`,

      // 3 🌿 Coffee leaf with veins
      `<g transform="translate(${cx},${cy})">
        <path d="M0,-74 Q56,-28 32,46 Q0,66 -32,46 Q-56,-28 0,-74 Z" fill="${bgColor}" opacity="0.1" stroke="${fgColor}" stroke-width="4"/>
        <line x1="0" y1="-74" x2="0" y2="66" stroke="${fgColor}" stroke-width="2" stroke-linecap="round" opacity="0.5"/>
        <path d="M0,-24 Q24,4 0,4"  fill="none" stroke="${bgColor}" stroke-width="1.8" stroke-linecap="round"/>
        <path d="M0,-24 Q-24,4 0,4" fill="none" stroke="${bgColor}" stroke-width="1.8" stroke-linecap="round"/>
        <path d="M0,12 Q22,34 0,34"  fill="none" stroke="${bgColor}" stroke-width="1.8" stroke-linecap="round"/>
        <path d="M0,12 Q-22,34 0,34" fill="none" stroke="${bgColor}" stroke-width="1.8" stroke-linecap="round"/>
      </g>`,

      // 4 ⭐ Compass star / brand mark
      `<g transform="translate(${cx},${cy})">
        <polygon points="0,-64 15,-15 64,-15 26,14 40,64 0,36 -40,64 -26,14 -64,-15 -15,-15"
          fill="${bgColor}" opacity="0.12" stroke="${fgColor}" stroke-width="3.5" stroke-linejoin="round"/>
        <circle cx="0" cy="0" r="22" fill="none" stroke="${bgColor}" stroke-width="3"/>
        <circle cx="0" cy="0" r="7" fill="${bgColor}"/>
      </g>`
    ]

    return icons[iconIdx]
  }

  let svg = ''

  // ── MODERN ────────────────────────────────────────────────────────────────
  if (style === 'Modern') {
    svg = `<svg width="512" height="512" viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg">
  <rect width="512" height="512" fill="white"/>
  <rect x="0" y="0" width="512" height="6" fill="${accentColor}"/>
  <rect x="0" y="506" width="512" height="6" fill="${accentColor}"/>
  <rect x="0" y="0" width="4" height="512" fill="${primaryColor}" opacity="0.2"/>
  <rect x="508" y="0" width="4" height="512" fill="${primaryColor}" opacity="0.2"/>
  ${getIcon(256, 180)}
  <text x="256" y="314" font-family="Georgia,'Times New Roman',serif" font-size="${nameFontSize}" font-weight="bold" text-anchor="middle" fill="${primaryColor}" letter-spacing="2">${name}</text>
  <line x1="148" y1="330" x2="364" y2="330" stroke="${accentColor}" stroke-width="2.5"/>
  <text x="256" y="364" font-family="Arial,Helvetica,sans-serif" font-size="13" text-anchor="middle" fill="${primaryColor}" opacity="0.55" letter-spacing="4">${tag}</text>
</svg>`

    // ── VINTAGE ───────────────────────────────────────────────────────────────
  } else if (style === 'Vintage') {
    svg = `<svg width="512" height="512" viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg">
  <rect width="512" height="512" fill="#FDF8F0"/>
  <ellipse cx="256" cy="256" rx="222" ry="202" fill="none" stroke="${primaryColor}" stroke-width="6"/>
  <ellipse cx="256" cy="256" rx="206" ry="186" fill="none" stroke="${primaryColor}" stroke-width="2"/>
  <path d="M60,200 Q256,138 452,200 L452,222 Q256,160 60,222 Z" fill="${primaryColor}"/>
  <path d="M60,310 Q256,372 452,310 L452,288 Q256,350 60,288 Z" fill="${primaryColor}"/>
  ${getIcon(256, 262, primaryColor, accentColor)}
  <text x="148" y="215" font-family="Arial,Helvetica,sans-serif" font-size="11" text-anchor="middle" letter-spacing="3" fill="white">${tag}</text>
  <text x="364" y="215" font-family="Arial,Helvetica,sans-serif" font-size="11" text-anchor="middle" letter-spacing="3" fill="white">${tag}</text>
  <text x="256" y="306" font-family="Georgia,serif" font-size="11" text-anchor="middle" letter-spacing="4" fill="white">EST. 2026</text>
  <text x="256" y="262" font-family="Georgia,'Times New Roman',serif" font-size="${nameFontSize}" font-weight="bold" font-style="italic" text-anchor="middle" fill="${primaryColor}">${name}</text>
  <text x="148" y="268" font-family="serif" font-size="20" text-anchor="middle" fill="${accentColor}">✦</text>
  <text x="364" y="268" font-family="serif" font-size="20" text-anchor="middle" fill="${accentColor}">✦</text>
</svg>`

    // ── MINIMALIST ────────────────────────────────────────────────────────────
  } else if (style === 'Minimalist') {
    svg = `<svg width="512" height="512" viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg">
  <rect width="512" height="512" fill="white"/>
  ${getIcon(256, 172)}
  <line x1="80" y1="254" x2="432" y2="254" stroke="${primaryColor}" stroke-width="1"/>
  <text x="256" y="314" font-family="Helvetica,Arial,sans-serif" font-size="${nameFontSize}" font-weight="300" text-anchor="middle" fill="${primaryColor}" letter-spacing="8">${name}</text>
  <circle cx="256" cy="338" r="3" fill="${accentColor}"/>
  <text x="256" y="372" font-family="Helvetica,Arial,sans-serif" font-size="11" font-weight="300" text-anchor="middle" fill="${primaryColor}" opacity="0.5" letter-spacing="5">${tag}</text>
  <line x1="80" y1="398" x2="432" y2="398" stroke="${primaryColor}" stroke-width="1"/>
</svg>`

    // ── COZY ──────────────────────────────────────────────────────────────────
  } else if (style === 'Cozy') {
    svg = `<svg width="512" height="512" viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg">
  <rect width="512" height="512" fill="white"/>
  <circle cx="256" cy="210" r="160" fill="${accentColor}" opacity="0.1"/>
  <circle cx="256" cy="210" r="153" fill="none" stroke="${accentColor}" stroke-width="2" stroke-dasharray="8,6"/>
  ${getIcon(256, 205, primaryColor, accentColor)}
  <text x="256" y="342" font-family="Georgia,'Times New Roman',serif" font-size="${nameFontSize}" font-weight="bold" text-anchor="middle" fill="${primaryColor}">${name}</text>
  <path d="M148,360 Q178,368 208,360 Q238,352 268,360 Q298,368 328,360 Q358,352 388,360" fill="none" stroke="${accentColor}" stroke-width="2" stroke-linecap="round"/>
  <text x="256" y="394" font-family="Georgia,serif" font-size="13" font-style="italic" text-anchor="middle" fill="${primaryColor}" opacity="0.6">${tag}</text>
</svg>`

    // ── INDUSTRIAL ────────────────────────────────────────────────────────────
  } else {
    svg = `<svg width="512" height="512" viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg">
  <rect width="512" height="512" fill="${primaryColor}"/>
  <rect x="18" y="18" width="476" height="476" fill="none" stroke="${accentColor}" stroke-width="5"/>
  <rect x="28" y="28" width="456" height="456" fill="none" stroke="${accentColor}" stroke-width="1" opacity="0.4"/>
  <line x1="38" y1="148" x2="474" y2="148" stroke="${accentColor}" stroke-width="2"/>
  <line x1="38" y1="156" x2="474" y2="156" stroke="${accentColor}" stroke-width="0.5" opacity="0.4"/>
  <text x="256" y="115" font-family="Arial,Helvetica,sans-serif" font-size="12" font-weight="bold" text-anchor="middle" fill="${accentColor}" opacity="0.7" letter-spacing="6">COFFEE · EST. 2026 · PREMIUM</text>
  ${getIcon(256, 208, accentColor, tertiaryColor)}
  <text x="256" y="310" font-family="Impact,'Arial Black',Helvetica,sans-serif" font-size="${nameFontSize}" font-weight="900" text-anchor="middle" fill="${accentColor}" letter-spacing="4">${name}</text>
  <line x1="38" y1="335" x2="474" y2="335" stroke="${accentColor}" stroke-width="2"/>
  <line x1="38" y1="343" x2="474" y2="343" stroke="${accentColor}" stroke-width="0.5" opacity="0.4"/>
  <text x="256" y="394" font-family="Arial,Helvetica,sans-serif" font-size="13" text-anchor="middle" fill="${accentColor}" opacity="0.65" letter-spacing="5">${tag}</text>
</svg>`
  }

  const base64 = Buffer.from(svg).toString('base64')
  return { imageUrl: `data:image/svg+xml;base64,${base64}`, provider: 'svg' }
})
