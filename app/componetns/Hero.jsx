"use client"
import { motion } from "framer-motion";
import Image from "next/image";
import { useEffect, useState } from "react";

const Hero = () => {
const cards = [
  {
  title:'Shop Smarter, Live Better',
  subtitle:'Explore top-quality products, exclusive deals, and fast delivery – just for you.',
  image: "https://thumbs.dreamstime.com/b/fashion-shopping-girl-portrait-beauty-woman-shopping-bags-shopping-mall-shopper-sales-shopping-center-fashion-shopping-180239681.jpg"
}
]
  
  
  const [currentIndex, setCurrentIndex] = useState(0);

  // Auto-slide every 3 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) =>
        prevIndex + 1 >= cards.length ? 0 : prevIndex + 1
      );
    }, 3000);

    return () => clearInterval(interval);
  }, [cards.length]);

  return (
    <motion.div
     initial={{ opacity: 0, y: -50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="px-3 rounded-2xl"
    >
          <div className="relative  w-full overflow-hidden rounded-2xl py-5">
      <div
        className="flex transition-transform duration-700 ease-in-out"
        style={{
          width: `${cards.length * 100}%`,
          transform: `translateX(-${currentIndex * (100 / cards.length)}%)`,
        }}
      >
        {cards.map((card,index) => (
                <div key={index} className="relative w-full lg:h-[500px]">
      <Image src={card.image} fill alt={card.title} ></Image>

        <div className="absolute inset-0 bg-black opacity-50"></div>

        <div className="absolute inset-1 flex flex-col items-center gap-5 justify-center text-white">
          <h1 className="text-2xl lg:text-5xl text-white font-bold ms-10 text-left ">
           {card.title}
          </h1>
          <h1 className="text-center text-xl font-semibold">
            {card.subtitle}

          </h1>
        </div>
      </div>
        ))}
      </div>
    </div>
    </motion.div>
  );
};

export default Hero;
