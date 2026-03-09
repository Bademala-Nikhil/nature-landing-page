import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Mountain } from "lucide-react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const navItems = [
    { name: "Features", id: "features" },
    { name: "Pricing", id: "pricing" },
    { name: "Blog", id: "blog" },
    { name: "About us", id: "about" },
  ];

  return (
    <header className="w-full bg-[#D7E4D7] rounded-b-[40px] px-6 h-[72px] sticky top-0 z-50 backdrop-blur-md">
      <div className="max-w-[1200px] mx-auto h-full flex items-center justify-between">

        {/* Logo */}
       <motion.div
            whileHover={{ scale: 1.03 }}
            onClick={() =>
              document.getElementById("home")?.scrollIntoView({
                behavior: "smooth",
              })
            }
            className="flex items-center gap-2 cursor-pointer"
          >
            <Mountain
              size={26}
              className="text-[#1B2A1F] fill-[#1B2A1F]"
              strokeWidth={2}
              fill="currentColor"
            />

  <span className="text-[20px] font-semibold text-[#1B2A1F]">
    TrailHive
  </span>
</motion.div>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-8 h-full">
          {navItems.map((item, index) => (
            <motion.button
              key={index}
              whileHover={{ y: -2 }}
              onClick={() =>
                document.getElementById(item.id)?.scrollIntoView({
                  behavior: "smooth",
                })
              }
              className="text-[#1B2A1F] font-medium text-[18px] relative group"
            >
              {item.name}
              <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-[#1B2A1F] transition-all duration-300 group-hover:w-full"></span>
            </motion.button>
          ))}
        </nav>

        {/* Desktop Buttons */}
        <div className="hidden lg:flex items-center gap-4">
          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            onClick={() =>
              document.getElementById("contact")?.scrollIntoView({
                behavior: "smooth",
              })
            }
            className="h-[40px] px-5 rounded-full border border-[#1B2A1F] text-[#1B2A1F] font-medium transition-all duration-300 hover:bg-white"
          >
            Contact us
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            onClick={() =>
              document.getElementById("home")?.scrollIntoView({
                behavior: "smooth",
              })
            }
            className="h-[40px] px-5 rounded-full bg-[#1B2A1F] text-white font-medium transition-all duration-300 hover:shadow-lg"
          >
            Download the app
          </motion.button>
        </div>

        {/* Mobile Toggle */}
        <button
          className="lg:hidden text-[#1B2A1F]"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            className="absolute left-0 top-[72px] w-full bg-[#D7E4D7] shadow-lg rounded-b-[30px] px-6 py-6 lg:hidden"
          >
            <div className="flex flex-col gap-5">
              {navItems.map((item, index) => (
                <button
                  key={index}
                  onClick={() => {
                    document.getElementById(item.id)?.scrollIntoView({
                      behavior: "smooth",
                    });
                    setOpen(false);
                  }}
                  className="text-[#1B2A1F] font-medium text-lg text-left"
                >
                  {item.name}
                </button>
              ))}

              <button
                onClick={() => {
                  document.getElementById("contact")?.scrollIntoView({
                    behavior: "smooth",
                  });
                  setOpen(false);
                }}
                className="h-[40px] rounded-full border border-[#1B2A1F]"
              >
                Contact us
              </button>

              <button
                onClick={() => {
                  document.getElementById("home")?.scrollIntoView({
                    behavior: "smooth",
                  });
                  setOpen(false);
                }}
                className="h-[40px] rounded-full bg-[#1B2A1F] text-white"
              >
                Download the app
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}