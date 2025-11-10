import React from 'react';
import iphoneAirImage from '../assets/iphone-air.png'; // Adjust path if needed

const IPhoneAirSection = () => {
  return (
    <section className="bg-gray-100 text-black text-center py-10 overflow-hidden">
      <div className="container mx-auto px-4"> {/* Container for text and buttons */}
        <h2 className="text-6xl font-semibold mb-4">iPhone Air</h2>
        <h3 className="text-3xl mb-8">
          The thinnest iPhone ever.
          <br />
          With the power of pro inside.
        </h3>
        <div className="flex justify-center space-x-4 mb-10"> {/* Added mb-10 for spacing below buttons */}
          <button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-full transition duration-300">
            Learn more
          </button>
          <button className="border border-blue-600 hover:bg-blue-600 hover:text-white text-blue-600 font-semibold py-3 px-6 rounded-full transition duration-300">
            Buy
          </button>
        </div>
      </div>

      {/* iPhone Air Image - now clearly separated and below the text/buttons */}
      <div className="w-full flex justify-center"> {/* Removed mt-10 as mb-10 on buttons handles spacing */}
        <img src={iphoneAirImage} alt="iPhone Air" className="w-full max-w-full h-auto object-cover" />
      </div>
    </section>
  );
};

export default IPhoneAirSection;