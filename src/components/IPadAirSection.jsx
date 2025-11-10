import React from 'react';
import ipadAirImage from '../assets/ipad-air.png'; // This image will now be used as a background

const IPadAirSection = () => {
  return (
    <section
      className="relative h-screen bg-cover bg-center flex items-center justify-center text-black overflow-hidden"
      style={{ backgroundImage: `url(${ipadAirImage})` }} // Set the image as background
    >
      <div className="absolute inset-0 bg-blue-100 opacity-70"></div> {/* Optional: Add a subtle overlay for readability, adjust opacity */}

      <div className="relative z-10 text-center container mx-auto px-4"> {/* z-10 to bring content above background/overlay */}
        <h2 className="text-6xl font-semibold mb-4">
          iPad <span className="font-light italic text-blue-800">air</span>
        </h2>
        <h3 className="text-3xl mb-8">
          Now supercharged by the M3 chip.
        </h3>
        <div className="flex justify-center space-x-4">
          <button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-full transition duration-300">
            Learn more
          </button>
          <button className="border border-blue-600 hover:bg-blue-600 hover:text-white text-blue-600 font-semibold py-3 px-6 rounded-full transition duration-300">
            Buy
          </button>
        </div>
      </div>
    </section>
  );
};

export default IPadAirSection;