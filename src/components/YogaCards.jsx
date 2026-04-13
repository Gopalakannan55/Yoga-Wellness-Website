import React from 'react'

import heathaYogaImg from '../assets/hetha-yoga.png'
import vinyasaFlowImg from '../assets/vinyasa-flow.png'
import yinYogaImg from '../assets/yin-yoga.png'
import meditationImg from '../assets/meditation.png'
import powerYogaImg from '../assets/power-yoga.png'
import restorativeYogaImg from '../assets/restorative-yoga.png'

const ThreeLeafSVG = () => (
  <svg width="54" height="68" viewBox="0 0 72 90" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ display: 'block' }}>
    <path d="M34 14 C20 10 8 20 10 38 C12 55 30 70 36 82" fill="#3aaa6e" fillOpacity="0.22" />
    <path d="M36 82 C36 82 8 62 10 38 C12 20 22 10 34 14" stroke="#3aaa6e" strokeWidth="2" strokeLinecap="round" fill="none" />
    <path d="M38 14 C50 8 60 18 62 36 C64 54 46 70 36 82" fill="#e9a84c" fillOpacity="0.22" />
    <path d="M36 82 C36 82 64 60 62 36 C60 18 50 8 38 14" stroke="#e9a84c" strokeWidth="2" strokeLinecap="round" fill="none" />
    <line x1="36" y1="13" x2="36" y2="82" stroke="#3aaa6e" strokeWidth="1.6" strokeLinecap="round" />
    <circle cx="36" cy="11" r="4" fill="#3aaa6e" />
    <circle cx="36" cy="11" r="2" fill="#ffffff" />
  </svg>
)

const ThreeLines = () => (
  <svg width="30" height="44" viewBox="0 0 36 52" fill="none">
    <line x1="18" y1="2" x2="18" y2="22" stroke="#3aaa6e" strokeWidth="2.5" strokeLinecap="round" />
    <line x1="10" y1="8" x2="10" y2="32" stroke="#e9a84c" strokeWidth="2.5" strokeLinecap="round" />
    <line x1="26" y1="6" x2="26" y2="28" stroke="#3aaa6e" strokeWidth="2.5" strokeLinecap="round" />
  </svg>
)

const ReadMoreBtn = ({ featured }) => (
  <button
    className={`
      inline-flex items-center gap-2 px-3 sm:px-4 md:px-5 py-[6px] sm:py-[7px]
      text-[10px] sm:text-[11px] md:text-[12px] font-semibold rounded-sm
      transition-all duration-300 cursor-pointer
      hover:scale-105 hover:shadow-lg active:scale-95
      ${featured
        ? 'bg-[#2e7d52] text-white hover:bg-[#256a45]'
        : 'bg-white border border-gray-700 text-gray-800 hover:bg-[#2e7d52] hover:text-white hover:border-[#2e7d52]'}
    `}
  >
    Read More <i className="fa-solid fa-arrow-right-long pl-[10px]"></i>
  </button>
)

const ClassCard = ({ image, title, desc, featured, showDecor }) => (
  <div className="relative flex flex-col bg-white w-full flex-1 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
    {showDecor && (
      <div className="absolute top-2 right-2 z-20 pointer-events-none">
        <ThreeLines />
      </div>
    )}

    <div className="w-full overflow-hidden rounded-tl-[16px] sm:rounded-tl-[20px] md:rounded-tl-[24px] rounded-tr-[16px] sm:rounded-tr-[20px] md:rounded-tr-[24px] h-[140px] sm:h-[160px] md:h-[180px] lg:h-[190px] xl:h-[200px] shrink-0">
      <img
        src={image}
        alt={title}
        className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
      />
    </div>

    <div className="flex flex-col items-center text-center px-2 sm:px-3 md:px-4 pt-2 sm:pt-3 md:pt-4 pb-3 sm:pb-4 md:pb-5 gap-[5px] sm:gap-[6px] md:gap-[8px] flex-grow">
      <h3 className="font-bold text-gray-900 leading-snug text-[12px] sm:text-[13px] md:text-[14px]">
        {title}
      </h3>
      <p className="text-gray-500 text-[10px] sm:text-[11px] md:text-[12px] leading-[1.7] flex-grow">
        {desc}
      </p>
      <ReadMoreBtn featured={featured} />
    </div>
  </div>
)

const YogaCards = () => (
  <section className="w-full bg-white overflow-hidden">
    <div className="py-8 sm:py-10 md:py-12 lg:py-14 px-3 sm:px-5 md:px-8 lg:px-12 xl:px-16 2xl:px-24">

      <div className="text-center mb-6 sm:mb-8 md:mb-10 max-w-[620px] mx-auto">
        <span className="text-[#3aaa6e] text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold">
          Our Classes
        </span>

        <h2 className="font-bold text-gray-900 text-[18px] sm:text-[22px] md:text-[26px] lg:text-[34px] leading-tight mb-2 sm:mb-3">
          Find the Perfect Yoga Practice for You
        </h2>

        <p className="text-[11px] sm:text-[12px] md:text-[13px] lg:text-[14px] text-gray-500 leading-[1.8]">
          At Pranava, we offer a variety of yoga classes tailored to meet every need and experience level.
        </p>
      </div>

      <div className="max-w-[1120px] mx-auto">

        <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-2 sm:gap-3 md:gap-4 mb-3">
          <ClassCard image={heathaYogaImg} title="Hatha Yoga" desc="Build strength, flexibility and balance." featured={true} showDecor />
          <ClassCard image={vinyasaFlowImg} title="Vinyasa Flow" desc="Dynamic flow with breath." />
          <ClassCard image={yinYogaImg} title="Yin Yoga" desc="Deep stretch and relaxation." />
        </div>

        <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-2 sm:gap-3 md:gap-4">
          <ClassCard image={meditationImg} title="Meditation" desc="Inner calm and clarity." />
          <ClassCard image={powerYogaImg} title="Power Yoga" desc="Strength and endurance." />
          <ClassCard image={restorativeYogaImg} title="Restorative Yoga" desc="Deep healing and relaxation." />
        </div>

      </div>
    </div>
  </section>
)

export default YogaCards