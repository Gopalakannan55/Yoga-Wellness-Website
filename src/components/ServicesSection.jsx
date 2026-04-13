import service1 from "../assets/serviceimg1.png"
import service2 from "../assets/serviceimg2.png"

const ServicesSection = () => {
  return (
    <section className="w-full bg-[#EEF7F4] py-8 sm:py-10 md:py-[50px] px-3 sm:px-5 md:px-8 lg:px-[50px]">

      {/* ── Outer border box ── */}
      <div className="relative w-full border-[1px] border-[#D4EDE5] rounded-2xl overflow-visible animate-[fadeIn_0.8s_ease]"
        style={{ minHeight: '400px' }}>

        {/* Corner diamonds */}
        <div className="absolute top-[-5px] left-1/2 -translate-x-1/2 w-2.5 h-2.5 rotate-45 bg-[#C2DDD4]" />
        <div className="absolute bottom-[-5px] left-1/2 -translate-x-1/2 w-2.5 h-2.5 rotate-45 bg-[#C2DDD4]" />
        <div className="absolute left-[-5px] top-1/2 -translate-y-1/2 w-2.5 h-2.5 rotate-45 bg-[#C2DDD4]" />
        <div className="absolute right-[-5px] top-1/2 -translate-y-1/2 w-2.5 h-2.5 rotate-45 bg-[#C2DDD4]" />

        {/* Center lines — desktop only */}
        <div className="hidden lg:block absolute top-1/2 left-0 right-0 -translate-y-1/2 border-t-[1.5px] border-[#D4EDE5] z-0" />
        <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 -translate-x-1/2 border-l-[1.5px] border-[#D4EDE5] z-0" />
        <div className="hidden lg:block absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[8px] h-[8px] rotate-45 bg-[#C2DDD4] z-10" />

        {/* MOBILE / TABLET */}
        <div className="lg:hidden flex flex-col gap-5 sm:gap-6 p-5 sm:p-7 md:p-10 z-10 relative">

          {/* Top text */}
          <div className="flex flex-col gap-2 sm:gap-3 animate-[slideUp_0.6s_ease]">
            <h2 className="font-[Inter] text-[20px] sm:text-[24px] md:text-[28px] font-bold leading-[1.2] text-[#1A2E22]">
              Flow with Ease
            </h2>

            <p className="font-[DM_Sans] text-[11px] sm:text-[12px] md:text-[13px] leading-[1.8] text-[#6B7B6E]">
              Prepare for your first yoga journey or deepen your practice effortlessly with our personalized yoga programs.
            </p>

            <button className="flex items-center gap-2 w-fit px-4 sm:px-5 py-2 sm:py-2.5 rounded-md bg-[#216F25] text-white text-[12px] sm:text-[13px] font-semibold transition-all duration-300 hover:scale-105 hover:shadow-lg">
              Read More <i className="fa-solid fa-arrow-right-long pl-[10px]"></i>
            </button>
          </div>

          {/* Images row */}
          <div className="flex gap-3 sm:gap-4 justify-center animate-[fadeIn_0.8s_ease]">
            <div className="w-[120px] h-[155px] sm:w-[140px] sm:h-[180px] md:w-[160px] md:h-[200px] overflow-hidden rounded-lg hover:scale-105 transition">
              <img src={service1} alt="Yoga meditation pose" className="w-full h-full object-cover" />
            </div>
            <div className="w-[120px] h-[155px] sm:w-[140px] sm:h-[180px] md:w-[160px] md:h-[200px] overflow-hidden rounded-lg hover:scale-105 transition">
              <img src={service2} alt="Yoga standing pose" className="w-full h-full object-cover object-top" />
            </div>
          </div>

          {/* Bottom text */}
          <div className="flex flex-col gap-2 sm:gap-3 animate-[slideUp_0.7s_ease]">
            <h2 className="font-[Inter] text-[18px] sm:text-[22px] md:text-[26px] font-bold leading-[1.25] text-[#1A2E22]">
              What we offer for your growth
            </h2>

            <p className="font-[DM_Sans] text-[11px] sm:text-[12px] md:text-[13px] leading-[1.8] text-[#6B7B6E]">
              Prepare for your first yoga journey or deepen your practice effortlessly with our personalized yoga programs.
            </p>

            <button className="flex items-center gap-2 w-fit px-4 sm:px-5 py-2 sm:py-2.5 rounded-md bg-[#216F25] text-white text-[12px] sm:text-[13px] font-semibold transition-all duration-300 hover:scale-105 hover:shadow-lg">
              Read More <i className="fa-solid fa-arrow-right-long pl-[10px]"></i>
            </button>
          </div>
        </div>

        {/* DESKTOP */}
        <div className="hidden lg:block" style={{ height: '560px' }}>

          {/* TOP-LEFT */}
          <div className="absolute top-0 left-0 w-1/2 h-1/2 flex flex-col justify-center px-10 xl:px-14 gap-4 z-10 animate-[fadeIn_0.8s_ease]">
            <h2 className="font-[Inter] text-[28px] xl:text-[32px] font-bold leading-[1.2] text-[#1A2E22]">
              Flow with Ease
            </h2>

            <p className="font-[DM_Sans] text-[13px] leading-[1.8] text-[#6B7B6E] max-w-[320px]">
              Prepare for your first yoga journey or deepen your practice effortlessly with our personalized yoga programs. Explore strength, flexibility, and mindfulness with our expert guidance.
            </p>

            <button className="flex items-center gap-2 w-fit px-5 py-2.5 rounded-md bg-[#216F25] text-white text-[13px] font-semibold transition-all duration-300 hover:scale-105 hover:shadow-lg">
              Read More <i className="fa-solid fa-arrow-right-long pl-[10px]"></i>
            </button>
          </div>

          {/* BOTTOM-RIGHT */}
          <div className="absolute bottom-0 right-0 w-1/2 h-1/2 flex flex-col justify-center px-10 xl:px-14 gap-3 z-10 animate-[fadeIn_0.9s_ease]">
            <h2 className="font-[Inter] text-[24px] xl:text-[28px] font-bold leading-[1.25] text-[#1A2E22]">
              What we offer for your growth
            </h2>

            <p className="font-[DM_Sans] text-[13px] leading-[1.8] text-[#6B7B6E] max-w-[320px]">
              Prepare for your first yoga journey or deepen your practice effortlessly with our personalized yoga programs. Explore strength, flexibility, and mindfulness with our expert guidance.
            </p>

            <button className="flex items-center gap-2 w-fit px-5 py-2.5 rounded-md bg-[#216F25] text-white text-[13px] font-semibold transition-all duration-300 hover:scale-105 hover:shadow-lg">
              Read More <i className="fa-solid fa-arrow-right-long pl-[10px]"></i>
            </button>
          </div>

          {/* IMAGES */}
          <div className="absolute z-20 overflow-hidden animate-[float_4s_ease-in-out_infinite]" style={{ width: '180px', height: '240px', bottom: '280px', left: '50%' }}>
            <img src={service1} alt="Yoga meditation pose" className="w-full h-full object-cover object-center hover:scale-105 transition" />
          </div>

          <div className="absolute z-20 overflow-hidden animate-[float_5s_ease-in-out_infinite]" style={{ width: '180px', height: '240px', top: '230px', left: '36%' }}>
            <img src={service2} alt="Yoga standing pose" className="w-full h-full object-cover object-top hover:scale-105 transition" />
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

          @keyframes slideUp {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
          }

          @keyframes float {
            0% { transform: translateY(0px); }
            50% { transform: translateY(-12px); }
            100% { transform: translateY(0px); }
          }
        `}
      </style>

    </section>
  )
}

export default ServicesSection;