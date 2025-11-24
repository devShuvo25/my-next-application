// components/Hero.js
import Image from "next/image";
import Link from "next/link";
import heroImg from '@/app/assests/cute-girl-posing-at-shopping-mall-T41F3R.jpg'

export default function Hero() {
  return (
    
    <section className="bg-base-200 text-black relative  w-full overflow-hidden  py-5">
      <div className="container mx-auto px-6 py-20 flex flex-col-reverse md:flex-row items-center">
        
        {/* Left content */}
        <div className="w-full md:w-1/2 text-center md:text-left transition-transform duration-700 ease-in-out">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Upgrade Your Style <br /> with Our Latest Collection
          </h1>
          <p className="text-lg text-gray-700 mb-6">
            Discover trendy outfits, exclusive deals, and premium products for your lifestyle.
          </p>
          <div className="flex justify-center md:justify-start gap-4">
            <Link href="/shop" className="btn btn-primary btn-lg">
              Shop Now
            </Link>
            <Link href="/about" className="btn btn-outline btn-lg">
              Learn More
            </Link>
          </div>
        </div>

        {/* Right image */}
        <div className="w-full md:w-1/2 mb-10 md:mb-0 flex justify-center">
          <Image
            src={heroImg}// replace with your product image
            alt="Hero Product"
            className="w-full max-w-md rounded-lg shadow-lg"
          />
        </div>
      </div>
    </section>
  );
}
