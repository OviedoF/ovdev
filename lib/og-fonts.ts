/** Geist desde Google Fonts (TTF) para las imágenes de Open Graph. Si falla la red, satori usa su fuente por defecto. */
export async function loadGeist(weight: 400 | 700): Promise<ArrayBuffer | null> {
  try {
    const css = await fetch(`https://fonts.googleapis.com/css2?family=Geist:wght@${weight}&display=swap`, {
      headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 6.1; WOW64; rv:12.0) Gecko/20100101 Firefox/12.0' },
    }).then((r) => r.text())
    const url = css.match(/src:\s*url\(([^)]+)\)\s*format\('(?:truetype|opentype|woff)'\)/)?.[1]
    if (!url) return null
    return await fetch(url).then((r) => r.arrayBuffer())
  } catch {
    return null
  }
}

export async function geistFonts() {
  const [regular, bold] = await Promise.all([loadGeist(400), loadGeist(700)])
  const fonts: { name: string; data: ArrayBuffer; weight: 400 | 700; style: 'normal' }[] = []
  if (regular) fonts.push({ name: 'Geist', data: regular, weight: 400, style: 'normal' })
  if (bold) fonts.push({ name: 'Geist', data: bold, weight: 700, style: 'normal' })
  return fonts.length ? fonts : undefined
}
