import '@fontsource/alegreya-sans/latin-500.css'
import '@fontsource/alegreya-sans/latin-700.css'
import '@fontsource/alegreya-sans/latin-500-italic.css'
import '@fontsource/alegreya-sc/latin-700.css'
import '@fontsource/alegreya-sc/latin-800.css'
import '@fontsource/pixelify-sans/latin-500.css'
import '@fontsource/pixelify-sans/latin-700.css'
import { loadLook } from './ui/look'
import { start } from './ui/app'
import './styles.css'

loadLook()
const root = document.querySelector<HTMLElement>('#app')
if (root) {
  if (new URLSearchParams(location.search).has('gallery')) {
    void import('./render/gallery').then(({ startGallery }) => startGallery(root))
  } else if (new URLSearchParams(location.search).has('monsters')) {
    void import('./render/dungeon/gallery').then(({ startMonsterGallery }) => startMonsterGallery(root))
  } else start(root)
}
