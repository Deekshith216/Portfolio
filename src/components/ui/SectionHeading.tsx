import { useReveal, revealClass } from '../../hooks/useReveal.ts'

interface SectionHeadingProps {
  eyebrow: string
  title: string
  description?: string
}

export default function SectionHeading({ eyebrow, title, description }: SectionHeadingProps) {
  const [ebRef, ebInView] = useReveal<HTMLDivElement>()
  const [headingRef, headingInView] = useReveal<HTMLHeadingElement>()
  const [subRef, subInView] = useReveal<HTMLParagraphElement>()

  return (
    <>
      <div ref={ebRef} className={`eb ${revealClass(ebInView)}`}>
        {eyebrow}
      </div>
      <h2 ref={headingRef} className={`h2 ${revealClass(headingInView)}`}>
        {title}
      </h2>
      {description && (
        <p ref={subRef} className={`sub ${revealClass(subInView)}`}>
          {description}
        </p>
      )}
    </>
  )
}
