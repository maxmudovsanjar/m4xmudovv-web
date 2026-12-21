export const REPO_URL = 'https://github.com/mahmudovsanjar001-lang/m4xmudovv'
export const RELEASES_URL = `${REPO_URL}/releases/latest`
// GitHub always redirects this to the newest release's installer, so it is never outdated (used while loading or if the API is down).
export const LATEST_DOWNLOAD_URL = `${REPO_URL}/releases/latest/download/m4xmudovv-Setup.exe`
export const NAV = [
  ['Features', '#features'],
  ['Showcase', '#showcase'],
  ['Wallpapers', '#wallpapers'],
  ['Releases', '#releases'],
  ['Download', '#download'],
]
export const LOGO_RATIO = 1.725
// Real app screenshots live in /public/screens. Replace a file to update the site.
export const SCREENS = [
  {
    id: 'library',
    label: 'Library',
    caption: 'Browse your live wallpaper library, search instantly, preview playback, and adjust volume, speed, fit mode, or monitor layout before applying.',
    src: '/screens/app-library.jpg',
    alt: 'm4xmudovv wallpaper library with live video preview, playback controls, monitor selection, and file details',
  },
  {
    id: 'favorites',
    label: 'Favorites',
    caption: 'Pin your favorite live wallpapers to one dedicated view for instant switching.',
    src: '/screens/app-favorites.jpg',
    alt: 'm4xmudovv Favorites view showing bookmarked live wallpapers',
  },
  {
    id: 'playlists',
    label: 'Playlists',
    caption: 'Group live wallpapers into custom playlists tailored to your mood or setup.',
    src: '/screens/app-playlists.png',
    alt: 'm4xmudovv Playlists view showing organized wallpaper collections',
  },
  {
    id: 'settings',
    label: 'Settings',
    caption: 'Configure Windows startup, tray behavior, monitor preferences, performance pauses, and snowfall right inside Settings.',
    src: '/screens/app-settings.png',
    alt: 'm4xmudovv Settings screen with General, Monitors, and Performance options',
  },
  {
    id: 'about',
    label: 'About',
    caption: 'Check for app updates, inspect system architecture, and reach support or Telegram directly from About.',
    src: '/screens/app-about.png',
    alt: 'm4xmudovv About screen with version info, update check, support, and Telegram links',
  },
]
// Looping background video (files in /public). Set to null to disable.
export const BG_VIDEO = { webm: '/bg.webm', mp4: '/bg.mp4', poster: '/bg-poster.jpg' }
export const SUPPORT_EMAIL = 'sanjarplus14@gmail.com'
export const TELEGRAM_URL = 'https://t.me/m4xmudovvv'
export const SNOW = true // ambient snow effect; set to false to turn it off
