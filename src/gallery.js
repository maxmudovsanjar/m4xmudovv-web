// Wallpaper gallery data. The images in /public/gallery are PLACEHOLDERS.
// To use real wallpapers: drop your files into /public/gallery (keep 16:9, ~960x540 WebP) and change `src` / `title`.
// Optional `full` is a larger image shown in the preview (falls back to `src`).
const make = (type, label, titles) =>
  titles.map((title, i) => ({
    id: `${type}-${i + 1}`,
    type,
    title,
    src: `/gallery/${type}-${String(i + 1).padStart(2, '0')}.webp`,
    alt: `${label} wallpaper preview: ${title}`,
  }))

export const GALLERY_TABS = [
  { id: 'video', label: 'Video' },
  { id: 'image', label: 'Image' },
  { id: 'workshop', label: 'Workshop' },
]

export const GALLERY = {
  video: make('video', 'Video', ['Video wallpaper 01', 'Video wallpaper 02', 'Video wallpaper 03', 'Video wallpaper 04', 'Video wallpaper 05', 'Video wallpaper 06']),
  image: make('image', 'Image', ['Image wallpaper 01', 'Image wallpaper 02', 'Image wallpaper 03', 'Image wallpaper 04', 'Image wallpaper 05', 'Image wallpaper 06']),
  workshop: make('workshop', 'Workshop', ['Workshop wallpaper 01', 'Workshop wallpaper 02', 'Workshop wallpaper 03', 'Workshop wallpaper 04', 'Workshop wallpaper 05', 'Workshop wallpaper 06']),
}
