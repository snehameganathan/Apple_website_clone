import React from 'react';
import { FaApple } from 'react-icons/fa'; // For the Apple Trade In logo

// Import images - These will be used as background images for each column
import macbookAirBg from '../assets/macbook-air.jpg'; // Make sure this is a wide, suitable background image
import tradeInBg from '../assets/trade-in.png';     // Make sure this is a wide, suitable background image

const TwoColumnSection3 = () => {
  return (
    <section className="bg-white text-black pb-8"> {/* py-0 because columns will define their own vertical padding */}
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-8">

        {/* Left Column: MacBook Air */}
        <div
          className="relative h-[600px] md:h-[500px] flex items-center justify-center text-center overflow-hidden " // Adjust height as needed
          style={{ backgroundImage: `url(${macbookAirBg})`, backgroundSize: 'cover', backgroundPosition: 'center' }}
        >
          {/* Optional: Overlay for better text readability, similar to iPad Air section */}
          <div className="absolute inset-0 bg-blue-100 opacity-60"></div>

          <div className="relative z-10 p-8 text-black"> {/* Text color might need to be white depending on image */}
            <h2 className="text-4xl font-semibold mb-2">MacBook Air</h2>
            <h3 className="text-xl mb-6">
              Sky blue colour.
              <br />
              Sky high performance with M4.
            </h3>
            <div className="flex justify-center space-x-4">
              <button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-5 rounded-full transition duration-300 text-sm">
                Learn more
              </button>
              <button className="border border-blue-700 hover:bg-blue-700 hover:text-white text-blue-700 font-semibold py-2 px-5 rounded-full transition duration-300 text-sm">
                Buy
              </button>
            </div>
          </div>
        </div>

        {/* Right Column: Apple Trade In */}
        <div
          className="relative h-[600px] md:h-[500px] flex items-center justify-center text-center overflow-hidden" // Adjust height as needed
          style={{ backgroundImage: `url(${tradeInBg})`, backgroundSize: 'cover', backgroundPosition: 'center' }}
        >
          {/* Optional: Overlay for better text readability */}
          <div className="absolute inset-0 bg-white opacity-40"></div> {/* Adjust overlay color/opacity */}

          <div className="relative z-10 p-8 text-black"> {/* Text color set to black for better contrast */}
            <h2 className="text-4xl font-semibold mb-2 flex items-center justify-center">
              <FaApple className="text-3xl mr-2" /> Trade In
            </h2>
            <h3 className="text-xl mb-6">
              Upgrade and save.
              <br />
              It's that easy.
            </h3>
            <div className="flex justify-center"> {/* Only one button here */}
              <button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-5 rounded-full transition duration-300 text-sm">
                Get your estimate
              </button>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default TwoColumnSection3;