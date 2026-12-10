import { start } from './ui/app'
import './styles.css'

const root = document.querySelector<HTMLElement>('#app')
if (root) {
  if (new URLSearchParams(location.search).has('gallery')) {
    void import('./render/gallery').then(({ startGallery }) => startGallery(root))
  } else start(root)
}
