import { motion } from "framer-motion";
import text from "../assets/text-bg.png";

const logos = [
  "Dell",
  "zendesk",
  "Rakuten",
  "Pacific Funds",
  "NCR",
  "Lattice",
  "TED",
];

export default function TestimonialSection() {
  return (
    <section
      className="w-full px-5 py-[60px] bg-cover bg-center bg-no-repeat relative overflow-hidden"
      style={{
              backgroundImage: `url(${text})`,
            }}
    >
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-[#14261D]/80"></div>

      <div className="relative max-w-[1200px] mx-auto flex flex-col gap-[100px] z-10">

        {/* TOP CONTENT */}
        <div className="flex flex-col gap-8">

          {/* Heading */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="uppercase tracking-[2px] text-[#DCE8DC] text-sm"
          >
            Testimonial
          </motion.p>

          {/* Quote */}
          <motion.h2
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9 }}
            viewport={{ once: true }}
            className="max-w-[1020px] text-[#DCE8DC] text-[32px] sm:text-[48px] md:text-[64px] leading-[1.05] font-medium"
          >
            "TrailHive has completely changed the way I explore the outdoors.
            The personalized trail recommendations and virtual challenges have
            kept me motivated and engaged with my adventures."
          </motion.h2>

          {/* Name */}
          <motion.p
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3, duration: 0.7 }}
            viewport={{ once: true }}
            className="text-[#DCE8DC] text-[28px] font-medium"
          >
            - John R.
          </motion.p>
        </div>

        {/* LOGO SECTION */}
        <div className="flex flex-col items-center gap-12">

          {/* Trusted text */}
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            viewport={{ once: true }}
            className="text-[#DCE8DC]/90 text-center text-lg sm:text-2xl"
          >
            Trusted by teams at over 1,000 of the world’s leading organizations
          </motion.p>

          {/* Logos */}
          <div className="flex flex-wrap justify-center gap-10 sm:gap-14 md:gap-16">
            {logos.map((logo, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  delay: index * 0.12,
                  duration: 0.6,
                }}
                viewport={{ once: true }}
                whileHover={{
                  scale: 1.08,
                  y: -2,
                }}
                className="text-[#DCE8DC]/90 text-xl sm:text-2xl font-semibold cursor-pointer"
              >
                {logo}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}