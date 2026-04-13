import React, { useState, useEffect } from "react";
import groupYoga from "../assets/group-yoga.png";
import groupYoga2 from "../assets/group-yoga.png";

const Programs = () => {
  const slides = [
    {
      title: "Group YOGA",
      desc: "Many desktop publishing packages and web page editors now use Lorem Ipsum as their default model text.",
      image: groupYoga,
    },
    {
      title: "Power Yoga Flow",
      desc: "Advanced yoga flow sessions designed to improve flexibility, strength, and inner peace.",
      image: groupYoga2,
    },
  ];

  const [index, setIndex] = useState(0);
  const [anim, setAnim] = useState(true);

  const current = slides[index];

  const changeSlide = (newIndex) => {
    setAnim(false);
    setTimeout(() => {
      setIndex(newIndex);
      setAnim(true);
    }, 180);
  };

  const nextSlide = () => {
    changeSlide((index + 1) % slides.length);
  };

  const prevSlide = () => {
    changeSlide((index - 1 + slides.length) % slides.length);
  };

  return (
    <section className="w-full bg-[#EEF7F4] py-12 sm:py-14 lg:py-16 px-4 sm:px-6 lg:px-8">

      <div className="max-w-6xl mx-auto border border-[#A8CFC4] rounded-2xl bg-[#EEF7F4] flex flex-col lg:flex-row items-center gap-8 sm:gap-10 p-5 sm:p-7 lg:p-10">

        {/* LEFT CONTENT */}
        <div className={`
          w-full lg:w-1/2 text-center lg:text-left
          transition-all duration-500
          ${anim ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3"}
        `}>

          {/* TITLE */}
          <h2 className="
            font-playfair
            text-2xl sm:text-3xl md:text-4xl lg:text-[40px]
            font-bold text-[#1A2E22]
            transition-all duration-300
          ">
            {current.title}
          </h2>

          {/* DESCRIPTION */}
          <p className="
            mt-4
            text-sm sm:text-base md:text-lg
            text-[#6B7B6E]
            font-dm
            leading-relaxed
            max-w-md mx-auto lg:mx-0
          ">
            {current.desc}
          </p>

          {/* BUTTONS */}
          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 mt-6">

            <button className="
              px-4 py-2 rounded-md
              border border-[#2D7A5F]
              text-[#2D7A5F]
              font-inter text-sm font-semibold
              hover:bg-[#2D7A5F] hover:text-white
              transition-all duration-300
              hover:scale-105
            ">
              Read More
            </button>

            <button
              onClick={prevSlide}
              className="
                w-9 h-9 rounded-full
                border border-[#A8CFC4]
                text-[#2D7A5F]
                hover:bg-white hover:shadow-md
                transition-all duration-300
                hover:scale-105
              "
            >
              ←
            </button>

            <button
              onClick={nextSlide}
              className="
                w-9 h-9 rounded-full
                bg-[#216F25]
                text-white
                hover:scale-110
                transition-all duration-300
              "
            >
              →
            </button>

          </div>
        </div>

        {/* RIGHT IMAGE */}
        <div className="w-full lg:w-1/2 flex justify-center">

          <div className="relative w-full max-w-[420px] sm:max-w-[480px]">

            {/* GLOW */}
            <div className="absolute inset-0 bg-green-200 blur-3xl opacity-30 rounded-2xl"></div>

            {/* IMAGE */}
            <img
              key={index}
              src={current.image}
              alt="yoga"
              className={`
                relative w-full rounded-2xl object-cover
                transition-all duration-500
                ${anim ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4"}
                hover:scale-105
              `}
            />

          </div>

        </div>

      </div>

    </section>
  );
};

export default Programs;