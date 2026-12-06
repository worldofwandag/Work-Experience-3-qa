'use client'

import { useState } from 'react'
import type { Testimonial } from '@/lib/types'

// The only part of the testimonials section that responds to clicks,
// so it's the only part that runs in the browser.
export default function TestimonialCarousel({ testimonials }: { testimonials: Testimonial[] }) {
  const [slide, setSlide] = useState(0)
  const current = testimonials[slide]

  function previous() {
    setSlide((index) => (index === 0 ? testimonials.length - 1 : index - 1))
  }

  function next() {
    setSlide((index) => (index === testimonials.length - 1 ? 0 : index + 1))
  }

  if (!current) return null

  return (
    <div className="carousel" aria-roledescription="carousel">
      <blockquote>&ldquo;{current.quote}&rdquo;</blockquote>
      <p className="carousel__who">
        {current.name}, {current.business}
      </p>
      <div className="carousel__controls">
        <button type="button" className="btn btn--ghost" onClick={previous} aria-label="Previous testimonial">
          &larr;
        </button>
        <div className="carousel__dots" aria-hidden="true">
          {testimonials.map((item, index) => (
            <span key={item.name} className={`carousel__dot ${index === slide ? 'carousel__dot--active' : ''}`} />
          ))}
        </div>
        <button type="button" className="btn btn--ghost" onClick={next} aria-label="Next testimonial">
          &rarr;
        </button>
      </div>
    </div>
  )
}
