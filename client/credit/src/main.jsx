import { StrictMode, useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { flushSync } from 'react-dom'
import './index.css'
import App from './App.jsx'
import Dashboard from './Dashboard.jsx'
import { revealSections, scrollToTop, startSmoothScroll } from './motion.js'

const routes = ['dashboard', 'health', 'reminders', 'report', 'whatif', 'actions']
const getRoute = () => routes.find((r) => window.location.hash === `#/${r}`) || 'home'

function Root() {
  const [route, setRoute] = useState(getRoute)

  useEffect(() => startSmoothScroll(), [])
  useEffect(() => revealSections(), [route])

  useEffect(() => {
    let current = getRoute()
    const onChange = () => {
      const next = getRoute()
      if (next === current) return
      current = next
      const swap = () => {
        flushSync(() => setRoute(next))
        scrollToTop()
      }
      if (document.startViewTransition) document.startViewTransition(swap)
      else swap()
    }
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])

  return route === 'home' ? <App /> : <Dashboard route={route} />
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Root />
  </StrictMode>,
)