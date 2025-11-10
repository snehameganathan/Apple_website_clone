import React from 'react';
import { FaApple } from 'react-icons/fa'; // In case you want to use the Apple logo in the footer, though not in the image

const Footer = () => {
  return (
    <footer className="bg-gray-100 text-gray-600 text-sm py-8">
      <div className="container mx-auto px-4 max-w-7xl">

        {/* Top Disclaimer/Legal Text */}
        <div className="border-b border-gray-300 pb-4 mb-4">
          <p className="mb-2">
            Instant cashback is available with the purchase of an <a href="#" className="text-blue-600 hover:underline">eligible product</a> with qualifying American Express, Axis Bank and ICICI Bank cards only. Minimum transaction value of ₹10001 applies. <a href="#" className="text-blue-600 hover:underline">Click here</a> to see instant cashback amounts and eligible devices. Instant cashback is available for up to two orders per rolling 90-day period with an eligible card. Card eligibility is subject to terms and conditions between you and your card issuer. Total transaction value is calculated after any trade-in credit or eligible discount is applied. Any subsequent order adjustment(s) or cancellation(s) may result in instant cashback being recalculated, and any refund may be adjusted to account for instant cashback clawback; this may result in no refund being made to you. Offer may be revised or withdrawn at any time without any prior notice. <a href="#" className="text-blue-600 hover:underline">Additional terms apply.</a> Instant cashback is not available to business customers and cannot be combined with Apple Store for Education or Corporate Employee Purchase Plan pricing. Multiple separate orders cannot be combined for instant cashback.
          </p>
          <p className="mb-2">
            ²No Cost EMI is available with the purchase of an <a href="#" className="text-blue-600 hover:underline">eligible product</a> made using qualifying cards on 3- or 6-month tenures from most leading card issuers. Monthly pricing is rounded to the nearest rupee. Exact pricing will be provided by your card issuer, subject to your card issuer’s terms and conditions. Minimum order spend applies as per your card issuer’s threshold. No Cost EMI is not available to business customers and cannot be combined with Apple Store for Education or Corporate Employee Purchase Plan pricing. Card eligibility is subject to terms and conditions between you and your card issuer. Offer may be revised or withdrawn at any time without any prior notice. <a href="#" className="text-blue-600 hover:underline">Terms apply.</a>
          </p>
          <p className="mb-2">
            ³Testing conducted by Apple in July 2025 using AirPods Pro 3 paired with iPhone 16 with pre-release AirPods firmware and iOS 26. Noise reduction was tested in accordance with IEC 60284-22. Comparison made against the best-selling wireless in-ear headphones commercially available at the time of testing. Performance depends on device settings, environment and many other factors.
          </p>
          <p className="mb-2">
            A subscription is required for Apple TV+.
          </p>
          <p>
            Features are subject to change. Some features, applications and services may not be available in all regions or languages.
          </p>
        </div>

        {/* Footer Navigation Columns */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-y-8 md:gap-y-0 md:gap-x-4 mb-4">
          {/* Column 1: Shop and Learn */}
          <div>
            <h4 className="font-semibold text-gray-800 mb-2">Shop and Learn</h4>
            <ul className="space-y-1">
              <li><a href="#" className="hover:underline">Store</a></li>
              <li><a href="#" className="hover:underline">Mac</a></li>
              <li><a href="#" className="hover:underline">iPad</a></li>
              <li><a href="#" className="hover:underline">iPhone</a></li>
              <li><a href="#" className="hover:underline">Watch</a></li>
              <li><a href="#" className="hover:underline">AirPods</a></li>
              <li><a href="#" className="hover:underline">TV & Home</a></li>
              <li><a href="#" className="hover:underline">AirTag</a></li>
              <li><a href="#" className="hover:underline">Accessories</a></li>
              <li><a href="#" className="hover:underline">Gift Cards</a></li>
            </ul>
            <h4 className="font-semibold text-gray-800 mt-4 mb-2">Apple Wallet</h4>
            <ul className="space-y-1">
              <li><a href="#" className="hover:underline">Wallet</a></li>
            </ul>
          </div>

          {/* Column 2: Account & Entertainment */}
          <div>
            <h4 className="font-semibold text-gray-800 mb-2">Account</h4>
            <ul className="space-y-1">
              <li><a href="#" className="hover:underline">Manage Your Apple Account</a></li>
              <li><a href="#" className="hover:underline">Apple Store Account</a></li>
              <li><a href="#" className="hover:underline">iCloud.com</a></li>
            </ul>
            <h4 className="font-semibold text-gray-800 mt-4 mb-2">Entertainment</h4>
            <ul className="space-y-1">
              <li><a href="#" className="hover:underline">Apple One</a></li>
              <li><a href="#" className="hover:underline">Apple TV+</a></li>
              <li><a href="#" className="hover:underline">Apple Music</a></li>
              <li><a href="#" className="hover:underline">Apple Arcade</a></li>
              <li><a href="#" className="hover:underline">Apple Podcasts</a></li>
              <li><a href="#" className="hover:underline">Apple Books</a></li>
              <li><a href="#" className="hover:underline">App Store</a></li>
            </ul>
          </div>

          {/* Column 3: Apple Store */}
          <div>
            <h4 className="font-semibold text-gray-800 mb-2">Apple Store</h4>
            <ul className="space-y-1">
              <li><a href="#" className="hover:underline">Find a Store</a></li>
              <li><a href="#" className="hover:underline">Genius Bar</a></li>
              <li><a href="#" className="hover:underline">Today at Apple</a></li>
              <li><a href="#" className="hover:underline">Group Reservations</a></li>
              <li><a href="#" className="hover:underline">Apple Camp</a></li>
              <li><a href="#" className="hover:underline">Apple Trade In</a></li>
              <li><a href="#" className="hover:underline">Ways to Buy</a></li>
              <li><a href="#" className="hover:underline">Recycling Programme</a></li>
              <li><a href="#" className="hover:underline">Order Status</a></li>
              <li><a href="#" className="hover:underline">Shopping Help</a></li>
            </ul>
          </div>

          {/* Column 4: For Business & For Healthcare */}
          <div>
            <h4 className="font-semibold text-gray-800 mb-2">For Business</h4>
            <ul className="space-y-1">
              <li><a href="#" className="hover:underline">Apple and Business</a></li>
              <li><a href="#" className="hover:underline">Shop for Business</a></li>
            </ul>
            <h4 className="font-semibold text-gray-800 mt-4 mb-2">For Education</h4>
            <ul className="space-y-1">
              <li><a href="#" className="hover:underline">Apple and Education</a></li>
              <li><a href="#" className="hover:underline">Shop for Education</a></li>
              <li><a href="#" className="hover:underline">Shop for University</a></li>
            </ul>
            <h4 className="font-semibold text-gray-800 mt-4 mb-2">For Healthcare</h4>
            <ul className="space-y-1">
              <li><a href="#" className="hover:underline">Apple in Healthcare</a></li>
              <li><a href="#" className="hover:underline">Health on Apple Watch</a></li>
            </ul>
            <h4 className="font-semibold text-gray-800 mt-4 mb-2">For Government</h4>
            <ul className="space-y-1">
              <li><a href="#" className="hover:underline">Shop for Government</a></li>
            </ul>
          </div>

          {/* Column 5: Apple Values & About Apple */}
          <div>
            <h4 className="font-semibold text-gray-800 mb-2">Apple Values</h4>
            <ul className="space-y-1">
              <li><a href="#" className="hover:underline">Accessibility</a></li>
              <li><a href="#" className="hover:underline">Education</a></li>
              <li><a href="#" className="hover:underline">Environment</a></li>
              <li><a href="#" className="hover:underline">Privacy</a></li>
              <li><a href="#" className="hover:underline">Supply Chain Innovation</a></li>
            </ul>
            <h4 className="font-semibold text-gray-800 mt-4 mb-2">About Apple</h4>
            <ul className="space-y-1">
              <li><a href="#" className="hover:underline">Newsroom</a></li>
              <li><a href="#" className="hover:underline">Apple Leadership</a></li>
              <li><a href="#" className="hover:underline">Career Opportunities</a></li>
              <li><a href="#" className="hover:underline">Investors</a></li>
              <li><a href="#" className="hover:underline">Ethics & Compliance</a></li>
              <li><a href="#" className="hover:underline">Events</a></li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal/Copyright */}
        <div className="border-t border-gray-300 pt-4 mt-4 text-xs flex flex-col md:flex-row justify-between items-center md:items-start">
          <p className="mb-2 md:mb-0">More ways to shop: <a href="#" className="text-blue-600 hover:underline">Find an Apple Store</a> or <a href="#" className="text-blue-600 hover:underline">other retailer</a> near you. Or call 000800 040 1966.</p>
          <div className="flex flex-col md:flex-row md:space-x-4 items-center md:items-start">
            <p className="mb-2 md:mb-0">Copyright © 2024 Apple Inc. All rights reserved.</p>
            <div className="flex space-x-2">
              <a href="#" className="hover:underline">Privacy Policy</a>
              <span className="text-gray-400">|</span>
              <a href="#" className="hover:underline">Terms of Use</a>
              <span className="text-gray-400">|</span>
              <a href="#" className="hover:underline">Sales Policy</a>
              <span className="text-gray-400">|</span>
              <a href="#" className="hover:underline">Legal</a>
              <span className="text-gray-400">|</span>
              <a href="#" className="hover:underline">Site Map</a>
            </div>
            <p className="mt-2 md:mt-0"><a href="#" className="hover:underline">India</a></p>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;