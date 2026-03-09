import { motion } from "framer-motion";
import explore from "../assets/explore.jpg";

export default function ExploreSection() {
  return (
    <section className="w-full bg-[#D7E4D7] rounded-[40px] px-5 pt-16 pb-5 overflow-hidden">
      <div className="max-w-[1400px] mx-auto flex flex-col gap-10">

        {/* HEADLINE */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="max-w-[768px] mx-auto text-center"
        >
          <h2 className="text-[#1B2A1F] text-[32px] sm:text-[48px] md:text-[64px] leading-[1.15] font-medium">
            Find new trails to explore and adventures to embark on.
          </h2>
        </motion.div>

        {/* IMAGE */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          whileHover={{ scale: 1.01 }}
          className="overflow-hidden rounded-[32px]"
        >
          <motion.img
            src= {explore}
            alt="Explore Trails"
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.7 }}
            className="w-full h-[320px] sm:h-[500px] lg:h-[700px] object-cover"
          />
        </motion.div>
      </div>
    </section>
  );
}