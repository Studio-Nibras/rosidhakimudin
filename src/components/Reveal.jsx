import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap } from '../animations/gsap'

export default function Reveal({ children, className = '', delay = 0 }) {
  const ref = useRef(null)
  useGSAP(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    gsap.fromTo(ref.current, { y: 34, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.9, delay, ease: 'power3.out', scrollTrigger: { trigger: ref.current, start: 'top 88%', once: true } })
  }, { scope: ref })
  return <div ref={ref} className={className}>{children}</div>
}
