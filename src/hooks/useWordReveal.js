import { useEffect } from 'react'

export default function useWordReveal() {
  useEffect(() => {
    const update = () => {
      const winH = innerHeight
      document.querySelectorAll('.wf').forEach(group => {
        const rect = group.getBoundingClientRect()
        const start = winH * 0.85
        const end = winH * 0.25
        const progress = Math.max(0, Math.min(1, (start - rect.top) / (start - end)))
        const words = group.querySelectorAll('.w')
        const reveal = Math.ceil(progress * words.length)
        words.forEach((w, i) => w.classList.toggle('on', i < reveal))
      })
    }
    addEventListener('scroll', update, { passive: true })
    addEventListener('resize', update)
    update()
    return () => {
      removeEventListener('scroll', update)
      removeEventListener('resize', update)
    }
  }, [])
}
