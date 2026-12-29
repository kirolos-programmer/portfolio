import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { languages } from './data'

const src = `class Developer {
    String name = "Kirolos Sokr";
    String role = "Full Stack Developer";
    String[] stack = {"Java", "Spring Boot", "React", "Node.js"};

    void build(Idea idea) {
        idea.design().code().ship();
    }
}`

export default function Languages() {
  const pre = useRef<HTMLPreElement>(null)
  const [n, setN] = useState(0)
  useEffect(() => {
    let timer = 0
    const o = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      o.disconnect()
      timer = window.setInterval(() => setN(v => { if (v >= src.length) clearInterval(timer); return v + 2 }), 25)
    })
    o.observe(pre.current!)
    return () => { o.disconnect(); clearInterval(timer) }
  }, [])
  return (
    <section id="lang">
      <h2>MY LANGUAGES</h2>
      <div className="lg">
        {languages.map(([icon, color, name, use]) => (
          <div key={name} className="l" style={{ '--c': color } as CSSProperties}
            onPointerMove={e => { const r = e.currentTarget.getBoundingClientRect(); e.currentTarget.style.setProperty('--x', `${e.clientX - r.x}px`); e.currentTarget.style.setProperty('--y', `${e.clientY - r.y}px`) }}>
            <i>{icon}</i><h3>{name}</h3><p>{use}</p>
          </div>
        ))}
      </div>
      <pre className="code" ref={pre}>{src.slice(0, n)}</pre>
    </section>
  )
}
