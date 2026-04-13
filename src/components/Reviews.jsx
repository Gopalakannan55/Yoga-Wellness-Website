import React, { useState, useRef } from 'react'
import client1 from '../assets/client1.png'
import client2 from '../assets/client2.png'
import client3 from '../assets/client3.png'
import startQuote from '../assets/start-quote.png'
import endQuote from '../assets/end-quote.png'

const testimonials = [
  { id: 0, image: client1, text: "I've reached a place where true wellness matters most. Our bodies are sacred — they are our responsibility. Nourish it with mindful movement, clean living, and loving care. Your body will return the gift." },
  { id: 1, image: client2, text: "I've reached a place where true wellness matters most. Our bodies are sacred — they are our responsibility. Nourish it with mindful movement, clean living, and loving care. Your body will return the gift." },
  { id: 2, image: client3, text: "I've reached a place where true wellness matters most. Our bodies are sacred — they are our responsibility. Nourish it with mindful movement, clean living, and loving care. Your body will return the gift." },
  { id: 3, image: client1, text: "I've reached a place where true wellness matters most. Our bodies are sacred — they are our responsibility. Nourish it with mindful movement, clean living, and loving care. Your body will return the gift." },
  { id: 4, image: client2, text: "I've reached a place where true wellness matters most. Our bodies are sacred — they are our responsibility. Nourish it with mindful movement, clean living, and loving care. Your body will return the gift." },
]

const Reviews = () => {
  const [activeIndex, setActiveIndex] = useState(0)

  const touchStartX = useRef(0)
  const touchEndX = useRef(0)

  const handlePrev = () =>
    setActiveIndex((prev) => Math.max(0, prev - 1))

  const handleNext = () =>
    setActiveIndex((prev) => Math.min(testimonials.length - 1, prev + 1))

  const onTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX
  }

  const onTouchMove = (e) => {
    touchEndX.current = e.touches[0].clientX
  }

  const onTouchEnd = () => {
    const distance = touchStartX.current - touchEndX.current

    if (distance > 50) handleNext()
    if (distance < -50) handlePrev()
  }

  const visibleIndices = [activeIndex - 1, activeIndex, activeIndex + 1]
    .filter((i) => i >= 0 && i < testimonials.length)

  return (
    <section className="w-full bg-white py-10 sm:py-12 md:py-14 lg:py-16 xl:py-20 px-3 sm:px-4 md:px-6 overflow-hidden">

      <div className="max-w-[1100px] mx-auto">

        <h2 className="text-[#3aaa6e] text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-center mb-2">
          What Our Clients Say
        </h2>

        <p className="text-gray-500 text-[11px] sm:text-[12px] md:text-sm text-center mb-10 max-w-[600px] mx-auto">
          Discover how Pranava Yoga has transformed lives through mindful movement and inner peace.
        </p>

        {/* SLIDER */}
        <div
          className="flex sm:flex-row flex-row items-stretch justify-center gap-4 sm:gap-4 lg:gap-6 overflow-x-auto sm:overflow-visible scroll-smooth"
          onTouchStart={onTouchStart}
          onTouchMove={onTouchMove}
          onTouchEnd={onTouchEnd}
        >

          {visibleIndices.map((idx) => {
            const t = testimonials[idx]
            const isCenter =
              idx === visibleIndices[Math.floor(visibleIndices.length / 2)]

            return (
              <div
                key={t.id}
                className="relative flex flex-col min-w-[85%] sm:min-w-0 sm:flex-1
                transition-all duration-300 hover:-translate-y-2 hover:scale-[1.02]"
                style={{
                  background: isCenter ? '#e8f5e9' : '#ffffff',
                  border: '2px solid',
                  borderColor: isCenter ? '#81c784' : '#c8e6c9',
                  borderRadius: '12px',
                  padding: '32px 20px 20px',
                  marginTop: '40px',
                }}
              >
                <div className="absolute top-[-50px] left-4">
                  <img
                    src={t.image}
                    alt="Client"
                    className="w-[76px] h-[76px] rounded-full object-cover border-[3px] border-white shadow-md"
                  />
                </div>

                <img src={startQuote} alt="open" className="w-6 h-6 mb-3" />

                <p className="text-gray-600 text-[11px] sm:text-[12px] md:text-sm text-center flex-1">
                  {t.text}
                </p>

                <div className="flex justify-end mt-3">
                  <img src={endQuote} alt="close" className="w-6 h-6" />
                </div>
              </div>
            )
          })}
        </div>

        {/* DOTS + ARROWS */}
        <div className="flex items-center justify-center gap-4 mt-6">

          <button
            onClick={handlePrev}
            disabled={activeIndex === 0}
            className="text-[#2d6a4f] text-4xl hover:scale-125 transition disabled:opacity-30"
          >
            ‹
          </button>

          <div className="flex items-center gap-2">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setActiveIndex(i)}
                className="rounded-full transition-all duration-300 hover:scale-125"
                style={{
                  width: i === activeIndex ? 14 : 9,
                  height: i === activeIndex ? 14 : 9,
                  background: i === activeIndex ? '#2d6a4f' : '#ccc'
                }}
              />
            ))}
          </div>

          <button
            onClick={handleNext}
            disabled={activeIndex === testimonials.length - 1}
            className="text-[#2d6a4f] text-4xl hover:scale-125 transition disabled:opacity-30"
          >
            ›
          </button>

        </div>
      </div>
    </section>
  )
}

export default Reviews