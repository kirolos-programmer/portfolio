import { useEffect, useRef } from 'react'
import { colors } from './data'

const layers = [['.big','Headline'],['.me','Kirolos.png'],['.hi','Greeting'],['h1','Name'],['.intro p','Role'],['.intro .btn','Button'],['.nums','Stats'],['nav','Navbar']]

export default function Intro({ onDone }: { onDone: () => void }) {
  const root = useRef<HTMLDivElement>(null)
  const count = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const anims: Animation[] = [], timers: number[] = [], nodes: HTMLElement[] = []
    let stopped = false
    const later = (f: () => void, t: number) => timers.push(window.setTimeout(f, t))
    const go = (el: Element, frames: Keyframe[], o: KeyframeAnimationOptions) => {
      const a = el.animate(frames, { fill: 'both', easing: 'cubic-bezier(.7,0,.2,1)', ...o })
      anims.push(a)
      return a
    }
    const make = (tag: string, cls: string) => {
      const e = document.createElement(tag)
      e.className = cls
      document.body.append(e)
      nodes.push(e)
      return e
    }
    const clean = () => {
      stopped = true
      anims.forEach(a => a.cancel())
      timers.forEach(clearTimeout)
      nodes.forEach(n => n.remove())
      document.body.style.overflow = ''
    }
    const run = () => {
      if (stopped) return
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) return onDone()
      scrollTo(0, 0)
      document.body.style.overflow = 'hidden'
      const W = innerWidth, H = innerHeight, R = Math.random
      const at = (x: number, y: number) => ({ transform: `translate(${x}px,${y}px)` })
      const flies = Array.from({ length: 24 }, (_, j) => {
        const e = make('i', 'fly')
        e.style.background = colors[j % 6]
        const g = j % 3, gx = W * (0.25 + g * 0.25), gy = H * (g === 1 ? 0.35 : 0.62)
        const near = () => at(gx + R() * 130 - 65, gy + R() * 110 - 55)
        go(e, [at(R() < 0.5 ? -60 : W + 60, R() * H), near(), near(), at(W / 2 + R() * 90 - 45, H / 2 + R() * 90 - 45), at(R() * W, R() * H)], { duration: 2300, delay: j * 18 })
        return e
      })
      const hidden = layers.map(([q]) => go(document.querySelector(q)!, [{ opacity: 0 }, { opacity: 0 }], { duration: 1 }))
      later(() => { root.current!.style.background = 'transparent' }, 2300)
      layers.forEach(([q, label], i) => later(() => {
        const el = document.querySelector(q)!
        hidden[i].cancel()
        const r = el.getBoundingClientRect()
        if (!r.width) return
        const dx = (i % 2 ? 1 : -1) * (120 + R() * 160), dy = ((i % 3) - 1) * 140 + 60
        const from = `translate(${dx}px,${dy}px) scale(.85)`
        go(el, [{ opacity: 0, transform: from }, { opacity: 1, transform: 'none' }], { duration: 800, fill: 'backwards' })
        const box = make('div', 'sel')
        box.dataset.n = label
        Object.assign(box.style, { left: `${r.left}px`, top: `${r.top}px`, width: `${r.width}px`, height: `${r.height}px` })
        go(box, [{ transform: from, opacity: 1 }, { transform: 'none', opacity: 1, offset: 0.7 }, { transform: 'none', opacity: 0 }], { duration: 1150 })
        go(flies[i * 3], [at(r.right + dx, r.bottom + dy), at(r.right - 8, r.bottom - 8)], { duration: 800 })
        count.current!.textContent = `${i + 1} / ${layers.length} layers placed`
      }, 2400 + i * 330))
      later(onDone, 5600)
    }
    const img = document.querySelector<HTMLImageElement>('.me')!
    Promise.all([document.fonts.ready, img.decode()]).then(run, onDone)
    return clean
  }, [onDone])

  return <div id="load" ref={root} onClick={onDone}><span ref={count} /><em>Click to skip</em></div>
}
