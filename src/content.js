// Edit text, rooms and photos here. Everything is sample content.
import h1 from './assets/h1.webp'
import h2 from './assets/h2.webp'
import h3 from './assets/h3.webp'
import r1 from './assets/r1.webp'
import r2 from './assets/r2.webp'
import r3 from './assets/r3.webp'
import r4 from './assets/r4.webp'
import a1 from './assets/a1.webp'
import lamp from './assets/lamp.webp'
import chair from './assets/chair.webp'
import pillow from './assets/pillow.webp'
import painting from './assets/painting.webp'
import radio from './assets/radio.webp'
import jug from './assets/jug.webp'
import lily from './assets/lily.webp'
import cactus from './assets/cactus.webp'

export const photos = { h1, h2, h3, a1 }
export const slides = [h1, h2, h3]
export const rooms = [
  { name: 'Courtyard room', guests: 2, rate: '₹3,200', img: r1 },
  { name: 'Teak suite', guests: 3, rate: '₹4,800', img: r2 },
  { name: 'Family room', guests: 4, rate: '₹5,500', img: r3 },
  { name: 'Garden room', guests: 2, rate: '₹3,600', img: r4 },
]
// x, y: where each object drifts to, as a share of the screen. w: width in vw
export const objects = [
  { img: chair, x: -0.36, y: -0.24, w: 15 },
  { img: lamp, x: 0.34, y: 0.14, w: 13 },
  { img: pillow, x: -0.34, y: 0.28, w: 16 },
  { img: lily, x: 0.32, y: -0.28, w: 12 },
  { img: radio, x: -0.4, y: 0.06, w: 14 },
  { img: jug, x: 0.2, y: -0.34, w: 10 },
  { img: cactus, x: -0.12, y: 0.36, w: 8 },
  { img: painting, x: 0.4, y: 0.3, w: 11 },
]
