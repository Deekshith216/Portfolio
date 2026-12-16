import { useCallback, useRef } from 'react'
import { useInView, useMotionValue, useSpring } from 'framer-motion'

interface Options {
  delay?: number
  tilt?: boolean
}

// Combines scroll-reveal, a cursor-tracked spotlight (via --mx/--my CSS vars
// consumed by the .spotlight utility), and an optional 3D tilt into one hook
// so interactive cards only need a single ref + pointer handlers.
export function useCardEffects<T extends HTMLElement = HTMLDivElement>({ delay = 0, tilt = false }: Options = {}) {
  const ref = useRef<T>(null)
  const isInView = useInView(ref, { once: true, margin: '0px 0px -8% 0px' })

  const rawX = useMotionValue(0)
  const rawY = useMotionValue(0)
  const rotateX = useSpring(rawY, { stiffness: 220, damping: 22 })
  const rotateY = useSpring(rawX, { stiffness: 220, damping: 22 })

  const onMouseMove = useCallback(
    (e: React.MouseEvent<T>) => {
      const el = ref.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      const mx = e.clientX - rect.left
      const my = e.clientY - rect.top
      el.style.setProperty('--mx', `${mx}px`)
      el.style.setProperty('--my', `${my}px`)
      if (tilt) {
        rawX.set((mx / rect.width - 0.5) * 10)
        rawY.set((my / rect.height - 0.5) * -10)
      }
    },
    [tilt, rawX, rawY]
  )

  const onMouseLeave = useCallback(() => {
    if (tilt) {
      rawX.set(0)
      rawY.set(0)
    }
  }, [tilt, rawX, rawY])

  const reveal = {
    initial: { opacity: 0, y: 20 },
    animate: isInView ? { opacity: 1, y: 0 } : {},
    transition: { duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] as const },
  }

  return { ref, reveal, isInView, onMouseMove, onMouseLeave, rotateX, rotateY }
}
