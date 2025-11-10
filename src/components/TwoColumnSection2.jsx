import React from 'react';

// Import images
import ipadProImage from '../assets/ipad-pro.jpg';
import macbookProImage from '../assets/mac-pro14.png';

const TwoColumnSection2 = () => {
  return (
    <section className="bg-white text-white py-8">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-8">

        {/* Left Column: iPad Pro */}
        <div className="bg-black p-8  text-center flex flex-col items-center justify-between border border-gray-800">
          <div>
            <h2 className="text-4xl font-semibold mb-2">iPad Pro</h2>
            <h3 className="text-xl mb-6 text-gray-300">
              Advanced AI performance
              <br />
              and game-changing capabilities.
            </h3>
            <div className="flex justify-center space-x-4 mb-10">
              <button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-5 rounded-full transition duration-300 text-sm">
                Learn more
              </button>
              <button className="border border-white hover:bg-white hover:text-black text-white font-semibold py-2 px-5 rounded-full transition duration-300 text-sm">
                Buy
              </button>
            </div>
          </div>
          {/* iPad Image */}
          <div className="w-full flex justify-center mt-auto">
            <img
              src={ipadProImage}
              alt="iPad Pro"
              className="w-full max-w-xs h-auto object-contain"
            />
          </div>
        </div>

        {/* Right Column: MacBook Pro 14" */}
        <div className="bg-black p-8 text-center flex flex-col items-center justify-between border border-gray-800">
          <div>
            <h2 className="text-4xl font-semibold mb-2">MacBook Pro 14"</h2>
            <h3 className="text-xl mb-6 text-gray-300">
              Supercharged by M5.
            </h3>
            <div className="flex justify-center space-x-4 mb-10">
              <button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-5 rounded-full transition duration-300 text-sm">
                Learn more
              </button>
              <button className="border border-white hover:bg-white hover:text-black text-white font-semibold py-2 px-5 rounded-full transition duration-300 text-sm">
                Buy
              </button>
            </div>
          </div>
          {/* MacBook Image */}
          <div className="w-full flex justify-center mt-auto">
            <img
              src={macbookProImage}
              alt="MacBook Pro 14"
              className="w-full max-w-xs h-auto object-contain"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default TwoColumnSection2;
