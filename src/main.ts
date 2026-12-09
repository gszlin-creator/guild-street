import { start } from './ui/app'
import './styles.css'

const root = document.querySelector<HTMLElement>('#app')
if (root) start(root)
