import React from "react";
import { motion } from "motion/react";

const Variety = () => {
  return (
    <div className="min-h-screen grid grid-cols-1 md:grid-cols-2 gap-10 px-6 py-16 items-center">
      
      {/* LEFT CONTENT */}
      <motion.div
        className="flex items-center justify-center flex-col gap-6"
        initial={{ x: -150, opacity: 0 }}
        whileInView={{ x: 0, opacity: 1 }}
        viewport={{ once: true }}
        transition={{
          type: "spring",
          stiffness: 80,
          damping: 20,
          delay: 0.2,
        }}
      >
        <h1 className="text-6xl md:text-8xl font-signature text-pink-400">
          Floral's
        </h1>

        <p className="text-neutral-500 text-center max-w-2xl leading-relaxed">
          Lorem ipsum dolor sit amet consectetur, adipisicing elit. Deleniti quo
          dolore tenetur, est facere molestiae blanditiis illo odit dicta
          laborum perspiciatis pariatur neque earum voluptate fugit, totam
          beatae! Laboriosam, similique.
        </p>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="mt-4 px-8 py-3 rounded-full bg-pink-400 text-white font-medium shadow-lg hover:bg-pink-500 transition"
        >
          Explore variety
        </motion.button>
      </motion.div>
      <motion.div
        className="flex justify-center"
        initial={{ x: 200, opacity: 0 }}
        whileInView={{ x: 0, opacity: 1 }}
        viewport={{ once: true }}
        transition={{
          type: "spring",
          stiffness: 60,
          damping: 18,
          delay: 0.4, // comes after text
        }}
      >
        <motion.img
          src="/flower7.png"
          alt="Beautiful flower"
          className="rounded-2xl w-[90%] max-w-md"
          whileHover={{ scale: 1.03 }}
        />
      </motion.div>
    </div>
  );
};

export default Variety;
