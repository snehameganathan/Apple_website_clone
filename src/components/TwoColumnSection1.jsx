import React from 'react';
import { FaApple } from 'react-icons/fa'; // For the Apple Watch logo

// Import images
import airpodsImage from '../assets/airpod.png';
import watchImage from '../assets/apple-watch-series-11.jpg';

const TwoColumnSection1 = () => {
  return (
    <section className="bg-white text-black pt-8">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-8">

        {/* Left Column: AirPods Pro 3 */}
        <div className="bg-gray-100 p-8 text-center flex flex-col items-center justify-between">
          <div> {/* Wrapper for text content */}
            <h2 className="text-4xl font-semibold mb-2">AirPods Pro 3</h2>
            <h3 className="text-xl mb-6">
              The world's best in-ear
              <br />
              Active Noise Cancellation.
            </h3>
            <div className="flex justify-center space-x-4 mb-10">
              <button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-5 rounded-full transition duration-300 text-sm">
                Learn more
              </button>
              <button className="border border-blue-600 hover:bg-blue-600 hover:text-white text-blue-600 font-semibold py-2 px-5 rounded-full transition duration-300 text-sm">
                Buy
              </button>
            </div>
          </div>
          {/* AirPods Image */}
          <div className="w-full flex justify-center mt-auto"> {/* mt-auto pushes image to bottom */}
            <img src={airpodsImage} alt="AirPods Pro 3" className="w-full max-w-xs h-auto object-contain" />
          </div>
        </div>

        {/* Right Column: Apple Watch Series 11 */}
        <div className="bg-gray-100 p-8 text-center flex flex-col items-center justify-between">
          <div> {/* Wrapper for text content */}
            <h2 className="text-4xl font-semibold mb-2 flex items-center justify-center">
              <FaApple className="text-3xl mr-2" /> WATCH SERIES 11
            </h2>
            <h3 className="text-xl mb-6">
              The ultimate watch for a healthy life.
            </h3>
            <div className="flex justify-center space-x-4 mb-10">
              <button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-5 rounded-full transition duration-300 text-sm">
                Learn more
              </button>
              <button className="border border-blue-600 hover:bg-blue-600 hover:text-white text-blue-600 font-semibold py-2 px-5 rounded-full transition duration-300 text-sm">
                Buy
              </button>
            </div>
          </div>
          {/* Apple Watch Image */}
          <div className="w-full flex justify-center mt-auto"> {/* mt-auto pushes image to bottom */}
            <img src={watchImage} alt="Apple Watch Series 11" className="w-full max-w-xs h-auto object-contain" />
          </div>
        </div>
      </div>
      
    </section>

    
  );
};

export default TwoColumnSection1;