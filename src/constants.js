export const REPO_URL = 'https://github.com/mahmudovsanjar001-lang/m4xmudovv'
export const RELEASES_URL = `${REPO_URL}/releases/latest`
// GitHub always redirects this to the newest release's installer, so it is never outdated (used while loading or if the API is down).
export const LATEST_DOWNLOAD_URL = `${REPO_URL}/releases/latest/download/m4xmudovv-Setup.exe`
export const NAV = [['Features', '#features'], ['Showcase', '#showcase'], ['Wallpapers', '#wallpapers'], ['Releases', '#releases'], ['Download', '#download']]
export const LOGO_RATIO = 1.725
// Real app screenshots live in /public/screens. Replace a file to update the site.
export const SCREENS = [
  { id: 'library', label: 'Library', caption: 'Search, filter by images or videos, and preview any wallpaper before you apply it.', src: '/screens/app-library.webp', alt: 'm4xmudovv wallpaper library with playback controls and details panel' },
  { id: 'favorites', label: 'Favorites', caption: 'Keep your favorite wallpapers together.', src: '/screens/app-favorites.webp', alt: 'Favorites view' },
  { id: 'playlists', label: 'Playlists', caption: 'Group wallpapers into playlists.', src: '/screens/app-playlists.webp', alt: 'Playlists view' },
  { id: 'about', label: 'About', caption: 'Version info, update checks and direct support.', src: '/screens/app-about.webp', alt: 'About screen with update check, support and Telegram links' },
]
// Looping background video (files in /public). Set to null to disable.
export const BG_VIDEO = { webm: '/bg.webm', mp4: '/bg.mp4', poster: '/bg-poster.jpg' }
export const SUPPORT_EMAIL = 'sanjarplus14@gmail.com'
export const TELEGRAM_URL = 'https://t.me/m4xmudovvv'
export const SNOW = true // winter snow effect; set to false to turn it off
