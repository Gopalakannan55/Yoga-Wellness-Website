import React from 'react'
import meditationLady from '../assets/meditation-lady.png'
import trainersIcon from '../assets/trainers-icon.png'
import branchesIcon from '../assets/branches-icon.png'
import happyIcon from '../assets/happy-icon.png'
import classesIcon from '../assets/classes-icon.png'
import heartIcon from '../assets/heart-icon.png'

const MeditationSection = () => {
  return (
    <section className="w-full bg-white py-10 sm:py-12 md:py-14 lg:py-16 xl:py-20 overflow-hidden">

      {/* MOBILE / TABLET */}
      <div className="lg:hidden flex flex-col items-center gap-6 sm:gap-8 px-4 sm:px-6 md:px-8 animate-[fadeIn_0.8s_ease]">

        {/* Stats */}
        <div className="flex flex-wrap justify-center gap-5 sm:gap-8 md:gap-10 w-full">
          {[
            { img: trainersIcon, num: "60+", label: "Personal Trainers" },
            { img: branchesIcon, num: "70+", label: "Branches" },
            { img: happyIcon, num: "860+", label: "Happy Customers" },
            { img: classesIcon, num: "52+", label: "Weekly Classes" },
          ].map((item, i) => (
            <div key={i} className="flex flex-col items-center gap-1 sm:gap-2 hover:scale-105 transition">
              <img src={item.img} className="w-8 h-8 sm:w-10 sm:h-10 object-contain" />
              <h3 className="text-[#1a1a1a] text-2xl sm:text-3xl font-bold font-[Inter]">
                {item.num}
              </h3>
              <p className="text-[#333] text-xs sm:text-sm font-[DM_Sans]">
                {item.label}
              </p>
            </div>
          ))}
        </div>

        {/* Image (NO LOOP ANIMATION) */}
        <div className="relative flex items-center justify-center w-full max-w-[300px] sm:max-w-[360px] md:max-w-[440px] animate-[fadeIn_1s_ease]">

          <div className="absolute inset-0 flex items-center justify-center z-0 opacity-20">
            <svg viewBox="0 0 500 500" width="280" height="280">
              {[240,210,180,150,120,90,60,30].map((r, i) =>
                <circle key={i} cx="250" cy="250" r={r} fill="none" stroke="#4a9e6b" strokeWidth="0.8" />
              )}
            </svg>
          </div>

          <img
            src={meditationLady}
            className="relative z-10 w-full object-contain hover:scale-105 transition duration-500"
          />

          <div className="absolute right-[-8px] top-[45%] z-20 bg-[#659180] rounded-xl px-2 py-1 flex items-center gap-1 animate-[fadeIn_1.2s_ease]">
            <img src={heartIcon} className="w-5 h-5 sm:w-7 sm:h-7" />
            <div>
              <p className="text-white text-[10px] font-[Inter] font-bold">Heart Rate</p>
              <p className="text-white text-[10px] font-[DM_Sans]">168 bpm</p>
            </div>
          </div>
        </div>
      </div>

      {/* DESKTOP */}
      <div className="hidden lg:flex flex-row items-center justify-between w-full animate-[fadeIn_1s_ease]">

        {/* Left */}
        <div className="flex flex-col gap-16 items-start flex-shrink-0">

          <div className="bg-[#d4c98a] rounded-r-2xl pr-10 py-8 flex flex-col items-end w-[300px] xl:w-[340px] 2xl:w-[400px] hover:scale-[1.02] transition">
            <img src={trainersIcon} className="w-12 h-12 object-contain mr-4" />
            <h3 className="text-[#1a1a1a] text-4xl font-bold font-[Inter]">60+</h3>
            <p className="text-[#333] text-sm font-[DM_Sans]">Personal Trainers</p>
          </div>

          <div className="flex flex-col items-center gap-2 w-[460px] xl:w-[540px] 2xl:w-[630px] hover:scale-[1.02] transition">
            <img src={branchesIcon} className="w-12 h-12 object-contain" />
            <h3 className="text-[#1a1a1a] text-4xl font-bold font-[Inter]">70+</h3>
            <p className="text-[#333] text-sm font-[DM_Sans]">Branches</p>
          </div>
        </div>

        {/* Center (NO FLOAT LOOP) */}
        <div className="relative flex items-center justify-center flex-1 min-h-[500px] ml-[-50px] animate-[fadeIn_1s_ease]">

          <img
            src={meditationLady}
            className="relative z-10 w-full max-w-[420px] xl:max-w-[500px] object-contain hover:scale-105 transition duration-500"
          />

          <div className="absolute right-[-25%] top-[45%] z-20 bg-[#659180] rounded-xl px-4 py-2 flex items-center gap-2 animate-[fadeIn_1.2s_ease]">
            <img src={heartIcon} className="w-9 h-9 object-contain" />
            <div>
              <p className="text-white text-xs font-[Inter] font-bold">Heart Rate</p>
              <p className="text-white text-xs font-[DM_Sans]">168 bpm</p>
            </div>
          </div>
        </div>

        {/* Right */}
        <div className="flex flex-col gap-16 items-center flex-shrink-0 pr-6 lg:pr-10">

          <div className="flex flex-col items-center gap-2 w-[300px] xl:w-[380px] 2xl:w-[450px] hover:scale-[1.02] transition">
            <img src={happyIcon} className="w-10 h-10 object-contain" />
            <h3 className="text-[#1a1a1a] text-4xl font-bold font-[Inter]">860+</h3>
            <p className="text-[#333] text-sm font-[DM_Sans]">Happy Customers</p>
          </div>

          <div className="flex flex-col items-center gap-2 w-[200px] xl:w-[250px] hover:scale-[1.02] transition">
            <img src={classesIcon} className="w-10 h-10 object-contain" />
            <h3 className="text-[#1a1a1a] text-4xl font-bold font-[Inter]">52+</h3>
            <p className="text-[#333] text-sm font-[DM_Sans]">Weekly Classes</p>
          </div>

        </div>
      </div>

      {/* ANIMATIONS */}
      <style>
        {`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(10px); }
            to { opacity: 1; transform: translateY(0); }
          }
        `}
      </style>

    </section>
  )
}

export default MeditationSection