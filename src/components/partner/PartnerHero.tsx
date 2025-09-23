import React from 'react';
import Link from 'next/link';
import { FaArrowRightLong } from "react-icons/fa6";
import OtherSectionsPtn from './OtherSectionsPtn';

export default function PartnerHero(): React.JSX.Element {
  return (
    <div className="bg-bg-white">
      <div className="imgbg w-full h-full bg-[url(/assets/partnerBg.png)] bg-cover bg-top">
      <div className="max-w-7xl mx-auto py-28 px-4 sm:pt-36 sm:px-6 lg:px-8 text-center pb-0">
        <h1 className="text-4xl font-extrabold tracking-tight text-text-DEFAULT sm:text-5xl md:text-6xl">
          <span className="block">Grow Your Business with IJGB</span>
        </h1>
        <p className="mt-5 max-w-2xl mx-auto text-lg text-text-muted md:text-xl">
        Reach high-value short-term clients, boost visibility, and get paid seamlessly
        </p>
        <div className="mt-10 flex flex-col sm:flex-row justify-center items-center gap-4 w-full">
        <Link
                href="https://admin-b7ro.onrender.com/auth/signup"
                className="flex items-center gap-2 px-5 py-3 border border-transparent text-base font-medium rounded-full text-white bg-primary hover:bg-primary-dark transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary md:py-4 md:text-md md:px-5"
              >
                  Create an account
                <FaArrowRightLong className="w-5 h-5 ml-2" />
               
              </Link>
          {/* <Link
            href="#learn-more"
            className="px-8 py-3 border border-gray-300 text-base font-medium rounded-md text-text-DEFAULT bg-white hover:bg-gray-50 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary md:py-4 md:text-lg md:px-10"
          >
            Learn more
          </Link> */}
        </div>
         {/* Hero Image Section */}
       <div className="w-full mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <img 
            src="../assets/partnerHeroImg.png" 
            alt="IJGB Partners Hero Image" 
            className="w-full max-w-6xl mx-auto" 
          />
        </div>
      </div>
      </div>
      </div>    
        {/* Stats Section  */}
        <div className="max-w-7xl mx-auto py-6 px-4 sm:pt-28 sm:px-6 lg:px-8 text-center">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="flex flex-col items-center">
              <span className="text-4xl font-bold text-text-DEFAULT mb-3">25,000+</span>
              <span className="text-text-muted">fitness & wellness businesses are listed on ClassPass worldwide</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="text-4xl font-bold text-text-DEFAULT mb-3">1 Billion +</span>
              <span className="text-text-muted">Appointments Booked</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="text-4xl font-bold text-text-DEFAULT mb-3">1.5 Billion +</span>
              <span className="text-text-muted">payout sent to our partners globally to date</span>
            </div>
          </div>
        </div>

        {/* Other sections */}
        <OtherSectionsPtn />
    </div>
  );
}
