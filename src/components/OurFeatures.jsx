import React from 'react'
import aboutImage from '../assets/about-yoga.png'
import expertIcon from '../assets/expert-icon.png'
import holisticIcon from '../assets/holistic-icon.png'
import plansIcon from '../assets/plans-icon.png'
import communityIcon from '../assets/community-icon.png'

const features = [
  { icon: expertIcon, title: 'Expert Guidance', desc: 'Our certified instructors offer expert guidance, ensuring a safe and effective practice' },
  { icon: holisticIcon, title: 'Holistic Approach', desc: 'Our certified instructors offer expert guidance, ensuring a safe and effective practice' },
  { icon: plansIcon, title: 'Personalized Plans', desc: 'Our certified instructors offer expert guidance, ensuring a safe and effective practice' },
  { icon: communityIcon, title: 'Community Support', desc: 'Our certified instructors offer expert guidance, ensuring a safe and effective practice' },
]

const OurFeatures = () => {
  return (
    <section className="w-full bg-[#f0faf5] relative overflow-hidden">
      <div className="flex flex-col lg:flex-row min-h-[400px] lg:min-h-[520px]">

        <div className="flex-1 flex flex-col justify-center px-4 sm:px-8 md:px-10 lg:px-12 xl:px-16 py-8 sm:py-10 lg:py-16 gap-6 sm:gap-8 md:gap-10 lg:gap-12 xl:gap-14">

          {features.map((feature) => (
            <div
              key={feature.title}
              className="flex items-start gap-3 sm:gap-4 md:gap-5 ml-0 sm:ml-4 md:ml-6 lg:ml-[60px] xl:ml-[100px]
              transition-all duration-300 hover:translate-x-2 hover:bg-white/40 hover:shadow-md p-2 rounded-lg"
            >
              <img
                src={feature.icon}
                alt={feature.title}
                className="w-[40px] h-[40px] sm:w-[48px] sm:h-[48px] md:w-[52px] md:h-[52px] lg:w-[56px] lg:h-[56px] xl:w-[60px] xl:h-[60px]
                object-contain flex-shrink-0 transition-transform duration-300 hover:scale-110"
              />

              <div className="flex flex-col gap-1">
                <h3 className="text-[#1a1a1a] font-bold text-sm sm:text-base md:text-base lg:text-lg transition-colors duration-300 hover:text-[#216F25]">
                  {feature.title}
                </h3>
                <p className="text-gray-500 text-[11px] sm:text-[12px] md:text-sm leading-relaxed">
                  {feature.desc}
                </p>
              </div>
            </div>
          ))}

        </div>

        <div className="flex-1 relative min-h-[220px] sm:min-h-[300px] md:min-h-[360px] lg:min-h-0">
          <img
            src={aboutImage}
            alt="Yoga"
            className="w-full h-full object-contain lg:absolute lg:inset-0 transition-transform duration-500 hover:scale-[1.02]"
          />
        </div>

      </div>
    </section>
  )
}

export default OurFeatures