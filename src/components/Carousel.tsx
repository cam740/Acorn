'use client'

import { Children, type ReactNode, useId } from 'react'
import { Autoplay, Navigation, Pagination } from 'swiper/modules'
import { Swiper, SwiperSlide } from 'swiper/react'

import { ArrowLeft, ArrowRight } from './Icons'

type Preset = 'reviews' | 'posts'

const presets: Record<Preset, object> = {
  reviews: { slidesPerView: 1, spaceBetween: 30, autoHeight: false, breakpoints: { 1024: { slidesPerView: 2, spaceBetween: 30 } } },
  posts: { slidesPerView: 1.1, spaceBetween: 16, breakpoints: { 640: { slidesPerView: 2, spaceBetween: 24 }, 1024: { slidesPerView: 3, spaceBetween: 30 } } },
}

export function Carousel({ children, preset = 'posts', arrows = false }: { children: ReactNode; preset?: Preset; arrows?: boolean }) {
  const slides = Children.toArray(children)
  const id = useId().replace(/:/g, '')
  return (
    <div className="carousel relative">
      <Swiper
        modules={[Pagination, Navigation, Autoplay]}
        pagination={{ clickable: true, el: `.pg-${id}` }}
        navigation={arrows ? { prevEl: `.prev-${id}`, nextEl: `.next-${id}` } : false}
        {...presets[preset]}
      >
        {slides.map((s, i) => (
          <SwiperSlide key={i} className="!h-auto">
            {s}
          </SwiperSlide>
        ))}
      </Swiper>
      <div className={`mt-8 flex items-center ${arrows ? 'justify-between' : 'justify-center'}`}>
        <div className={`pg-${id} !static !w-auto`} />
        {arrows ? (
          <div className="flex gap-3">
            <button type="button" aria-label="Previous" className={`prev-${id} text-black disabled:opacity-30`}>
              <ArrowLeft className="h-6 w-6" />
            </button>
            <button type="button" aria-label="Next" className={`next-${id} text-black disabled:opacity-30`}>
              <ArrowRight className="h-6 w-6" />
            </button>
          </div>
        ) : null}
      </div>
    </div>
  )
}
