import React, { useEffect, useState } from 'react'
import heroImage from '../assets/pngwing-com1.png'
import lotusIcon from '../assets/clip-path-group.png'
import avatars from '../assets/frame-48099847.png'

const Hero = () => {
  const fullText = "Empower your Mind & Body Potential"
  const [text, setText] = useState("")
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setText(fullText.slice(0, index))
      setIndex((prev) => prev + 1)

      if (index > fullText.length) clearInterval(interval)
    }, 60)

    return () => clearInterval(interval)
  }, [index])

  return (
    <section className="w-full bg-white pt-16 sm:pt-20 pb-10 sm:pb-12 lg:min-h-screen overflow-hidden">

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-center justify-between gap-8 sm:gap-10">

        {/* LEFT */}
        <div className="w-full lg:w-1/2 text-center lg:text-left flex flex-col justify-center">

          <div className="relative inline-block">

            <img
              src={lotusIcon}
              alt="Lotus"
              className="absolute -top-2 sm:-top-5 md:-top-6 left-2 sm:left-3 md:left-4 lg:left-[-25px] w-8 sm:w-10 md:w-14 lg:w-16"
            />

            {/* TITLE */}
            <h1 className="
              text-gray-900 font-semibold leading-tight
              font-[Inter]
              text-xl sm:text-2xl md:text-4xl lg:text-5xl xl:text-6xl
              break-words
              max-w-full
              transition-all duration-300
            ">
              {text}
              <span className="text-green-700 animate-pulse">|</span>
            </h1>

          </div>

          {/* DESCRIPTION */}
          <p className="
            text-gray-500
            text-sm sm:text-base md:text-lg
            max-w-md mx-auto lg:mx-0
            mb-6 mt-3
            font-[DM_Sans]
            leading-relaxed
          ">
            Reconnect with your inner peace and elevate your spirit through mindful movement.
          </p>

          {/* BUTTONS */}
          <div className="flex flex-wrap justify-center lg:justify-start gap-3 sm:gap-4 mb-6">

            <button className="
              border-2 border-green-700 text-green-700
              px-4 sm:px-5 py-2
              rounded-md text-sm font-semibold
              hover:bg-green-700 hover:text-white
              transition-all duration-300
              hover:scale-105
            ">
              Get Started →
            </button>

            <button className="
              bg-green-700 text-white
              px-4 sm:px-5 py-2
              rounded-md text-sm font-semibold
              hover:bg-green-800
              transition-all duration-300
              hover:scale-105
            ">
              <a href="#class"></a>View Classes
            </button>

          </div>

          {/* CLIENTS */}
          <div className="flex items-center justify-center lg:justify-start gap-3">
            <img src={avatars} alt="clients" className="h-7 sm:h-8 object-contain" />
            <p className="text-sm font-semibold text-gray-700 font-[DM_Sans]">
              1000+ Happy Clients
            </p>
          </div>

        </div>

        {/* RIGHT */}
        <div className="w-full lg:w-1/2 flex justify-center relative mt-6 lg:mt-0">

          {/* background glow */}
          <div className="absolute w-[180px] sm:w-72 md:w-80 lg:w-96 h-[180px] sm:h-72 md:h-80 bg-green-200 rounded-full blur-3xl opacity-60"></div>

          <div className="relative w-[220px] sm:w-[300px] md:w-[380px] lg:w-[480px] xl:w-[520px]">

            <img
              src={heroImage}
              alt="Yoga"
              className="w-full object-contain block relative z-10 hover:scale-105 transition duration-500"
            />

            {/* yoga mat */}
            <div
              className="
                absolute bottom-0 inset-x-0 mx-auto
                w-full
                h-[12px] sm:h-[18px] md:h-[22px] lg:h-[26px]
                bg-gradient-to-r from-green-800 to-green-900
                shadow-[0_8px_16px_rgba(0,0,0,0.25)]
                z-0
              "
              style={{
                clipPath: 'polygon(10% 0%, 90% 0%, 100% 100%, 20% 100%)',
              }}
            ></div>

          </div>
        </div>

      </div>
    </section>
  )
}

export default Hero