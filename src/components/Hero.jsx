import React from 'react';
import iphoneImage from '../assets/iphone-17-pro.png'; // Adjust path if needed

const Hero = () => {
  return (
    <section className="bg-black text-white text-center pt-20 overflow-hidden"> {/* Removed 'relative' from section */}
      <div className="container mx-auto px-4 mb-10"> {/* Added mb-10 for spacing before image */}
        <h1 className="text-6xl font-semibold mb-4">iPhone 17 Pro</h1>
        <h2 className="text-3xl mb-8">All out Pro.</h2>
        <div className="flex justify-center space-x-4">
          <button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-full transition duration-300">
            Learn more
          </button>
          <button className="border border-blue-700 hover:bg-blue-700 hover:text-white text-blue-700 font-semibold py-3 px-6 rounded-full transition duration-300">
            Buy
          </button>
        </div>
      </div>

      {/* iPhone Image - now flows naturally below the text */}
      <div className="w-full flex justify-center mt-10"> {/* Added mt-10 for spacing after buttons */}
        <img src={iphoneImage} alt="iPhone 17 Pro" className="w-full max-w-full h-auto object-cover" />
      </div>
    </section>
  );
};

export default Hero;