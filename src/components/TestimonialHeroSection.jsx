import { motion } from "framer-motion";
import testimonial from "../assets/testmonial.png";

export default function TestimonialHeroSection() {
  return (
    <section
      className="w-full px-5 py-20 bg-cover bg-center bg-no-repeat relative overflow-hidden"
      style={{
        backgroundImage: `url(${testimonial})`,
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-[#14261D]/70"></div>

      {/* Extra soft gradient */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#14261D]/85 via-[#14261D]/50 to-[#14261D]/70"></div>

      <div className="relative max-w-[1200px] mx-auto min-h-[387px] flex items-center">
        <motion.div
          initial={{ opacity: 0, x: -70 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="max-w-[780px] flex flex-col gap-6"
        >
          {/* Heading */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.6 }}
            viewport={{ once: true }}
            className="uppercase tracking-[2px] text-[#DCE8DC] text-sm"
          >
            Testimonial
          </motion.p>

          {/* Quote */}
          <motion.h2
            initial={{ opacity: 0, y: 45 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.9 }}
            viewport={{ once: true }}
            className="text-[#DCE8DC] text-[30px] sm:text-[48px] md:text-[64px] leading-[1.05] font-medium"
          >
            "I love the social networking aspect of TrailHive. It's great to
            connect with other hikers and bikers and plan group events
            together."
          </motion.h2>

          {/* Name */}
          <motion.p
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.35, duration: 0.7 }}
            viewport={{ once: true }}
            className="text-[#DCE8DC] text-[26px] font-medium"
          >
            - Sara L.
          </motion.p>

          {/* Button */}
          <motion.button
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.96 }}
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45, duration: 0.7 }}
            viewport={{ once: true }}
            className="w-fit px-5 py-2 rounded-full bg-[#DCE8DC] text-[#14261D] text-lg font-medium shadow-md hover:shadow-xl transition-all duration-300"
          >
            Learn More
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}