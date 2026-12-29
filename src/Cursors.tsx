import { useEffect, useRef } from 'react'
import { colors } from './data'

export default function Cursors() {
  const box = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!matchMedia('(pointer: fine)').matches || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let mx = innerWidth / 2, my = innerHeight / 2, frame = 0
    const dots = Array.from(box.current!.children as HTMLCollectionOf<HTMLElement>).map((e, j) => ({ e, j, x: Math.random() * innerWidth, y: Math.random() * innerHeight }))
    const move = (ev: MouseEvent) => {
      mx = ev.clientX
      my = ev.clientY
      const x = mx / innerWidth - 0.5
      document.querySelector<HTMLElement>('.big')!.style.translate = `${-x * 40}px`
      document.querySelector<HTMLElement>('.me')!.style.translate = `calc(-50% + ${x * 16}px) 0`
    }
    const loop = (t: number) => {
      dots.forEach(d => {
        const a = t / 900 + d.j * 1.26
        d.x += (mx + Math.cos(a) * (60 + d.j * 18) - d.x) * (0.02 + d.j * 0.008)
        d.y += (my + Math.sin(a) * (60 + d.j * 18) - d.y) * (0.02 + d.j * 0.008)
        d.e.style.translate = `${d.x}px ${d.y}px`
      })
      frame = requestAnimationFrame(loop)
    }
    addEventListener('mousemove', move)
    frame = requestAnimationFrame(loop)
    return () => { removeEventListener('mousemove', move); cancelAnimationFrame(frame) }
  }, [])
  return <div ref={box} aria-hidden="true">{colors.slice(0, 5).map(c => <i key={c} className="cur" style={{ background: c }} />)}</div>
}
