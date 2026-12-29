import { useCallback, useState } from 'react'
import Intro from './Intro'
import Cursors from './Cursors'
import Work from './Work'
import Languages from './Languages'
import hero from './assets/hero.webp'
import photo from './assets/photo.jpg'

const links = [['Instagram', 'https://www.instagram.com/_.sokr000'], ['GitHub', 'https://github.com/kirolos-programmer'], ['LinkedIn', 'https://www.linkedin.com']]
const skills = [['Front end', 'React, JavaFX'], ['Back end', 'Java, Spring Boot, Node.js'], ['Data', 'MySQL, MongoDB, Firebase']]
const soft = ['Communication', 'Problem solving', 'Teamwork', 'Time management', 'Adaptability', 'Attention to detail']

export default function App() {
  const [intro, setIntro] = useState(true)
  const done = useCallback(() => setIntro(false), [])
  return (
    <>
      {intro && <Intro onDone={done} />}
      <Cursors />
      <nav><a href="#">SOKR<b>.</b></a><div>{['Work', 'About', 'Skills', 'Contact'].map(x => <a key={x} href={`#${x.toLowerCase()}`}>{x}</a>)}</div></nav>
      <header className="hero">
        <div className="big" aria-hidden="true">PORTFOLIO</div>
        <img className="me" src={hero} alt="Kirolos Sokr" />
        <div className="fade" />
        <div className="intro">
          <div className="hi">Hi, I’m</div><h1>KIROLOS SOKR<b>.</b></h1>
          <p><strong>Full Stack Developer</strong><br />I turn ideas into working, scalable software.</p>
          <a className="btn" href="#work">See my work</a>
        </div>
        <div className="nums">11<small>projects</small>05<small>work systems</small>06<small>university builds</small></div>
      </header>
      <div className="tape"><div>{'REACT ✦ SPRING BOOT ✦ JAVA ✦ NODE.JS ✦ MYSQL ✦ MONGODB ✦ FIREBASE ✦ '.repeat(6)}</div></div>
      <Work />
      <section id="about" className="two">
        <h2>CODE WITH<br /><b>PURPOSE.</b></h2>
        <img className="photo" src={photo} alt="Kirolos Sokr by the pool in the evening" />
        <p>I am a Full Stack Developer with a strong academic background in computer science. I have built university projects focusing on web applications, databases and system design. I enjoy turning ideas into functional, scalable software.</p>
      </section>
      <Languages />
      <section id="skills">
        <h2>WHAT I BUILD WITH</h2>
        {skills.map(([a, b]) => <div key={a} className="row"><h3>{a}</h3><p>{b}</p></div>)}
        <div className="chips">{soft.map(s => <span key={s}>{s}</span>)}</div>
      </section>
      <footer id="contact">
        <h2>LET’S BUILD<span>TOGETHER.</span></h2>
        <div className="links">{links.map(([n, u]) => <a key={n} className="btn" href={u} target="_blank" rel="noreferrer">{n}</a>)}</div>
        <p>© 2026 Kirolos Sokr</p>
      </footer>
    </>
  )
}
