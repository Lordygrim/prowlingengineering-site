import fs from 'node:fs'
import path from 'node:path'

const DIR = path.join(process.cwd(), 'public', 'images', 'services')
const EXTENSIONS = ['jpg', 'jpeg', 'png', 'webp', 'avif']

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

// Looks for public/images/services/<slug>.<ext>. If your photo is not there yet,
// the group's placeholder illustration is used instead.
export function serviceImage(heading: string, groupId: string): string {
  const slug = slugify(heading)
  for (const ext of EXTENSIONS) {
    if (fs.existsSync(path.join(DIR, `${slug}.${ext}`))) return `/images/services/${slug}.${ext}`
  }
  return `/images/services/placeholder-${groupId}.svg`
}
