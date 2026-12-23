import Lenis from 'lenis'
import 'lenis/dist/lenis.css'

const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
let lenis = null

export function startSmoothScroll() {
  if (!calm) lenis = new Lenis({ autoRaf: true, lerp: 0.09 })

  const onClick = (e) => {
    const href = e.target.closest('a[href^="#"]')?.getAttribute('href')
    if (!href || href.length < 2 || href.startsWith('#/')) return
    const target = document.getElementById(href.slice(1))
    if (!target || !lenis) return // let the browser handle it
    e.preventDefault()
    lenis.scrollTo(target, { offset: -90 })
    window.history.pushState(null, '', href)
  }
  document.addEventListener('click', onClick)

  return () => {
    document.removeEventListener('click', onClick)
    lenis?.destroy()
    lenis = null
  }
}

export function scrollToTop() {
  if (!lenis) return window.scrollTo(0, 0)
  lenis.resize()
  lenis.scrollTo(0, { immediate: true, force: true })
}

export function revealSections() {
  if (calm) return () => {}
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(({ isIntersecting, target }) => {
      if (!isIntersecting) return
      target.classList.add('shown')
      observer.unobserve(target)
    })
  }, { rootMargin: '0px 0px -10% 0px' })

  document.querySelectorAll('.section, .cta').forEach((el) => {
    el.classList.add('reveal')
    observer.observe(el)
  })
  return () => observer.disconnect()
}