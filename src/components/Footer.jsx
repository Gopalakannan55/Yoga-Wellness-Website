import React from 'react'
import logo from '../assets/logo1.png'
import footerBg from '../assets/footer-bg.jpg'
import locationIcon from '../assets/location-icon.png'
import phoneIcon from '../assets/phone-icon.png'
import emailIcon from '../assets/email-icon.png'
import clockIcon from '../assets/clock-icon.png'
import fbIcon from '../assets/fb-icon.png'
import twitterIcon from '../assets/twitter-icon.png'
import youtubeIcon from '../assets/youtube-icon.png'
import linkedinIcon from '../assets/linkedin-icon.png'

const Footer = () => {
  return (
    <footer
      className="relative w-full overflow-hidden font-sans"
      style={{ background: '#2a2a3a' }}
    >

      {/* Background yoga silhouette */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-30 transition-transform duration-700 hover:scale-105"
        style={{ backgroundImage: `url(${footerBg})` }}
      />

      <div className="relative z-10 max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 md:py-12 lg:py-16">

        <div className="flex flex-col lg:flex-row gap-8 sm:gap-10 lg:gap-10">

          {/* Brand / Contact Info */}
          <div className="flex flex-col gap-3 sm:gap-4 md:gap-5 w-full lg:w-[260px] xl:w-[280px] lg:flex-shrink-0">

            <img
              src={logo}
              alt="Pranava Yoga"
              className="h-[44px] sm:h-[50px] md:h-[56px] lg:h-[60px] object-contain object-left transition-transform duration-300 hover:scale-105"
            />

            <div className="flex flex-col gap-2 sm:gap-3 md:gap-4 mt-1 sm:mt-2">

              {[locationIcon, phoneIcon, emailIcon, clockIcon].map((icon, i) => (
                <div
                  key={i}
                  className="flex items-start gap-3 transition-all duration-300 hover:translate-x-1"
                >
                  <img src={icon} className="w-4 h-4 sm:w-5 sm:h-5 object-contain mt-0.5 flex-shrink-0" />
                  <p className="text-gray-300 text-[11px] sm:text-[12px] md:text-sm leading-relaxed">
                    {i === 0 && '66 Gandhi Street 512 B, Town Hall, Gandipuram.'}
                    {i === 1 && '(+91) 99944 55999'}
                    {i === 2 && 'info@paranavayoga.com'}
                    {i === 3 && 'Mon – Fri: 6:00 AM – 9:00 PM / Sat – Sun: 09:00AM – 03:00 PM'}
                  </p>
                </div>
              ))}

            </div>
          </div>

          {/* Nav Columns */}
          <div className="flex flex-col sm:flex-row flex-1 gap-6 sm:gap-8 md:gap-10 lg:gap-16 xl:gap-40 lg:ml-[40px] xl:ml-[80px]">

            {[
              {
                title: 'Quick Links',
                items: ['Home', 'About', 'Class', 'Blog', 'Teacher Trainning', 'Pricing', 'Contact']
              },
              {
                title: 'About Us',
                items: ['About Pranava', 'Our Philosophy', 'Meet the Instructors', 'Testimonials']
              },
              {
                title: 'Classes',
                items: ['Hatha Yoga', 'Vinyasa Flow', 'Yin Yoga', 'Power Yoga', 'Meditation']
              }
            ].map((section, idx) => (
              <div key={idx} className="flex flex-col gap-2 sm:gap-3 md:gap-4 flex-1">

                <h4 className="text-white font-bold text-xs sm:text-sm md:text-base tracking-widest uppercase mb-1 sm:mb-2 transition-all duration-300 hover:tracking-widest">
                  {section.title}
                </h4>

                {section.items.map((item) => (
                  <a
                    key={item}
                    href="#"
                    className="text-gray-300 text-[11px] sm:text-[12px] md:text-sm no-underline transition-all duration-300 hover:text-white hover:translate-x-1"
                  >
                    {item}
                  </a>
                ))}
              </div>
            ))}

          </div>
        </div>

        {/* Social Icons */}
        <div className="flex items-center justify-center gap-3 sm:gap-4 mt-8 sm:mt-10 md:mt-12 lg:mt-14">

          {[fbIcon, twitterIcon, youtubeIcon, linkedinIcon].map((icon, i) => (
            <a
              key={i}
              href="#"
              className="w-8 h-8 sm:w-9 sm:h-9 md:w-10 md:h-10 rounded-md flex items-center justify-center transition-all duration-300 hover:scale-125 hover:rotate-6"
            >
              <img src={icon} className="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 object-contain" />
            </a>
          ))}

        </div>

        <div className="mt-5 border-t border-white/15" />

      </div>

      <div className="relative z-10 max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-3 sm:py-4">
        <p className="text-gray-400 text-[10px] sm:text-[11px] md:text-sm text-center font-light tracking-wide">
          © 1999 - 2024 Pranava yoga. All Rights Reserved. | Terms & Conditions | Privacy Policy
        </p>
      </div>

    </footer>
  )
}

export default Footer