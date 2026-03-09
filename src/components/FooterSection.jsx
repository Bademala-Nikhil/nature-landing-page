import { motion } from "framer-motion";
import {
  Mountain,
  Facebook,
  Instagram,
  Twitter,
  Linkedin,
} from "lucide-react";

export default function FooterSection() {
  return (
    <footer className="w-full px-5 py-20 bg-gradient-to-r from-[#14261D] via-[#1A2C21] to-[#14261D] text-[#DCE8DC] overflow-hidden">
      <div className="max-w-[1200px] mx-auto flex flex-col gap-20">

        {/* TOP FOOTER */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">

          {/* LOGO */}
          <motion.div
                initial={{ opacity: 0, x: -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.7 }}
                viewport={{ once: true }}
                className="flex items-start gap-3"
                >
                <Mountain
                    size={34}
                    className="fill-[#DCE8DC] text-[#DCE8DC]"
                    fill="currentColor"
                    strokeWidth={2}
                />

                <h2 className="text-4xl font-semibold">TrailHive</h2>
            </motion.div>

          {/* APP LINKS */}
          <motion.div
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.7 }}
            viewport={{ once: true }}
            className="space-y-5"
          >
            <h3 className="text-2xl font-medium">App</h3>

            {["Features", "Benefits", "Pricing", "Explore", "Trails"].map(
              (item, index) => (
                <p
                  key={index}
                  className="hover:translate-x-1 transition duration-300 cursor-pointer"
                >
                  {item}
                </p>
              )
            )}
          </motion.div>

          {/* COMPANY LINKS */}
          <motion.div
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25, duration: 0.7 }}
            viewport={{ once: true }}
            className="space-y-5"
          >
            <h3 className="text-2xl font-medium">Company</h3>

            {["About", "Jobs", "Press", "Support", "Members"].map(
              (item, index) => (
                <p
                  key={index}
                  className="hover:translate-x-1 transition duration-300 cursor-pointer"
                >
                  {item}
                </p>
              )
            )}
          </motion.div>

          {/* SUBSCRIBE */}
          <motion.div
            initial={{ opacity: 0, x: 35 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.35, duration: 0.8 }}
            viewport={{ once: true }}
            className="w-full"
          >
            <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 bg-transparent border-b border-[#DCE8DC] outline-none py-3 text-[#DCE8DC] placeholder:text-[#DCE8DC]/70"
              />

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.96 }}
                className="px-8 py-3 border border-[#DCE8DC] rounded-full hover:bg-[#DCE8DC] hover:text-[#14261D] transition-all duration-300"
              >
                Subscribe
              </motion.button>
            </div>

            <p className="mt-6 text-sm text-[#DCE8DC]/80 leading-relaxed">
              By subscribing you agree to with our{" "}
              <span className="underline cursor-pointer">Privacy Policy</span>
            </p>
          </motion.div>
        </div>

        {/* BOTTOM FOOTER */}
        <div className="pt-8 border-t border-[#DCE8DC] flex flex-col lg:flex-row justify-between items-center gap-8">

          {/* COPYRIGHT */}
          <div className="flex flex-wrap gap-8 text-sm md:text-base">
            <p>© 2023 TrailHive. All rights reserved.</p>
            <p className="underline cursor-pointer">Privacy Policy</p>
            <p className="underline cursor-pointer">Terms of Service</p>
            <p className="underline cursor-pointer">Cookies Settings</p>
          </div>

          {/* SOCIAL ICONS */}
          <div className="flex gap-4">
            {[Facebook, Instagram, Twitter, Linkedin].map((Icon, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.15, y: -2 }}
                className="cursor-pointer"
              >
                <Icon size={24} />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}