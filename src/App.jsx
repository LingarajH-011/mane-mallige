import { useEffect, useRef, useState } from 'react'
import { photos, slides, rooms, objects } from './content.js'
import { useMotion } from './motion.js'

const Lines = ({ items }) => items.map((t) => <span className="l" key={t}>{t}</span>)
const nav = [['#rooms', 'Rooms'], ['#host', 'About'], ['#where', 'Location']]

function Hero() {
  const [n, setN] = useState(0)
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const id = setInterval(() => setN((v) => (v + 1) % slides.length), 3800)
    return () => clearInterval(id)
  }, [])
  return (
    <div className="hero">
      <div className="frame">
        <div className="frame-in">
          {slides.map((s, i) => <img key={i} src={s} alt="" className={i === n ? 'on' : ''} />)}
        </div>
      </div>
      <h1 aria-label="Mane Mallige"><span className="wm w1">MANE</span><span className="wm w2">MALLIGE</span></h1>
      <div className="sub"><p>A heritage homestay in the old lanes of Mysuru</p><a className="btn" href="#book">Book your stay</a></div>
    </div>
  )
}

export default function App() {
  const root = useRef(null)
  const lenis = useMotion(root)
  const [room, setRoom] = useState(rooms[0].name)
  const [error, setError] = useState('')

  const pick = (name) => {
    setRoom(name)
    if (lenis.current) lenis.current.scrollTo('#book')
    else document.getElementById('book').scrollIntoView()
  }
  const submit = (e) => {
    e.preventDefault()
    const f = new FormData(e.target)
    if (f.get('d') <= f.get('a')) return setError('Departure must be after arrival')
    setError('')
    const msg = `Hello, I would like the ${room} at Mane Mallige for ${f.get('g')} guest(s), ${f.get('a')} to ${f.get('d')}.`
    window.open('https://wa.me/?text=' + encodeURIComponent(msg), '_blank', 'noopener')
  }
  const now = new Date()
  const today = new Date(now - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10)

  return (
    <div ref={root}>
      <header>
        <a className="mark" href="#top">Mane Mallige</a>
        <nav>{nav.map(([h, t]) => <a key={h} href={h}>{t}</a>)}<a className="btn" href="#book">Book now</a></nav>
      </header>
      <div className="pill" aria-hidden="true">Enquire ↗</div>

      <main id="top">
        <Hero />

        <section>
          <h2 className="big stag scrub"><Lines items={['Between', 'cool red floors and old teak', 'there is a house', 'where you arrive,', 'slow down and stay']} /></h2>
        </section>
        <div className="expand"><img src={photos.h2} alt="Study with a painted wall and wooden floor" /></div>

        <section id="rooms">
          <div className="head"><p>4 rooms, sample rates per night</p><h2 className="big rise">Rooms</h2></div>
          <div className="rooms">
            {rooms.map((r) => (
              <button className="room" key={r.name} onClick={() => pick(r.name)}>
                <div className="ph"><img src={r.img} alt={r.name} /></div>
                <div className="meta"><span>{r.name}</span><span>{r.guests} guests · {r.rate}</span></div>
              </button>
            ))}
          </div>
        </section>

        <section className="host" id="host">
          <div>
            <h2 className="big rise">Namaskara, come in</h2>
            <p className="rise">Mane means house and mallige means jasmine. This is a family home first, with filter coffee in the morning and someone around to tell you where to eat.</p>
            <p className="rise">The rooms are not staged. They are lived-in spaces with old furniture, soft light and room to settle.</p>
            <a className="btn" href="#book">Book your stay</a>
          </div>
          <div className="ph reveal"><img src={photos.a1} alt="Table and chairs under a sloped ceiling" /></div>
        </section>

        <section className="inter">
          <svg className="arch" viewBox="0 0 400 500" aria-hidden="true">
            <path d="M40 500V200a160 160 0 0 1 320 0v300M80 500V205a120 120 0 0 1 240 0v295M200 85v415M80 300h240" />
          </svg>
          {objects.map((o, i) => <img key={i} className="obj" src={o.img} alt="" style={{ width: `max(${o.w}vw, ${o.w * 7}px)` }} data-x={o.x} data-y={o.y} />)}
          <h2 className="big">Feel at home, slowly</h2>
        </section>

        <div className="day-zone">
          <section>
            <h2 className="big stag scrub"><Lines items={['We believe', 'a house you stay in', 'for two nights deserves', 'the same care', 'as your own']} /></h2>
          </section>
          <div className="expand"><img src={photos.h1} alt="Sunlit room with a writing desk" /></div>
          <section>
            <h2 className="big rise">What we keep to</h2>
            <div className="points">
              <article><h3>Design</h3><p>Calm colours, natural materials and nothing that does not earn its place</p></article>
              <article><h3>Warmth</h3><p>A host nearby, hot coffee and directions that come with opinions</p></article>
              <article><h3>Old things</h3><p>Teak, brass and cane, repaired and kept in use</p></article>
            </div>
          </section>
          <section className="where" id="where">
            <div>
              <h2 className="big rise">In old Mysuru</h2>
              <p className="rise">Picture mornings that start at the flower market and evenings that end near the palace. The exact address here is a placeholder for this concept.</p>
              <a className="btn" href="#book">Book now</a>
            </div>
            <div className="ph reveal"><img src={photos.h3} alt="Dining room seen through a doorway" /></div>
          </section>
        </div>

        <section id="book">
          <h2 className="big rise">Book your stay</h2>
          <form onSubmit={submit}>
            <label>Arrival<input type="date" name="a" min={today} required /></label>
            <label>Departure<input type="date" name="d" min={today} required /></label>
            <label>Guests<select name="g" defaultValue="2"><option>1</option><option>2</option><option>3</option><option>4</option></select></label>
            <label>Room<select value={room} onChange={(e) => setRoom(e.target.value)}>{rooms.map((r) => <option key={r.name}>{r.name}</option>)}</select></label>
            <button className="btn">Ask on WhatsApp</button>
          </form>
          <p className="error" role="alert">{error}</p>
        </section>
      </main>

      <footer>
        <div className="cols">
          <div>{nav.map(([h, t]) => <a key={h} href={h}>{t}</a>)}</div>
          <div>hello@example.com<br />Mysuru, Karnataka</div>
        </div>
        <div className="giant" aria-hidden="true"><span>MANE</span><span>MALLIGE</span></div>
        <p className="note">Concept project. Mane Mallige is not a real hotel. Rooms, rates and contact details are samples. Placeholder photos are from casamomo.at and the layout is inspired by that site. Redesign passes follow unslop by Damir Sokolovsky, github.com/heydamir/unslop (CC BY 4.0).</p>
      </footer>
    </div>
  )
}
