import { useRef } from 'react'
import { useInView } from 'framer-motion'

// Drives the `.rv` scroll-reveal class from index.css: elements start
// hidden/offset and animate in the first time they enter the viewport.
// Returns a tuple so callers destructure a plain ref (`const [ref, inView] = useReveal()`)
// rather than reaching through a wrapper object's `.ref` property.
export function useReveal<T extends HTMLElement = HTMLDivElement>() {
  const ref = useRef<T>(null)
  const isInView = useInView(ref, { once: true, margin: '0px 0px -10% 0px' })
  return [ref, isInView] as const
}

export function revealClass(isInView: boolean) {
  return `rv${isInView ? ' inview' : ''}`
}
