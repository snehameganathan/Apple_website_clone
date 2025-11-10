import React, { useState } from 'react';
import { FaApple } from 'react-icons/fa';
import { FiSearch, FiShoppingBag } from 'react-icons/fi';

const Nav = () => {
  const [isStoreHovered, setIsStoreHovered] = useState(false);
  const [isMacHovered, setIsMacHovered] = useState(false);
  const [isIpadHovered, setIsIpadHovered] = useState(false);
  const [isIphoneHovered, setIsIphoneHovered] = useState(false);
  const [isWatchHovered, setIsWatchHovered] = useState(false);
  const [isAirPodsHovered, setIsAirPodsHovered] = useState(false);
  const [isTvHomeHovered, setIsTvHomeHovered] = useState(false);
  const [isEntertainmentHovered, setIsEntertainmentHovered] = useState(false); // New state for Entertainment
  const [isAccessoriesHovered, setIsAccessoriesHovered] = useState(false);     // New state for Accessories
  const [isSupportHovered, setIsSupportHovered] = useState(false);             // New state for Support

  const navItems = [
    'Store',
    'Mac',
    'iPad',
    'iPhone',
    'Watch',
    'AirPods',
    'TV & Home',
    'Entertainment', // Entertainment is here
    'Accessories',   // Accessories is here
    'Support',       // Support is here
  ];

  // Helper function to manage setting only one dropdown at a time
  const handleMouseEnter = (item) => {
    setIsStoreHovered(item === 'Store');
    setIsMacHovered(item === 'Mac');
    setIsIpadHovered(item === 'iPad');
    setIsIphoneHovered(item === 'iPhone');
    setIsWatchHovered(item === 'Watch');
    setIsAirPodsHovered(item === 'AirPods');
    setIsTvHomeHovered(item === 'TV & Home');
    setIsEntertainmentHovered(item === 'Entertainment'); // Update for Entertainment
    setIsAccessoriesHovered(item === 'Accessories');     // Update for Accessories
    setIsSupportHovered(item === 'Support');             // Update for Support
  };

  const handleMouseLeave = () => {
    setIsStoreHovered(false);
    setIsMacHovered(false);
    setIsIpadHovered(false);
    setIsIphoneHovered(false);
    setIsWatchHovered(false);
    setIsAirPodsHovered(false);
    setIsTvHomeHovered(false);
    setIsEntertainmentHovered(false); // Reset for Entertainment
    setIsAccessoriesHovered(false);     // Reset for Accessories
    setIsSupportHovered(false);             // Reset for Support
  };

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-black/60 backdrop-blur-md">
      <div className="container mx-auto flex justify-between items-center px-4 py-3">
        {/* Apple Logo */}
        <FaApple className="text-white text-xl cursor-pointer hover:text-gray-400" />

        {/* Navigation Links */}
        <ul className="hidden md:flex space-x-8">
          {navItems.map((item) => (
            <li
              key={item}
              className="relative"
              onMouseEnter={() => handleMouseEnter(item)}
              onMouseLeave={handleMouseLeave}
            >
              <a href="#" className="text-white hover:text-gray-400 text-sm">
                {item}
              </a>

              {/* Store Dropdown */}
              {item === 'Store' && isStoreHovered && (
                <div
                  className="absolute top-full left-1/2 -translate-x-1/2 mt-4 w-[600px] bg-black bg-opacity-90 rounded-b-lg shadow-lg py-8 px-10
                             opacity-0 transform -translate-y-2 animate-fadeInDropdown"
                >
                  <div className="grid grid-cols-3 gap-8 text-white">
                    <div>
                      <h4 className="text-gray-400 text-xs mb-2 uppercase tracking-wider">Shop</h4>
                      <ul>
                        <li className="mb-1"><a href="#" className="block text-lg hover:underline">Shop the Latest</a></li>
                        <li className="mb-1"><a href="#" className="block text-lg hover:underline">Mac</a></li>
                        <li className="mb-1"><a href="#" className="block text-lg hover:underline">iPad</a></li>
                        <li className="mb-1"><a href="#" className="block text-lg hover:underline">iPhone</a></li>
                        <li className="mb-1"><a href="#" className="block text-lg hover:underline">Apple Watch</a></li>
                        <li className="mb-1"><a href="#" className="block text-lg hover:underline">AirPods</a></li>
                        <li className="mb-1"><a href="#" className="block text-lg hover:underline">Accessories</a></li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="text-gray-400 text-xs mb-2 uppercase tracking-wider">Quick Links</h4>
                      <ul>
                        <li className="mb-1"><a href="#" className="block hover:underline">Find a Store</a></li>
                        <li className="mb-1"><a href="#" className="block hover:underline">Order Status</a></li>
                        <li className="mb-1"><a href="#" className="block hover:underline">Apple Trade In</a></li>
                        <li className="mb-1"><a href="#" className="block hover:underline">Ways to Buy</a></li>
                        <li className="mb-1"><a href="#" className="block hover:underline">Personal Setup</a></li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="text-gray-400 text-xs mb-2 uppercase tracking-wider">Shop Special Stores</h4>
                      <ul>
                        <li className="mb-1"><a href="#" className="block hover:underline">Education</a></li>
                        <li className="mb-1"><a href="#" className="block hover:underline">Business</a></li>
                      </ul>
                    </div>
                  </div>
                </div>
              )}

              {/* Mac Dropdown */}
              {item === 'Mac' && isMacHovered && (
                <div
                  className="absolute top-full left-1/2 -translate-x-1/2 mt-4 w-[700px] bg-black bg-opacity-90 rounded-b-lg shadow-lg py-8 px-10
                             opacity-0 transform -translate-y-2 animate-fadeInDropdown"
                >
                  <div className="grid grid-cols-3 gap-8 text-white">
                    <div>
                      <h4 className="text-gray-400 text-xs mb-2 uppercase tracking-wider">Explore Mac</h4>
                      <ul>
                        <li className="mb-1"><a href="#" className="block text-lg hover:underline">Explore All Mac</a></li>
                        <li className="mb-1"><a href="#" className="block text-lg hover:underline">MacBook Air</a></li>
                        <li className="mb-1"><a href="#" className="block text-lg hover:underline">MacBook Pro</a></li>
                        <li className="mb-1"><a href="#" className="block text-lg hover:underline">iMac</a></li>
                        <li className="mb-1"><a href="#" className="block text-lg hover:underline">Mac mini</a></li>
                        <li className="mb-1"><a href="#" className="block text-lg hover:underline">Mac Studio</a></li>
                        <li className="mb-1"><a href="#" className="block text-lg hover:underline">Mac Pro</a></li>
                        <li className="mb-1"><a href="#" className="block text-lg hover:underline">Displays</a></li>
                      </ul>
                      <h4 className="text-gray-400 text-xs mt-6 mb-2 uppercase tracking-wider">Compare Mac</h4>
                      <ul>
                        <li className="mb-1"><a href="#" className="block hover:underline">Compare Mac</a></li>
                        <li className="mb-1"><a href="#" className="block hover:underline">Switch from PC to Mac</a></li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="text-gray-400 text-xs mb-2 uppercase tracking-wider">Shop Mac</h4>
                      <ul>
                        <li className="mb-1"><a href="#" className="block hover:underline">Shop Mac</a></li>
                        <li className="mb-1"><a href="#" className="block hover:underline">Mac Accessories</a></li>
                        <li className="mb-1"><a href="#" className="block hover:underline">Ways to Buy</a></li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="text-gray-400 text-xs mb-2 uppercase tracking-wider">More from Mac</h4>
                      <ul>
                        <li className="mb-1"><a href="#" className="block hover:underline">Mac Support</a></li>
                        <li className="mb-1"><a href="#" className="block hover:underline">AppleCare</a></li>
                        <li className="mb-1"><a href="#" className="block hover:underline">macOS Tahoe</a></li>
                        <li className="mb-1"><a href="#" className="block hover:underline">Apple Intelligence</a></li>
                        <li className="mb-1"><a href="#" className="block hover:underline">Apps by Apple</a></li>
                        <li className="mb-1"><a href="#" className="block hover:underline">Even better with iPhone</a></li>
                        <li className="mb-1"><a href="#" className="block hover:underline">iCloud+</a></li>
                        <li className="mb-1"><a href="#" className="block hover:underline">Mac for Business</a></li>
                        <li className="mb-1"><a href="#" className="block hover:underline">Education</a></li>
                      </ul>
                    </div>
                  </div>
                </div>
              )}

              {/* iPad Dropdown */}
              {item === 'iPad' && isIpadHovered && (
                <div
                  className="absolute top-full left-1/2 -translate-x-1/2 mt-4 w-[700px] bg-black bg-opacity-90 rounded-b-lg shadow-lg py-8 px-10
                             opacity-0 transform -translate-y-2 animate-fadeInDropdown"
                >
                  <div className="grid grid-cols-3 gap-8 text-white">
                    <div>
                      <h4 className="text-gray-400 text-xs mb-2 uppercase tracking-wider">Explore iPad</h4>
                      <ul>
                        <li className="mb-1"><a href="#" className="block text-lg hover:underline">Explore All iPad</a></li>
                        <li className="mb-1"><a href="#" className="block text-lg hover:underline">iPad Pro</a></li>
                        <li className="mb-1"><a href="#" className="block text-lg hover:underline">iPad Air</a></li>
                        <li className="mb-1"><a href="#" className="block text-lg hover:underline">iPad</a></li>
                        <li className="mb-1"><a href="#" className="block text-lg hover:underline">iPad mini</a></li>
                        <li className="mb-1"><a href="#" className="block text-lg hover:underline">Apple Pencil</a></li>
                        <li className="mb-1"><a href="#" className="block text-lg hover:underline">Keyboards</a></li>
                      </ul>
                      <h4 className="text-gray-400 text-xs mt-6 mb-2 uppercase tracking-wider">Compare iPad</h4>
                      <ul>
                        <li className="mb-1"><a href="#" className="block hover:underline">Compare iPad</a></li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="text-gray-400 text-xs mb-2 uppercase tracking-wider">Shop iPad</h4>
                      <ul>
                        <li className="mb-1"><a href="#" className="block hover:underline">Shop iPad</a></li>
                        <li className="mb-1"><a href="#" className="block hover:underline">iPad Accessories</a></li>
                        <li className="mb-1"><a href="#" className="block hover:underline">Ways to Buy</a></li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="text-gray-400 text-xs mb-2 uppercase tracking-wider">More from iPad</h4>
                      <ul>
                        <li className="mb-1"><a href="#" className="block hover:underline">iPad Support</a></li>
                        <li className="mb-1"><a href="#" className="block hover:underline">AppleCare</a></li>
                        <li className="mb-1"><a href="#" className="block hover:underline">iPadOS 26</a></li>
                        <li className="mb-1"><a href="#" className="block hover:underline">Apple Intelligence</a></li>
                        <li className="mb-1"><a href="#" className="block hover:underline">Apps by Apple</a></li>
                        <li className="mb-1"><a href="#" className="block hover:underline">iCloud+</a></li>
                        <li className="mb-1"><a href="#" className="block hover:underline">Education</a></li>
                      </ul>
                    </div>
                  </div>
                </div>
              )}

              {/* iPhone Dropdown */}
              {item === 'iPhone' && isIphoneHovered && (
                <div
                  className="absolute top-full left-1/2 -translate-x-1/2 mt-4 w-[700px] bg-black bg-opacity-90 rounded-b-lg shadow-lg py-8 px-10
                             opacity-0 transform -translate-y-2 animate-fadeInDropdown"
                >
                  <div className="grid grid-cols-3 gap-8 text-white">
                    <div>
                      <h4 className="text-gray-400 text-xs mb-2 uppercase tracking-wider">Explore iPhone</h4>
                      <ul>
                        <li className="mb-1"><a href="#" className="block text-lg hover:underline">Explore All iPhone</a></li>
                        <li className="mb-1"><a href="#" className="block text-lg hover:underline">iPhone 17 Pro</a></li>
                        <li className="mb-1"><a href="#" className="block text-lg hover:underline">iPhone Air</a></li>
                        <li className="mb-1"><a href="#" className="block text-lg hover:underline">iPhone 17</a></li>
                        <li className="mb-1"><a href="#" className="block text-lg hover:underline">iPhone 16</a></li>
                        <li className="mb-1"><a href="#" className="block text-lg hover:underline">iPhone 16e</a></li>
                      </ul>
                      <h4 className="text-gray-400 text-xs mt-6 mb-2 uppercase tracking-wider">Compare iPhone</h4>
                      <ul>
                        <li className="mb-1"><a href="#" className="block hover:underline">Compare iPhone</a></li>
                        <li className="mb-1"><a href="#" className="block hover:underline">Switch from Android</a></li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="text-gray-400 text-xs mb-2 uppercase tracking-wider">Shop iPhone</h4>
                      <ul>
                        <li className="mb-1"><a href="#" className="block hover:underline">Shop iPhone</a></li>
                        <li className="mb-1"><a href="#" className="block hover:underline">iPhone Accessories</a></li>
                        <li className="mb-1"><a href="#" className="block hover:underline">Trade In</a></li>
                        <li className="mb-1"><a href="#" className="block hover:underline">Ways to Buy</a></li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="text-gray-400 text-xs mb-2 uppercase tracking-wider">More from iPhone</h4>
                      <ul>
                        <li className="mb-1"><a href="#" className="block hover:underline">iPhone Support</a></li>
                        <li className="mb-1"><a href="#" className="block hover:underline">AppleCare</a></li>
                        <li className="mb-1"><a href="#" className="block hover:underline">iOS 26</a></li>
                        <li className="mb-1"><a href="#" className="block hover:underline">Apple Intelligence</a></li>
                        <li className="mb-1"><a href="#" className="block hover:underline">iPhone Privacy</a></li>
                        <li className="mb-1"><a href="#" className="block hover:underline">Even better with Mac</a></li>
                        <li className="mb-1"><a href="#" className="block hover:underline">iCloud+</a></li>
                        <li className="mb-1"><a href="#" className="block hover:underline">Wallet</a></li>
                        <li className="mb-1"><a href="#" className="block hover:underline">Siri</a></li>
                      </ul>
                    </div>
                  </div>
                </div>
              )}

              {/* Watch Dropdown */}
              {item === 'Watch' && isWatchHovered && (
                <div
                  className="absolute top-full left-1/2 -translate-x-1/2 mt-4 w-[700px] bg-black bg-opacity-90 rounded-b-lg shadow-lg py-8 px-10
                             opacity-0 transform -translate-y-2 animate-fadeInDropdown"
                >
                  <div className="grid grid-cols-3 gap-8 text-white">
                    <div>
                      <h4 className="text-gray-400 text-xs mb-2 uppercase tracking-wider">Explore Watch</h4>
                      <ul>
                        <li className="mb-1"><a href="#" className="block text-lg hover:underline">Explore All Apple Watch</a></li>
                        <li className="mb-1"><a href="#" className="block text-lg hover:underline">Apple Watch Series 11</a></li>
                        <li className="mb-1"><a href="#" className="block text-lg hover:underline">Apple Watch SE 3</a></li>
                        <li className="mb-1"><a href="#" className="block text-lg hover:underline">Apple Watch Ultra 3</a></li>
                        <li className="mb-1"><a href="#" className="block text-lg hover:underline">Apple Watch Nike</a></li>
                      </ul>
                      <h4 className="text-gray-400 text-xs mt-6 mb-2 uppercase tracking-wider">Compare Watch</h4>
                      <ul>
                        <li className="mb-1"><a href="#" className="block hover:underline">Compare Watch</a></li>
                        <li className="mb-1"><a href="#" className="block hover:underline">Why Apple Watch</a></li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="text-gray-400 text-xs mb-2 uppercase tracking-wider">Shop Watch</h4>
                      <ul>
                        <li className="mb-1"><a href="#" className="block hover:underline">Shop Apple Watch</a></li>
                        <li className="mb-1"><a href="#" className="block hover:underline">Apple Watch Straps</a></li>
                        <li className="mb-1"><a href="#" className="block hover:underline">Apple Watch Accessories</a></li>
                        <li className="mb-1"><a href="#" className="block hover:underline">Ways to Buy</a></li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="text-gray-400 text-xs mb-2 uppercase tracking-wider">More from Watch</h4>
                      <ul>
                        <li className="mb-1"><a href="#" className="block hover:underline">Apple Watch Support</a></li>
                        <li className="mb-1"><a href="#" className="block hover:underline">AppleCare</a></li>
                        <li className="mb-1"><a href="#" className="block hover:underline">watchOS 26</a></li>
                        <li className="mb-1"><a href="#" className="block hover:underline">Apple Watch For Your Kids</a></li>
                        <li className="mb-1"><a href="#" className="block hover:underline">Apps by Apple</a></li>
                      </ul>
                    </div>
                  </div>
                </div>
              )}

              {/* AirPods Dropdown */}
              {item === 'AirPods' && isAirPodsHovered && (
                <div
                  className="absolute top-full left-1/2 -translate-x-1/2 mt-4 w-[600px] bg-black bg-opacity-90 rounded-b-lg shadow-lg py-8 px-10
                             opacity-0 transform -translate-y-2 animate-fadeInDropdown"
                >
                  <div className="grid grid-cols-3 gap-8 text-white">
                    <div>
                      <h4 className="text-gray-400 text-xs mb-2 uppercase tracking-wider">Explore AirPods</h4>
                      <ul>
                        <li className="mb-1"><a href="#" className="block text-lg hover:underline">Explore All AirPods</a></li>
                        <li className="mb-1"><a href="#" className="block text-lg hover:underline">AirPods 4</a></li>
                        <li className="mb-1"><a href="#" className="block text-lg hover:underline">AirPods Pro 3</a></li>
                        <li className="mb-1"><a href="#" className="block text-lg hover:underline">AirPods Max</a></li>
                      </ul>
                      <h4 className="text-gray-400 text-xs mt-6 mb-2 uppercase tracking-wider">Compare AirPods</h4>
                      <ul>
                        <li className="mb-1"><a href="#" className="block hover:underline">Compare AirPods</a></li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="text-gray-400 text-xs mb-2 uppercase tracking-wider">Shop AirPods</h4>
                      <ul>
                        <li className="mb-1"><a href="#" className="block hover:underline">Shop AirPods</a></li>
                        <li className="mb-1"><a href="#" className="block hover:underline">AirPods Accessories</a></li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="text-gray-400 text-xs mb-2 uppercase tracking-wider">More from AirPods</h4>
                      <ul>
                        <li className="mb-1"><a href="#" className="block hover:underline">AirPods Support</a></li>
                        <li className="mb-1"><a href="#" className="block hover:underline">AppleCare</a></li>
                        <li className="mb-1"><a href="#" className="block hover:underline">Apple Music</a></li>
                      </ul>
                    </div>
                  </div>
                </div>
              )}

              {/* TV & Home Dropdown */}
              {item === 'TV & Home' && isTvHomeHovered && (
                <div
                  className="absolute top-full left-1/2 -translate-x-1/2 mt-4 w-[700px] bg-black bg-opacity-90 rounded-b-lg shadow-lg py-8 px-10
                             opacity-0 transform -translate-y-2 animate-fadeInDropdown"
                >
                  <div className="grid grid-cols-3 gap-8 text-white">
                    <div>
                      <h4 className="text-gray-400 text-xs mb-2 uppercase tracking-wider">Explore TV & Home</h4>
                      <ul>
                        <li className="mb-1"><a href="#" className="block text-lg hover:underline">Explore TV & Home</a></li>
                        <li className="mb-1"><a href="#" className="block text-lg hover:underline">Apple TV 4K</a></li>
                        <li className="mb-1"><a href="#" className="block text-lg hover:underline">HomePod</a></li>
                        <li className="mb-1"><a href="#" className="block text-lg hover:underline">HomePod mini</a></li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="text-gray-400 text-xs mb-2 uppercase tracking-wider">Shop TV & Home</h4>
                      <ul>
                        <li className="mb-1"><a href="#" className="block hover:underline">Shop Apple TV 4K</a></li>
                        <li className="mb-1"><a href="#" className="block hover:underline">Shop HomePod</a></li>
                        <li className="mb-1"><a href="#" className="block hover:underline">Shop HomePod mini</a></li>
                        <li className="mb-1"><a href="#" className="block hover:underline">TV & Home Accessories</a></li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="text-gray-400 text-xs mb-2 uppercase tracking-wider">More from TV & Home</h4>
                      <ul>
                        <li className="mb-1"><a href="#" className="block hover:underline">Apple TV Support</a></li>
                        <li className="mb-1"><a href="#" className="block hover:underline">HomePod Support</a></li>
                        <li className="mb-1"><a href="#" className="block hover:underline">AppleCare for Apple TV</a></li>
                        <li className="mb-1"><a href="#" className="block hover:underline">AppleCare for HomePod</a></li>
                        <li className="mb-1"><a href="#" className="block hover:underline">Apple TV app</a></li>
                        <li className="mb-1"><a href="#" className="block hover:underline">Apple TV+</a></li>
                        <li className="mb-1"><a href="#" className="block hover:underline">Home app</a></li>
                        <li className="mb-1"><a href="#" className="block hover:underline">Apple Music</a></li>
                        <li className="mb-1"><a href="#" className="block hover:underline">Siri</a></li>
                        <li className="mb-1"><a href="#" className="block hover:underline">AirPlay</a></li>
                      </ul>
                    </div>
                  </div>
                </div>
              )}

              {/* Entertainment Dropdown (New!) */}
              {item === 'Entertainment' && isEntertainmentHovered && (
                <div
                  className="absolute top-full left-1/2 -translate-x-1/2 mt-4 w-[600px] bg-black bg-opacity-90 rounded-b-lg shadow-lg py-8 px-10
                             opacity-0 transform -translate-y-2 animate-fadeInDropdown"
                >
                  <div className="grid grid-cols-2 gap-8 text-white"> {/* Using 2 columns for this one */}
                    <div>
                      <h4 className="text-gray-400 text-xs mb-2 uppercase tracking-wider">Explore Entertainment</h4>
                      <ul>
                        <li className="mb-1"><a href="#" className="block text-lg hover:underline">Explore Entertainment</a></li>
                        <li className="mb-1"><a href="#" className="block text-lg hover:underline">Apple One</a></li>
                        <li className="mb-1"><a href="#" className="block text-lg hover:underline">Apple TV+</a></li>
                        <li className="mb-1"><a href="#" className="block text-lg hover:underline">Apple Music</a></li>
                        <li className="mb-1"><a href="#" className="block text-lg hover:underline">Apple Arcade</a></li>
                        <li className="mb-1"><a href="#" className="block text-lg hover:underline">Apple Podcasts</a></li>
                        <li className="mb-1"><a href="#" className="block text-lg hover:underline">Apple Books</a></li>
                        <li className="mb-1"><a href="#" className="block text-lg hover:underline">App Store</a></li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="text-gray-400 text-xs mb-2 uppercase tracking-wider">Support</h4>
                      <ul>
                        <li className="mb-1"><a href="#" className="block hover:underline">Apple TV+ Support</a></li>
                        <li className="mb-1"><a href="#" className="block hover:underline">Apple Music Support</a></li>
                      </ul>
                    </div>
                  </div>
                </div>
              )}

              {/* Accessories Dropdown (New!) */}
              {item === 'Accessories' && isAccessoriesHovered && (
                <div
                  className="absolute top-full left-1/2 -translate-x-1/2 mt-4 w-[600px] bg-black bg-opacity-90 rounded-b-lg shadow-lg py-8 px-10
                             opacity-0 transform -translate-y-2 animate-fadeInDropdown"
                >
                  <div className="grid grid-cols-2 gap-8 text-white"> {/* Using 2 columns for this one */}
                    <div>
                      <h4 className="text-gray-400 text-xs mb-2 uppercase tracking-wider">Shop Accessories</h4>
                      <ul>
                        <li className="mb-1"><a href="#" className="block text-lg hover:underline">Shop All Accessories</a></li>
                        <li className="mb-1"><a href="#" className="block text-lg hover:underline">Mac</a></li>
                        <li className="mb-1"><a href="#" className="block text-lg hover:underline">iPad</a></li>
                        <li className="mb-1"><a href="#" className="block text-lg hover:underline">iPhone</a></li>
                        <li className="mb-1"><a href="#" className="block text-lg hover:underline">Apple Watch</a></li>
                        <li className="mb-1"><a href="#" className="block text-lg hover:underline">AirPods</a></li>
                        <li className="mb-1"><a href="#" className="block text-lg hover:underline">TV & Home</a></li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="text-gray-400 text-xs mb-2 uppercase tracking-wider">Explore Accessories</h4>
                      <ul>
                        <li className="mb-1"><a href="#" className="block hover:underline">Made by Apple</a></li>
                        <li className="mb-1"><a href="#" className="block hover:underline">Beats</a></li>
                        <li className="mb-1"><a href="#" className="block hover:underline">AirTag</a></li>
                      </ul>
                    </div>
                  </div>
                </div>
              )}

              {/* Support Dropdown (New!) */}
              {item === 'Support' && isSupportHovered && (
                <div
                  className="absolute top-full left-1/2 -translate-x-1/2 mt-4 w-[600px] bg-black bg-opacity-90 rounded-b-lg shadow-lg py-8 px-10
                             opacity-0 transform -translate-y-2 animate-fadeInDropdown"
                >
                  <div className="grid grid-cols-3 gap-8 text-white"> {/* Using 3 columns for this one */}
                    <div>
                      <h4 className="text-gray-400 text-xs mb-2 uppercase tracking-wider">Explore Support</h4>
                      <ul>
                        <li className="mb-1"><a href="#" className="block text-lg hover:underline">iPhone</a></li>
                        <li className="mb-1"><a href="#" className="block text-lg hover:underline">Mac</a></li>
                        <li className="mb-1"><a href="#" className="block text-lg hover:underline">iPad</a></li>
                        <li className="mb-1"><a href="#" className="block text-lg hover:underline">Watch</a></li>
                        <li className="mb-1"><a href="#" className="block text-lg hover:underline">AirPods</a></li>
                        <li className="mb-1"><a href="#" className="block text-lg hover:underline">Music</a></li>
                        <li className="mb-1"><a href="#" className="block text-lg hover:underline">TV</a></li>
                      </ul>
                      <h4 className="text-gray-400 text-xs mt-6 mb-2 uppercase tracking-wider">Explore Support</h4> {/* Duplicated from image */}
                    </div>
                    <div>
                      <h4 className="text-gray-400 text-xs mb-2 uppercase tracking-wider">Get Help</h4>
                      <ul>
                        <li className="mb-1"><a href="#" className="block hover:underline">Community</a></li>
                        <li className="mb-1"><a href="#" className="block hover:underline">Check Coverage</a></li>
                        <li className="mb-1"><a href="#" className="block hover:underline">Genius Bar</a></li>
                        <li className="mb-1"><a href="#" className="block hover:underline">Repair</a></li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="text-gray-400 text-xs mb-2 uppercase tracking-wider">Helpful Topics</h4>
                      <ul>
                        <li className="mb-1"><a href="#" className="block hover:underline">Get AppleCare</a></li>
                        <li className="mb-1"><a href="#" className="block hover:underline">Apple Account and Password</a></li>
                        <li className="mb-1"><a href="#" className="block hover:underline">Billing & Subscriptions</a></li>
                        <li className="mb-1"><a href="#" className="block hover:underline">Accessibility</a></li>
                      </ul>
                    </div>
                  </div>
                </div>
              )}
            </li>
          ))}
        </ul>

        {/* Icons (Search and Bag) */}
        <div className="flex space-x-4">
          <FiSearch className="text-white text-lg cursor-pointer hover:text-gray-400" />
          <FiShoppingBag className="text-white text-lg cursor-pointer hover:text-gray-400" />
        </div>
      </div>
    </nav>
  );
};

export default Nav;