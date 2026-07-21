'use client'

import { CSSProperties, ReactNode, useEffect, useRef, useState } from 'react'

type EditableRevealProps = {
  index?: number
  className?: string
  children: ReactNode
}

export function EditableReveal({
  index = 0,
  className = '',
  children,
}: EditableRevealProps) {
  const ref = useRef<HTMLDivElement | null>(null)
  const [mounted, setMounted] = useState(false)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    setMounted(true)
    const node = ref.current
    if (!node) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { rootMargin: '0px 0px -10% 0px', threshold: 0.12 },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      className={`editable-reveal ${className}`}
      data-mounted={mounted ? 'true' : 'false'}
      data-visible={visible ? 'true' : 'false'}
      style={{ '--editable-reveal-index': index } as CSSProperties}
    >
      {children}
    </div>
  )
}
