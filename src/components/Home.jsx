import React from "react";
import {motion} from "motion/react"
const Home = () => {
  return (
    <div className=" relative min-h-screen flex flex-col items-center justify-center text-center px-4 bg-[url('/002.png')] bg-cover bg-center bg-no-repeat">
      
      <img src="/flower8.png" alt="" className="absolute left-0 bottom-0 h-80 w-80" />
      <h1 className="text-3xl md:text-3xl font-signature text-neutral-900">
        Bloom Your Day with Nature’s Beauty
      </h1>
      <p className="mt-4 text-lg md:text-xl font-body text-neutral-900 max-w-xl">
        Fresh flowers, handpicked and delivered with love to brighten your
        space.
      </p>
      <button className=" mt-4  bg-pink-500 hover:bg-pink-400 px-4 py-2 rounded-lg text-white font-semibold">
        Explore
      </button>
    </div>
  );
};

export default Home;
