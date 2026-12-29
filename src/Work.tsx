import type { CSSProperties } from 'react'
import { projects } from './data'

type Screen = { menu: string[]; stats: [string, string][]; rows: [string, string][] }
const screens: Screen[] = [
  { menu: ['Sales', 'Products', 'Stock', 'Invoices'], stats: [['Today’s sales', '12,480'], ['Invoices', '96']], rows: [['Milk 1L', 'In stock'], ['Rice 5kg', 'Low stock'], ['Olive oil', 'In stock']] },
  { menu: ['Rooms', 'Bookings', 'Prices'], stats: [['Busy rooms', '6 / 8'], ['Sessions', '23']], rows: [['Room 1', '01:24:10'], ['Room 2', '00:47:32'], ['Room 3', 'Free']] },
  { menu: ['Orders', 'Menu', 'Tables'], stats: [['New orders', '14'], ['Ready', '9']], rows: [['Grilled chicken', 'Cooking'], ['Margherita', 'Ready'], ['Caesar salad', 'New']] },
  { menu: ['Members', 'Attendance', 'Plans'], stats: [['Active members', '240'], ['Checked in', '58']], rows: [['Omar A.', 'Monthly'], ['Mina S.', 'Yearly'], ['Sara M.', 'Renewal due']] },
  { menu: ['Fleet', 'Bookings', 'Customers'], stats: [['Cars out', '17'], ['Available', '11']], rows: [['Sedan 204', 'Booked'], ['SUV 118', 'Available'], ['Hatchback 031', 'Returning']] },
]
const bars = [45, 70, 52, 88, 63, 96, 74]
const color = (c: string) => ({ '--c': c }) as CSSProperties

export default function Work() {
  const work = projects.filter(p => p.kind === 'work')
  const uni = projects.filter(p => p.kind === 'uni')
  return (
    <section id="work">
      <h2>SELECTED WORK</h2>
      {work.map((p, i) => (
        <article key={p.name} className="case" style={{ ...color(p.color), top: 80 + i * 16 }}>
          <div className="info">
            <h3>{p.name}</h3>
            <p>{p.about}</p>
            <ul>{p.stack.split(', ').map(s => <li key={s}>{s}</li>)}</ul>
          </div>
          <div className="win" aria-hidden="true">
            <div className="bar"><i /><i /><i /></div>
            <div className="app">
              <aside>{screens[i].menu.map(m => <span key={m}>{m}</span>)}</aside>
              <div>
                <div className="stats">{screens[i].stats.map(([k, v]) => <div key={k}><small>{k}</small><b>{v}</b></div>)}</div>
                <div className="chart">{bars.map((h, j) => <i key={j} style={{ height: `${bars[(j + i * 2) % 7]}%` }} />)}</div>
                {screens[i].rows.map(([k, v]) => <div key={k} className="line"><span>{k}</span><em>{v}</em></div>)}
              </div>
            </div>
          </div>
        </article>
      ))}
      <h2 className="sub">UNIVERSITY PROJECTS</h2>
      <div className="uni">
        {uni.map(p => (
          <article key={p.name} style={color(p.color)}>
            <b>{p.cover}</b><h3>{p.name}</h3><p>{p.about}</p><small>{p.stack}</small>
          </article>
        ))}
      </div>
    </section>
  )
}
