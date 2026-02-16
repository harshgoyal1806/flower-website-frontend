import React from "react";
import { motion } from "motion/react";

const Explore = () => {
  const cardData = [
    {
      title: "Indoor Plants",
      description: "Best for Homes and tables",
      images: "/flower2.png",
    },
    {
      title: "Outdoor Plants",
      description: "Best for Balcony & terrece",
      images: "/flower4.png",
    },
    {
      title: "All Type Plants",
      description: "Best for both indoor & outdoor",
      images: "/flower7.png",
    },
  ];

  return (
    <div className="min-h-screen max-w-7xl mx-auto px-4 py-8">
      {/* Section 1: Cards */}
      <h1 className="text-2xl md:text-3xl font-body text-center max-w-2xl mx-auto">
        Explore the amazing variety of{" "}
        <span className="text-pink-500 font-semibold">flowers</span> and select
        the best flower for your home.
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">
        {cardData.map((data, idx) => (
          <motion.div
            key={idx}
            className="flex gap-4 p-4  rounded-xl shadow-md hover:shadow-xl cursor-pointer overflow-hidden"
            whileHover={{
              scale: 1.05,
              boxShadow: "0px 10px 20px rgba(0,0,0,0.2)",
            }}
          >
            <img
              src={data.images}
              alt={data.title}
              className="h-24 w-24 rounded-lg object-cover"
            />
            <div className="flex flex-col justify-center">
              <h3 className="text-lg md:text-xl font-semibold">{data.title}</h3>
              <p className="text-neutral-500 text-sm md:text-base line-clamp-2">
                {data.description}
              </p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Section 2: Story / Feature */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 place-items-center mt-12">
         <motion.div
         initial={{
            x:-120,
            opacity:0

         }}
         whileInView={{
            x:0,
            opacity:1
         }}
         transition={{
            type:"spring",
            stiffness:120,
            damping:30,
            duration:0.6,
            delay:0.2
         }}
         
         >
          <img
            src="/flower5.png"
            alt="Beautiful flower"
            className="rounded-xl max-w-full "
          />
        </motion.div>
        <div className="bg-[url('/flower7.png')] bg-contain bg-right bg-no-repeat">
          <h2 className="text-xl md:text-2xl font-semibold mb-4">
            Every flower tells a story
          </h2>
          <p className="text-neutral-700 text-sm md:text-base">
            Flowers bring beauty and joy into your space. Choosing the right plant
            can enhance your mood and create a serene atmosphere. Explore our
            curated collection of indoor and outdoor plants to find the perfect
            match for your home.
          </p>
          <button className="bg-pink-300 hover:bg-pink-400 px-4 py-1 rounded-lg mt-5">Shop now</button>
        </div>
       
      </div>
    </div>
  );
};

export default Explore;
