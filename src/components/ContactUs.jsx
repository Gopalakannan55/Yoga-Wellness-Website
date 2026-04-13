import React, { useState } from 'react'
import phoneIcon from '../assets/phone-icon.png'
import emailIcon from '../assets/email-icon.png'
import clockIcon from '../assets/clock-icon.png'
import sendIcon from '../assets/send-icon.png'

const ContactUs = () => {
  const [email, setEmail] = useState('')
  const [form, setForm] = useState({ name: '', email: '', subject: '', phone: '', message: '' })

  const handleFormChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })
  const handleSubmit = () => console.log('Form submitted:', form)

  return (
    <section className="w-full bg-[#f0faf5] relative overflow-hidden py-8 sm:py-10 md:py-12 lg:py-14 xl:py-16 px-3 sm:px-4 md:px-6 lg:px-8">
      <div className="max-w-[1100px] mx-auto">
        <div className="flex flex-col lg:flex-row gap-6 lg:gap-0">

          <div className="flex-1 flex flex-col min-w-0">

            <div
              className="px-4 sm:px-5 md:px-6 lg:px-4 pt-5 sm:pt-6 md:pt-8 lg:pt-10 pb-5 sm:pb-6 md:pb-8 lg:pb-10 mx-0 sm:mx-2 md:mx-4 lg:mx-10 transition-all duration-300 hover:scale-[1.01] hover:shadow-md rounded-lg"
              style={{ borderBottom: '1px solid #c8e6c9' }}
            >
              <p className="text-[#2d6a4f] text-base sm:text-lg md:text-xl lg:text-2xl font-bold tracking-widest uppercase mb-2 sm:mb-3">
                Get Quote
              </p>

              <h2 className="text-[#1a1a1a] text-xl sm:text-2xl md:text-3xl font-bold mb-2 sm:mb-3 md:mb-4 transition-all duration-300 hover:text-[#2d6a4f]">
                Request A Quote
              </h2>

              <p className="text-gray-500 text-xs sm:text-sm leading-relaxed mb-5 sm:mb-6 md:mb-8">
                We aim to empower individuals to take charge of their well-being through education
              </p>

              <div className="flex flex-col gap-3 sm:gap-4 md:gap-5">

                <div className="flex items-center gap-3 hover:translate-x-1 transition-all duration-300">
                  <img src={phoneIcon} className="w-4 h-4 sm:w-5 sm:h-5 object-contain brightness-0" />
                  <span className="text-[#1a1a1a] text-[12px] sm:text-[13px] md:text-sm">(+91) 99944 55999</span>
                </div>

                <div className="flex items-center gap-3 hover:translate-x-1 transition-all duration-300">
                  <img src={emailIcon} className="w-4 h-4 sm:w-5 sm:h-5 object-contain brightness-0" />
                  <span className="text-[#1a1a1a] text-[12px] sm:text-[13px] md:text-sm">info@paranavayoga.com</span>
                </div>

                <div className="flex items-start gap-3 hover:translate-x-1 transition-all duration-300">
                  <img src={clockIcon} className="w-4 h-4 sm:w-5 sm:h-5 object-contain mt-0.5 brightness-0" />
                  <span className="text-[#1a1a1a] text-[12px] sm:text-[13px] md:text-sm leading-relaxed">
                    Mon – Fri : 6.00 AM – 9:00 PM /<br />
                    Sat – Sun : 09:00 AM – 3:00 PM
                  </span>
                </div>

              </div>
            </div>

            <div className="p-4 sm:p-6 md:p-8 lg:p-10 transition-all duration-300 hover:shadow-md hover:scale-[1.01] rounded-lg">
              <p className="text-[#2d6a4f] text-base sm:text-lg md:text-xl lg:text-2xl font-bold tracking-widest uppercase mb-2 sm:mb-3">
                Get News
              </p>

              <p className="text-gray-500 text-xs sm:text-sm leading-relaxed mb-4 sm:mb-5 md:mb-6">
                Subscribe to our newsletter to receive updates on the latest news!
              </p>

              <div className="flex items-center bg-white border border-[#2D6A4F] rounded-full px-3 sm:px-4 py-2 gap-2 transition-all duration-300 hover:shadow-md hover:scale-[1.02]">

                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Subscribe with us"
                  className="flex-1 bg-transparent text-xs sm:text-sm outline-none"
                />

                <button className="transition-all duration-300 hover:scale-110 hover:rotate-6">
                  <img src={sendIcon} className="w-5 h-5 sm:w-6 sm:h-6" />
                </button>

              </div>
            </div>

          </div>

          <div
            className="flex-1 min-w-0 bg-white p-5 sm:p-6 md:p-8 lg:p-10 lg:ml-2 lg:mt-5 lg:mb-[35px] rounded-xl transition-all duration-300 hover:shadow-xl hover:scale-[1.01]"
            style={{ border: '2px solid lightgray' }}
          >

            <p className="text-[#2d6a4f] text-base sm:text-lg md:text-xl lg:text-2xl font-bold tracking-widest uppercase mb-2 text-center">
              Contact Us
            </p>

            <h2 className="text-xl sm:text-2xl md:text-3xl font-bold mb-5 sm:mb-6 md:mb-8 text-center transition-all duration-300 hover:text-[#2d6a4f]">
              Get In Touch
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 mb-3 sm:mb-4">

              {["name", "email", "subject", "phone"].map((field) => (
                <div key={field} className="flex flex-col gap-1">
                  <label className="text-[11px] sm:text-[12px] md:text-sm text-gray-600">
                    {field} <span className="text-red-500">*</span>
                  </label>

                  <input
                    type="text"
                    name={field}
                    value={form[field]}
                    onChange={handleFormChange}
                    className="border border-gray-200 rounded-md px-3 sm:px-4 py-2 sm:py-2.5 md:py-3 text-xs sm:text-sm outline-none transition-all duration-300 focus:border-[#2d6a4f] focus:shadow-md hover:shadow-sm hover:scale-[1.01]"
                  />
                </div>
              ))}

            </div>

            <div className="flex flex-col gap-1 mb-4 sm:mb-5 md:mb-6">
              <label className="text-[11px] sm:text-[12px] md:text-sm text-gray-600">
                Message <span className="text-red-500">*</span>
              </label>

              <textarea
                name="message"
                value={form.message}
                onChange={handleFormChange}
                rows={3}
                className="border border-gray-200 px-3 sm:px-4 py-2 sm:py-2.5 md:py-3 text-xs sm:text-sm outline-none resize-none transition-all duration-300 focus:border-[#2d6a4f] focus:shadow-md hover:shadow-sm"
              />
            </div>

            <button
              onClick={handleSubmit}
              className="bg-[#216F25] text-white text-xs sm:text-sm font-semibold px-5 sm:px-6 md:px-7 py-2 sm:py-2.5 md:py-3 rounded-md w-full sm:w-auto transition-all duration-300 hover:bg-[#1f4f3a] hover:scale-105 hover:shadow-lg"
            >
              Send Message
            </button>

          </div>

        </div>
      </div>
    </section>
  )
}

export default ContactUs