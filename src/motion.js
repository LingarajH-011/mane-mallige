// All scroll and text animation lives here. Change durations and eases to taste.
import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import Lenis from 'lenis'

gsap.registerPlugin(ScrollTrigger, SplitText)

export function useMotion(root) {
  const lenisRef = useRef(null)

  useEffect(() => {
    let dead = false
    let mm
    const cleanups = []

    document.fonts.ready.then(() => {
      if (dead) return
      const q = gsap.utils.selector(root)

      // header mark and day/night colours work with or without motion
      const base = gsap.context(() => {
        ScrollTrigger.create({ start: () => innerHeight * 0.7, end: 'max', toggleClass: { targets: document.body, className: 'scrolled' } })
      }, root)
      cleanups.push(() => base.revert())

      mm = gsap.matchMedia(root)
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        // smooth scroll
        const lenis = new Lenis({ lerp: 0.085, anchors: true })
        lenisRef.current = lenis
        lenis.on('scroll', ScrollTrigger.update)
        const raf = (t) => lenis.raf(t * 1000)
        gsap.ticker.add(raf)
        gsap.ticker.lagSmoothing(0)

        // pinned section first so later positions account for it
        const inter = q('.inter')[0]
        const fly = gsap.timeline({
          defaults: { ease: 'none' },
          scrollTrigger: { trigger: inter, start: 'top top', end: '+=260%', pin: true, scrub: 0.6, refreshPriority: 1, invalidateOnRefresh: true },
        })
        q('.obj').forEach((o, i) => {
          const at = i * 0.42
          fly.fromTo(o,
            { xPercent: -50, yPercent: -50, x: () => o.dataset.x * innerWidth * 0.12, y: () => o.dataset.y * innerHeight * 0.12, scale: 0.1 },
            { x: () => o.dataset.x * innerWidth * 1.7, y: () => o.dataset.y * innerHeight * 1.7, scale: 2.4, duration: 2, ease: 'power1.in' }, at)
          fly.fromTo(o, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.4 }, at)
        })
        fly.fromTo(q('.arch'), { scale: 0.6, autoAlpha: 0.1 }, { scale: 2, autoAlpha: 0.35, duration: fly.duration() }, 0)

        // opening: words sit mid-screen, then part as the photo grows
        if (scrollY < 20) {
          lenis.stop()
          const [a, b] = q('.wm')
          const stacked = innerWidth < 700
          const gap = innerWidth * 0.03
          const k = stacked ? 1 : Math.min(1, (innerWidth * 0.86 - gap) / (a.offsetWidth + b.offsetWidth))
          const mid = (el, side) => {
            const r = el.getBoundingClientRect()
            const total = (a.offsetWidth + b.offsetWidth) * k + gap
            const cx = stacked ? innerWidth / 2 : side < 0 ? (innerWidth - total) / 2 + (r.width * k) / 2 : (innerWidth + total) / 2 - (r.width * k) / 2
            const cy = innerHeight / 2 + (stacked ? (side * r.height) / 2 : 0)
            return { x: cx - (r.left + r.width / 2), y: cy - (r.top + r.height / 2), scale: k }
          }
          const A = mid(a, -1)
          const B = mid(b, 1)
          gsap.timeline({ onComplete: () => lenis.start() })
            .from([a, b], { autoAlpha: 0, duration: 0.7, ease: 'power2.out' })
            .from(a, { ...A, duration: 1.5, ease: 'expo.inOut' }, 0.9)
            .from(b, { ...B, duration: 1.5, ease: 'expo.inOut' }, 0.9)
            .fromTo(q('.frame'), { clipPath: 'inset(38% 40% 38% 40% round 30vmax)', autoAlpha: 0 }, { clipPath: 'inset(0% 0% 0% 0% round 0vmax)', autoAlpha: 1, duration: 1.7, ease: 'expo.inOut' }, 0.9)
            .from(q('.sub, header'), { autoAlpha: 0, y: 12, duration: 0.7 }, 2.2)
        }

        // hero drifts away more slowly than the page
        gsap.to(q('.frame-in'), { yPercent: 22, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } })

        // headings and paragraphs rise out of a mask, line by line
        q('.rise').forEach((el) => {
          SplitText.create(el, {
            type: 'lines', mask: 'lines', autoSplit: true, linesClass: 'line',
            onSplit: (s) => gsap.from(s.lines, { yPercent: 110, duration: 1.1, stagger: 0.09, ease: 'power4.out', scrollTrigger: { trigger: el, start: 'top 88%' } }),
          })
        })

        // big statements light up letter by letter, tied to scroll
        q('.scrub').forEach((el) => {
          const s = SplitText.create(el.querySelectorAll('.l'), { type: 'words,chars' })
          gsap.fromTo(s.chars, { opacity: 0.14 }, { opacity: 1, stagger: 0.05, ease: 'none', scrollTrigger: { trigger: el, start: 'top 80%', end: 'bottom 55%', scrub: 0.5 } })
        })

        // rounded photo grows to full width
        q('.expand').forEach((el) => {
          gsap.fromTo(el, { clipPath: 'inset(0% 22% 0% 22% round 8vw)' }, { clipPath: 'inset(0% 0% 0% 0% round 0vw)', ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'top 8%', scrub: true } })
          gsap.fromTo(el.firstElementChild, { yPercent: -12, scale: 1.25 }, { yPercent: 12, scale: 1.25, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true } })
        })

        q('.reveal').forEach((el) => {
          gsap.fromTo(el, { clipPath: 'inset(35% 14% 0% 14% round 6vw)' }, { clipPath: 'inset(0% 0% 0% 0% round 0vw)', ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'top 25%', scrub: true } })
          gsap.fromTo(el.firstElementChild, { yPercent: -8, scale: 1.18 }, { yPercent: 8, scale: 1.18, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true } })
        })

        q('.room').forEach((el) => {
          gsap.from(el, { y: 80, autoAlpha: 0, duration: 1.1, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 92%' } })
          gsap.fromTo(el.querySelector('img'), { yPercent: -7, scale: 1.16 }, { yPercent: 7, scale: 1.16, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true } })
        })

        gsap.from(q('.points article'), { y: 120, autoAlpha: 0, duration: 1.1, stagger: 0.14, ease: 'power3.out', scrollTrigger: { trigger: '.points', start: 'top 85%' } })

        // footer name slides in from both sides and settles
        q('.giant span').forEach((el, i) => {
          gsap.fromTo(el, { xPercent: i ? 35 : -35, yPercent: 40 }, {
            xPercent: 0, yPercent: 0, ease: 'none',
            scrollTrigger: { trigger: 'footer', start: 'top bottom', end: 'bottom bottom', scrub: 0.8 },
          })
        })

        return () => { gsap.ticker.remove(raf); lenis.destroy(); lenisRef.current = null }
      })

      // cream "daytime" section: the whole page fades colour
      const day = gsap.context(() => {
        ScrollTrigger.create({ trigger: '.day-zone', start: 'top 40%', end: 'bottom 45%', toggleClass: { targets: document.body, className: 'day' } })
      }, root)
      cleanups.push(() => day.revert())

      // label that trails the cursor over rooms
      const pill = q('.pill')[0]
      const x = gsap.quickTo(pill, 'x', { duration: 0.45, ease: 'power3' })
      const y = gsap.quickTo(pill, 'y', { duration: 0.45, ease: 'power3' })
      q('.room').forEach((c) => {
        const move = (e) => { x(e.clientX + 14); y(e.clientY + 14) }
        const on = (e) => { gsap.set(pill, { x: e.clientX + 14, y: e.clientY + 14 }); move(e); pill.classList.add('show') }
        const off = () => pill.classList.remove('show')
        c.addEventListener('pointerenter', on)
        c.addEventListener('pointermove', move)
        c.addEventListener('pointerleave', off)
        cleanups.push(() => { c.removeEventListener('pointerenter', on); c.removeEventListener('pointermove', move); c.removeEventListener('pointerleave', off) })
      })

      ScrollTrigger.sort()
      ScrollTrigger.refresh()
    })

    return () => { dead = true; mm?.revert(); cleanups.forEach((f) => f()) }
  }, [root])

  return lenisRef
}
