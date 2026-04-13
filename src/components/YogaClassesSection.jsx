import React from 'react'

import bodyBalanceImg from '../assets/body-balance.png'
import relaxationImg from '../assets/relaxation.png'
import mindfulImg from '../assets/mindful-cardio.png'
import powerYogaImg from '../assets/power-yoga.png'

const ReadMore = () => (
  <button className="flex items-center justify-center w-[120px] sm:w-[130px] md:w-[140px] lg:w-[150px] h-[34px] sm:h-[36px] md:h-[38px] lg:h-[40px]  md:ml-[30px] lg:ml-[40px]
    border border-black text-xs sm:text-sm font-medium p-[10px]
    transition-all duration-300 hover:scale-105 hover:-translate-y-1 hover:shadow-lg hover:bg-black hover:text-white lg:ml-[50px]">
    Read More <i className="fa-solid fa-arrow-right-long pl-[10px]"></i>
  </button>
)

const TextCard = ({ title, desc, bg, side }) => {
  return (
    <div className={`
      flex flex-col justify-center
      h-full min-h-[160px] sm:min-h-[180px] md:min-h-[200px] lg:h-[230px] py-4 sm:py-5 md:py-6 ${bg}
      ${side === 'right' ? 'rounded-l-xl' : ''}
      ${side === 'left' ? 'rounded-r-xl' : ''}
    `}>
      <h3 className="font-bold text-gray-900 text-[13px] sm:text-[14px] md:text-[16px] lg:text-[18px] mb-1.5 sm:mb-2 md:mb-3 pl-4 sm:pl-6 md:pl-[50px] pr-4 sm:pr-5">
        {title}
      </h3>
      <p className="text-gray-500 text-[11px] sm:text-[12px] md:text-[13px] lg:text-[14px] leading-5 sm:leading-6 mb-3 sm:mb-4 md:mb-5 pl-4 sm:pl-6 md:pl-[50px] pr-4 sm:pr-5">
        {desc}
      </p>
      <ReadMore />
    </div>
  )
}

const rows = [
  {
    id: 1,
    image: bodyBalanceImg,
    title: 'Body Balance Yoga',
    desc: 'Awaken strength and flexibility through dynamic yoga flows. Find your full body balance and experience powerful sequences designed to energize your body and mind.',
    bg: 'bg-[#FFF1CF]',
    imageLeft: true,
  },
  {
    id: 2,
    image: relaxationImg,
    title: 'Relaxation Programs',
    desc: 'Balance tension and calm your mind with guided relaxation and meditation practices. These sessions help reduce stress, improve sleep quality, and bring mental clarity.',
    bg: 'bg-[#F0FFCF]',
    imageLeft: false,
  },
  {
    id: 3,
    image: mindfulImg,
    title: 'Mindful Cardio Flow',
    desc: 'Boost your vitality with energizing Vinyasa yoga sequences designed for heart health and stamina. Improve breathing patterns, circulation, and endurance.',
    bg: 'bg-[#CFFFE8]',
    imageLeft: true,
  },
  {
    id: 4,
    image: powerYogaImg,
    title: 'Power Yoga Pro',
    desc: 'Challenge your limits and build endurance with our powerful yoga sessions crafted for strength and agility. Enhance flexibility, muscle tone, and overall fitness.',
    bg: 'bg-[#CFEBFF]',
    imageLeft: false,
  },
]

const YogaClassesSection = () => {
  return (
    <section className="w-full bg-white py-6 sm:py-8 md:py-[40px]">
      <div className="max-w-[1400px] mx-auto flex flex-col gap-3 sm:gap-4 md:gap-5 px-1">

        {rows.map((row, index) => (
          <div key={row.id} className="flex w-full gap-2 sm:gap-3 md:gap-4 flex-col sm:flex-row">

            {index === 0 ? (
              <>
                <div className="w-full sm:w-[60%] overflow-hidden">
                  <img
                    src={row.image}
                    alt=""
                    className="w-full h-[160px] sm:h-[190px] md:h-[210px] lg:h-[230px] object-cover rounded-r-xl transition-transform duration-500 hover:scale-[1.015]"
                  />
                </div>
                <div className="w-full sm:w-[40%]">
                  <TextCard {...row} side="right" />
                </div>
              </>
            ) : (
              row.imageLeft ? (
                <>
                  <div className="w-full sm:w-1/2 overflow-hidden">
                    <img
                      src={row.image}
                      alt=""
                      className="w-full h-[160px] sm:h-[190px] md:h-[210px] lg:h-[230px] object-cover rounded-r-xl transition-transform duration-500 hover:scale-[1.015]"
                    />
                  </div>
                  <div className="w-full sm:w-1/2">
                    <TextCard {...row} side="right" />
                  </div>
                </>
              ) : (
                <>
                  <div className="w-full sm:hidden overflow-hidden">
                    <img
                      src={row.image}
                      alt=""
                      className="w-full h-[160px] object-cover rounded-r-xl transition-transform duration-500 hover:scale-[1.015]"
                    />
                  </div>

                  <div className="w-full sm:w-1/2">
                    <TextCard {...row} side="left" />
                  </div>

                  <div className="hidden sm:block sm:w-1/2 overflow-hidden">
                    <img
                      src={row.image}
                      alt=""
                      className="w-full h-[190px] md:h-[210px] lg:h-[230px] object-cover rounded-l-xl transition-transform duration-500 hover:scale-[1.015]"
                    />
                  </div>
                </>
              )
            )}

          </div>
        ))}

      </div>
    </section>
  )
}

export default YogaClassesSection