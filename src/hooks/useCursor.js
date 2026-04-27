import { useEffect, useRef } from 'react'

export default function useCursor() {
  const cursorRef = useRef(null)
  const ringRef = useRef(null)

  useEffect(() => {
    const cursor = cursorRef.current
    const ring = ringRef.current
    if (!cursor || !ring) return

    let mx = innerWidth / 2, my = innerHeight / 2
    let rx = mx, ry = my
    let raf

    const onMove = (e) => {
      mx = e.clientX
      my = e.clientY
      cursor.style.transform = `translate(${mx}px, ${my}px) translate(-50%, -50%)`
    }
    const loop = () => {
      rx += (mx - rx) * 0.15
      ry += (my - ry) * 0.15
      ring.style.transform = `translate(${rx}px, ${ry}px) translate(-50%, -50%)`
      raf = requestAnimationFrame(loop)
    }
    addEventListener('mousemove', onMove)
    raf = requestAnimationFrame(loop)

    // Big cursor
    const bigEls = document.querySelectorAll('[data-cursor="big"]')
    const onEnterBig = () => { cursor.classList.add('big'); ring.style.opacity = '0' }
    const onLeaveBig = () => { cursor.classList.remove('big'); ring.style.opacity = '1' }
    bigEls.forEach(el => {
      el.addEventListener('mouseenter', onEnterBig)
      el.addEventListener('mouseleave', onLeaveBig)
    })

    // Text cursor
    const textEls = document.querySelectorAll('[data-cursor="text"]')
    const enterHandlers = []
    const leaveHandlers = []
    textEls.forEach(el => {
      const text = el.dataset.cursorText || 'View'
      const onEnter = () => {
        cursor.classList.add('text')
        cursor.textContent = text
        ring.style.opacity = '0'
      }
      const onLeave = () => {
        cursor.classList.remove('text')
        cursor.textContent = ''
        ring.style.opacity = '1'
      }
      el.addEventListener('mouseenter', onEnter)
      el.addEventListener('mouseleave', onLeave)
      enterHandlers.push([el, onEnter])
      leaveHandlers.push([el, onLeave])
    })

    return () => {
      cancelAnimationFrame(raf)
      removeEventListener('mousemove', onMove)
      bigEls.forEach(el => {
        el.removeEventListener('mouseenter', onEnterBig)
        el.removeEventListener('mouseleave', onLeaveBig)
      })
      enterHandlers.forEach(([el, fn]) => el.removeEventListener('mouseenter', fn))
      leaveHandlers.forEach(([el, fn]) => el.removeEventListener('mouseleave', fn))
    }
  }, [])

  return { cursorRef, ringRef }
}
