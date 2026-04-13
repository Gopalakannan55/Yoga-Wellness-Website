import liststar from "../assets/liststar.png";

const AboutUs = () => {
  return (
    <section className="w-full bg-white py-10 sm:py-12 lg:py-16 px-4 sm:px-6 lg:px-8 flex items-center justify-center">

      {/* CARD */}
      <div className="
        relative w-full max-w-[1100px]
        border border-[#A8CFC4]
        rounded-2xl
        px-5 sm:px-8 md:px-12 lg:px-16
        py-10 sm:py-12 lg:py-14
        flex flex-col items-center text-center
        bg-white
        transition-all duration-300
      ">

        {/* CORNER DECORATIONS */}
        <div className="absolute top-[-7px] left-1/2 -translate-x-1/2 w-2.5 h-2.5 rotate-45 bg-[#A8CFC4]" />
        <div className="absolute bottom-[-7px] left-1/2 -translate-x-1/2 w-2.5 h-2.5 rotate-45 bg-[#A8CFC4]" />
        <div className="absolute left-[-7px] top-1/2 -translate-y-1/2 w-2.5 h-2.5 rotate-45 bg-[#A8CFC4]" />
        <div className="absolute right-[-7px] top-1/2 -translate-y-1/2 w-2.5 h-2.5 rotate-45 bg-[#A8CFC4]" />

        {/* HEADER */}
        <div className="flex items-center gap-3 mb-6 lg:mb-8">

          <img
            src={liststar}
            alt="star"
            className="w-6 h-6 sm:w-8 sm:h-8 md:w-9 md:h-9 lg:w-10 lg:h-10"
          />

          <span className="
            text-[#3aaa6e]
            font-inter font-bold
            text-xl sm:text-2xl md:text-3xl lg:text-4xl
          ">
            About Pranava
          </span>

        </div>

        {/* TITLE */}
        <h2 className="
          font-playfair
          text-[#1A2E22]
          text-2xl sm:text-3xl md:text-4xl lg:text-5xl
          font-bold leading-tight
          max-w-[750px]
          mb-5 sm:mb-6 lg:mb-8
        ">
          Discover the Art of Inner Harmony
        </h2>

        {/* DESCRIPTION */}
        <p className="
          font-dm
          text-[#6B7B6E]
          text-sm sm:text-base md:text-lg
          leading-relaxed
          max-w-[850px]
        ">
          At Pranava, we believe that yoga is more than a practice — it's a way of life. Rooted in ancient wisdom
          and adapted for modern living, our programs are designed to guide you toward physical strength, emotional
          balance, and mindful living. Whether you are just beginning your journey or deepening an existing practice,
          our expert instructors, serene environment, and holistic approach will inspire your transformation.
          Reconnect with your true self. Breathe, move, and grow with Pranava.
        </p>

      </div>

    </section>
  );
};

export default AboutUs;