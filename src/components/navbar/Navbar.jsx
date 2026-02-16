import React, { useState,useEffect} from "react";
import { FaSeedling } from "react-icons/fa";
import { GiHamburgerMenu } from "react-icons/gi";
import { MdClose } from "react-icons/md";
import { AnimatePresence, motion } from "motion/react";

const Navbar = () => {
  const [open, setOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true); // User scrolled past 50px
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled ? "bg-gradient-to-r from-white via-pink-100 to-white shadow-md backdrop-blur-sm" : "bg-transparent"

      }`}>
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <motion.h1 className="text-3xl flex items-center gap-2 font-signature text-black"
         initial={{
           y:-140,
           opacity:0,
           scale:0
         }}
         animate={{
          y:0,
          opacity:1,
          scale:1
         }}
         transition={{
           type:"spring",
           stiffness:120,
           damping:20,
           duration:0.6
         }}


        >
          <FaSeedling className="text-pink-300" />
          Flower World
        </motion.h1>

        <nav className="hidden md:flex items-center gap-6 font-body text-lg font-semibold">
          <li className="list-none cursor-pointer hover:text-pink-300">
            Variety
          </li>
          <li className="list-none cursor-pointer hover:text-pink-300">About</li>
          <li className="list-none cursor-pointer hover:text-pink-300">
            Contact
          </li>
          <button className="bg-pink-300 hover:bg-pink-300 px-4 py-1 rounded-xl font-body text-white">
            Shop
          </button>
        </nav>
        <button className="md:hidden text-3xl" onClick={() => setOpen(!open)}>
          {open ? <MdClose /> : <GiHamburgerMenu />}
        </button>
      </div>
      <AnimatePresence>
        {
          open && (
          <motion.nav
            className="flex flex-col gap-6 px-6 py-6  md:hidden font-body absolute top-full left-0 w-full shadow-lg"
            initial={{ y: -20, opacity: 0, scale: 0.95 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: -20, opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
          >
            <li className="list-none cursor-pointer hover:text-pink-300">
              Variety
            </li>
            <li className="list-none cursor-pointer hover:text-pink-300">
              About
            </li>
            <li className="list-none cursor-pointer hover:text-pink-300">
              Contact
            </li>
            <button className="bg-pink-400 hover:bg-pink-500 px-4 py-2 rounded-xl font-body text-white w-full md:w-auto">
              Shop
            </button>
          </motion.nav>
          )
        }  
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
