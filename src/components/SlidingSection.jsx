import React from 'react'; // No need for useState if not controlling via dots/arrows
import { FaApple } from 'react-icons/fa';

// Import all background images
import shrinkingBg from '../assets/shrinking-bg.jpg';
import severanceBg from '../assets/severance-bg.jpg';
import fountainOfYouthBg from '../assets/fountain-of-youth-bg.jpg'; // New image import
import yourFriendsAndNeighborsBg from '../assets/your-friends-and-neighbours-bg.jpg'; // New image import

const slides = [
  {
    title: 'SHRINKING',
    description: 'Comedy · Getting it together. Together.',
    backgroundImage: shrinkingBg,
    appleTvLogo: true,
  },
  {
    title: 'Severance',
    description: 'Thriller · Winner of 8 Emmy® Awards',
    backgroundImage: severanceBg,
    appleTvLogo: true,
  },
  { // New Slide: Fountain of Youth
    title: 'FOUNTAIN OF YOUTH',
    description: 'Action · It\'s only a legend until you discover it.',
    backgroundImage: fountainOfYouthBg,
    appleTvLogo: true,
  },
  { // New Slide: Your Friends & Neighbors
    title: 'YOUR FRIENDS & NEIGHBOURS',
    description: 'Drama · Live your best lie.',
    backgroundImage: yourFriendsAndNeighborsBg,
    appleTvLogo: true,
  },
];

const SlidingSection = () => {
  return (
    <section className="w-full relative overflow-hidden bg-black">
      <div className="flex snap-x snap-mandatory overflow-x-auto scroll-smooth h-[600px] md:h-[700px] lg:h-[800px] relative">
        {slides.map((slide, index) => (
          <div
            key={index}
            className="flex-shrink-0 w-full relative bg-cover bg-center flex items-center justify-center snap-center"
            style={{ backgroundImage: `url(${slide.backgroundImage})` }}
          >
            {/* Content Overlay */}
            <div className="relative z-10 text-white text-center p-8 flex flex-col items-start justify-end h-full w-full max-w-7xl mx-auto">
              <div className="max-w-3xl mb-12 text-left">
                {slide.appleTvLogo && (
                  <div className="mb-4 flex items-center justify-start text-3xl">
                    <FaApple className="mr-2" /> tv
                  </div>
                )}
                <h2 className="text-6xl md:text-8xl font-bold uppercase mb-4 tracking-tight leading-none">
                  {slide.title}
                </h2>
                <p className="text-xl md:text-2xl mb-8">
                  {slide.description}
                </p>
                <div className="flex justify-start space-x-4">
                  <button className="bg-white hover:bg-gray-200 text-black font-semibold py-3 px-6 rounded-full transition duration-300 text-lg">
                    Stream now
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default SlidingSection;