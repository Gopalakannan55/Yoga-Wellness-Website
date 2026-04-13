import React, { useState, useEffect } from 'react'

import logo from "../assets/logo.png";
import searchIcon from "../assets/search-icon.png";
import cartIcon from "../assets/icon.png";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [classOpen, setClassOpen] = useState(false)
  const [activeLink, setActiveLink] = useState('Home')

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleScrollTo = (id, name) => {
    setActiveLink(name)
    const section = document.getElementById(id)
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' })
    }
    closeMenu()
  }

  const closeMenu = () => {
    setMenuOpen(false)
    setClassOpen(false)
  }


  const navLinks = [
    { name: 'Home', id: 'home' },
    { name: 'About', id: 'about' },
    { name: 'Class', id: 'class' },
    { name: 'Blog', id: 'blog' },
    { name: 'Teacher Training', id: 'teacher-training' },
    { name: 'Pricing', id: 'pricing' },
    { name: 'Contact', id: 'contact' }
  ]

  const classItems = [
    'Hatha Yoga',
    'Vinyasa Flow',
    'Yin Yoga',
    'Prenatal Yoga',
    'Kids Yoga',
    'Meditation'
  ]

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white shadow-md' : 'bg-white'}`}>
      <div className="max-w-[1300px] mx-auto px-3 sm:px-4 md:px-6 lg:px-8 h-[60px] sm:h-[65px] md:h-[70px] lg:h-[75px] flex items-center justify-between m-auto">

       
        <div
          onClick={() => handleScrollTo('home', 'Home')}
          className="flex-shrink-0 ml-[20px] sm:ml-[30px] md:ml-[40px] lg:ml-[50px] cursor-pointer hover:scale-105 transition-transform duration-300"
        >
          <img src={logo} alt="Pranava Yoga" className="h-[20px] sm:h-[22px] md:h-[24px] lg:h-[26px] xl:h-[28px]" />
        </div>

       
        <ul className="hidden lg:flex items-center gap-3 xl:gap-5 2xl:gap-6 list-none">

          {navLinks.map((link) => (
            <li key={link.name}>
              <a
                href={`#${link.id}`}
                onClick={() => handleScrollTo(link.id, link.name)}
                className={`text-[12px] xl:text-[13px] 2xl:text-[14px] px-3 py-2 rounded-md transition-all duration-300 hover:scale-105 no-underline ${
                  activeLink === link.name
                    ? 'bg-[#90ee90] text-black font-semibold shadow-md'
                    : 'text-[#333] hover:text-[#2d6a4f]'
                }`}
              >
                {link.name}
              </a>
            </li>
          ))}

     
          <li className="relative group">
            <a
              href="#class"
              onClick={() => handleScrollTo('class', 'Class')}
              className={`text-[12px] xl:text-[13px] flex items-center gap-1 transition-all duration-300 hover:scale-105 no-underline ${
                activeLink === 'Class'
                  ? 'text-[#2d6a4f] font-semibold'
                  : 'text-[#333] hover:text-[#2d6a4f]'
              }`}
            >
              Class <span className="text-[11px]">▾</span>
            </a>

            <ul className="absolute top-full left-0 bg-white border rounded-md min-w-[150px] py-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all shadow-lg mt-2">
              {classItems.map((item) => (
                <li key={item}>
                  <a href="#class" className="block px-4 py-2 text-sm hover:bg-[#90ee90] hover:text-black">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </li>
        </ul>

    
        <div className="flex items-center gap-2">

          <button className="hidden sm:block hover:scale-110 transition-transform">
            <img src={searchIcon} alt="Search" className="w-5 h-5" />
          </button>

          <button className="hidden sm:block hover:scale-110 transition-transform">
            <img src={cartIcon} alt="Cart" className="w-8 h-8" />
          </button>

       
          <a
            href="#book"
            className="hidden md:inline-block bg-[#91ee90] hover:bg-[#7ee67e] text-black font-semibold px-4 py-2 rounded-md transition-all duration-300 hover:scale-105"
          >
            Book a Class
          </a>

    
          <button
            className="lg:hidden flex flex-col gap-[5px] ml-1"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <span className={`w-5 h-0.5 bg-black transition ${menuOpen ? 'rotate-45 translate-y-[7px]' : ''}`}></span>
            <span className={`w-5 h-0.5 bg-black transition ${menuOpen ? 'opacity-0' : ''}`}></span>
            <span className={`w-5 h-0.5 bg-black transition ${menuOpen ? '-rotate-45 -translate-y-[7px]' : ''}`}></span>
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="lg:hidden bg-white border-t shadow-md">
          <ul className="flex flex-col px-3 py-3 gap-2">

            {navLinks.map((link) => (
              <li key={link.name}>
                <a
                  href={`#${link.id}`}
                  onClick={() => handleScrollTo(link.id, link.name)}
                  className="block py-2 text-[#333] hover:text-[#2d6a4f]"
                >
                  {link.name}
                </a>
              </li>
            ))}

          </ul>
        </div>
      )}
    </nav>
  )
}

export default Navbar