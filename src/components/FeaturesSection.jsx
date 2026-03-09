import { motion } from "framer-motion";
import f1 from "../assets/f1.jpg";
import f2 from "../assets/f2.jpg";
import f3 from "../assets/f3.jpg";

const features = [
  {
    image:
      f1,
    title: "Access nature",
    desc: "With TrailHive, you'll have access to a comprehensive database of trails, complete with detailed information on ratings, difficulty levels, and user reviews.",
  },
  {
    image:
      f2,
    title: "Access nature",
    desc: "With TrailHive, you'll have access to a comprehensive database of trails, complete with detailed information on ratings, difficulty levels, and user reviews.",
  },
  {
    image:
      f3,
    title: "Access nature",
    desc: "With TrailHive, you'll have access to a comprehensive database of trails, complete with detailed information on ratings, difficulty levels, and user reviews.",
  },
];

export default function FeaturesSection() {
  return (
    <section className="w-full bg-[#D7E4D7] rounded-[40px] px-6 py-16 overflow-hidden">
      <div className="max-w-[1200px] mx-auto flex flex-col xl:flex-row gap-12 xl:gap-20">

        {/* LEFT TEXT COLUMN */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="w-full xl:w-[240px] flex flex-col gap-6"
        >
          <p className="text-sm tracking-[2px] uppercase text-[#1B2A1F]">
            Features
          </p>

          <h2 className="text-[44px] md:text-[56px] leading-[1.1] font-medium text-[#1B2A1F]">
            Stay Active
            <br />
            and Healthy
          </h2>

          <motion.button
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.96 }}
            className="w-fit px-5 py-2 rounded-full bg-[#1B2A1F] text-white text-lg shadow-md hover:shadow-xl transition-all duration-300"
          >
            Learn more
          </motion.button>
        </motion.div>

        {/* RIGHT CARDS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 xl:gap-10 flex-1">

          {features.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 70 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2, duration: 0.8 }}
              viewport={{ once: true }}
              whileHover={{ y: -8 }}
              className="flex flex-col gap-4"
            >
              {/* IMAGE */}
              <div className="overflow-hidden rounded-[28px] h-[311px]">
                <motion.img
                  whileHover={{ scale: 1.08 }}
                  transition={{ duration: 0.5 }}
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* TEXT */}
              <div className="space-y-3">
                <h3 className="text-[22px] font-medium text-[#1B2A1F]">
                  {item.title}
                </h3>

                <p className="text-[#1B2A1F]/85 leading-relaxed text-base">
                  {item.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}