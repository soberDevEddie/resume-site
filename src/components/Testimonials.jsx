import { Swiper, SwiperSlide } from 'swiper/react'
import { Pagination } from 'swiper/modules'
import resume from '../data/resume'
import SectionHead from './SectionHead'

export default function Testimonials() {
  const { testimonials } = resume
  if (!testimonials.length) return null
  return (
    <section id="testimonial" className="section">
      <div className="wrap wrap-narrow">
        <SectionHead eyebrow="Testimonials" title="What people *say*" />
        <Swiper className="testimonial-swiper" modules={[Pagination]} slidesPerView={1} spaceBetween={20} pagination={{ clickable: true }}>
          {testimonials.map((t, i) => (
            <SwiperSlide key={i}>
              <figure className="card-soft testimonial">
                <blockquote>{t.quote}</blockquote>
                <figcaption>
                  {t.author}
                  {t.org ? `, ${t.org}` : ''}
                </figcaption>
              </figure>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  )
}
