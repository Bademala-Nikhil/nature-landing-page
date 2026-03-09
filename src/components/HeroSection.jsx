import { motion } from "framer-motion";
import hero from "../assets/hero.png";
import bgImage from "../assets/hero-bg.png";

export default function HeroSection() {
  return (
    <section
      className="w-full px-6 py-16 overflow-hidden bg-cover bg-center bg-no-repeat relative"
      style={{
        backgroundImage: `url(${bgImage})`,
      }}
    >
      {/* optional dark overlay */}
      <div className="absolute inset-0 bg-[#14261D]/80"></div>

      <div className="relative max-w-[1200px] mx-auto flex flex-col lg:flex-row items-center gap-12 lg:gap-20 min-h-[446px]">

        {/* LEFT CONTENT */}
        <motion.div
          initial={{ opacity: 0, x: -80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9 }}
          className="w-full lg:w-[620px] flex flex-col gap-6"
        >
          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="text-[#DCE8DC] text-[44px] sm:text-[56px] md:text-[72px] lg:text-[88px] leading-[1] font-semibold tracking-tight"
          >
            Your Ultimate <br />
            Outdoor <br />
            Companion
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="max-w-[500px] text-[#DCE8DC]/85 text-base sm:text-lg md:text-xl leading-relaxed"
          >
            Are you tired of spending hours searching for the perfect hiking
            or biking trail? TrailHive - the ultimate outdoor adventure app
            that connects you with the best trails in your area.
          </motion.p>

          {/* Button */}
          <motion.button
            whileHover={{ scale: 1.05, y: -3 }}
            whileTap={{ scale: 0.96 }}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.7 }}
            className="w-fit px-7 h-[56px] rounded-full bg-[#DCE8DC] text-[#14261D] text-lg font-medium shadow-md hover:shadow-xl transition-all duration-300"
          >
            Download the app
          </motion.button>
        </motion.div>

        {/* RIGHT IMAGE */}
        <motion.div
          initial={{ opacity: 0, x: 80, scale: 0.95 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ duration: 1 }}
          whileHover={{ scale: 1.02 }}
          className="w-full lg:w-[500px]"
        >
          <img
            src={hero}
            alt="Outdoor lake"
            className="w-full h-[300px] sm:h-[380px] lg:h-[446px] object-cover rounded-[28px] shadow-2xl"
          />
        </motion.div>
      </div>
    </section>
  );
}