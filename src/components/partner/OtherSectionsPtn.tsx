'use client';

import React from 'react';
import TestimonialVideoCard from '../customer/TestimonialVideoCard';
import AutoScrollingCarousels from '../AutoScrollingCarousels';
import { FaArrowRightLong } from 'react-icons/fa6';
import Faq from '../customer/Faq';
import Footer from '../common/Footer';
import Link from 'next/link';

const OtherSectionsPtn = () => {
  return (
    <section className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-extrabold text-text-DEFAULT sm:text-4xl">
            Why Top Wellness Brands Partner with Us
          </h2>
        </div>

        {/* Bento Section */}
        <div className="bentoSection flex flex-col justify-between md:flex-row gap-6">
          <div className="flex flex-col leftBento w-full md:w-[62%] lg:w-[62%] ">
            <div className="w-full bg-[#FEF8E7] firstBentoFull flex flex-col-reverse md:flex-row justify-between items-center rounded-4xl pb-0 pt-8 px-8">
              <img
                src="/assets/bentoImg1.png"
                alt=""
                className="md:max-h-90 max-h-60 mt-4 object-contain"
              />
              <div className="bentoFullText  md:w-full lg:w-[48%]">
                <h3 className="text-text-DEFAULT font-bold text-2xl my-4">
                  {' '}
                  Free Marketing & Exposure{' '}
                </h3>
                <p className="text-text-muted text-lg">
                  {' '}
                  Tap into a premium user base of IJGBs looking for quality short-term
                  services.{' '}
                </p>
              </div>
            </div>
            <div className="bottomBentoTwo flex flex-col md:flex-row justify-between w-full mt-4">
              <div className="bottomBento1 rounded-4xl  p-8 bg-[#F4F9EC] w-full lg:w-[48%] mb-4">
                <div className="bottomBentoText mb-4">
                  <h3 className="text-text-DEFAULT font-bold text-2xl mb-2">
                    Easy-to-Use Dashboard{' '}
                  </h3>
                  <p className="text-text-muted text-lg">
                    {' '}
                    Manage bookings, view client history, and monitor payouts all from one
                    place.{' '}
                  </p>
                </div>
                <div className="BentoImg2Div w-full flex items-center justify-center">
                  <img
                    src="/assets/bentoImg2.png"
                    alt="Easy-to-Use Dashboard"
                    className="max-h-60 md:max-h-80 object-contain"
                  />
                </div>
              </div>
              <div className="bottomBento2 flex flex-col justify-between rounded-4xl pb-0 pt-8 px-8 bg-[#ECF2F9] w-full lg:w-[48%]">
                <div className="bottomBentoText ">
                  <h3 className="text-text-DEFAULT font-bold text-2xl mb-2">Guaranteed Payouts </h3>
                  <p className="text-text-muted text-lg">
                    {' '}
                    Get paid weekly based on usage – no hassles, no missed payments.{' '}
                  </p>
                </div>
                <div className="BentoImg2Div w-full flex items-center justify-center">
                  <img
                    src="/assets/bentoImg3.png"
                    alt="Guaranteed Payouts"
                    className="max-h-50 md:max-h-80 object-contain mt-6"
                  />
                </div>
              </div>
            </div>
          </div>
          <div className=" flex flex-col bg-[url(/assets/bentoImg4.png)] bg-cover bg-center rightBento w-full md:w-[38%] lg:w-[38%]   rounded-4xl p-8 md:h-auto h-[50vh]">
            <h3 className="text-white font-bold text-2xl mb-2">Guaranteed Payouts </h3>
            <p className="text-white text-lg">
              {' '}
              Get paid weekly based on usage – no hassles, no missed payments.{' '}
            </p>
          </div>
        </div>
      </div>
      {/* Testimonials Section */}
      <div className="testimonialsSection w-full mt-24 px-4 sm:px-6 lg:px-60 py-10 md:py-20 lg:py-16 bg-gray-50">
        <h2 className="block text-3xl/8 font-extrabold tracking-tight text-text-DEFAULT sm:text-4xl/8 md:text-5xl leading-[2] md:leading-[1.3]">
          <span>Listen to our customers.</span> <br /> <span>They know best.</span>
        </h2>
        <div className="testimonialVideosContainer mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Testimonial 1 */}
          <TestimonialVideoCard
            thumbnail="../assets/thumbnail1.png"
            name="Adebayo O."
            location=""
            videoUrl="https://res.cloudinary.com/colt-copy/video/upload/v1753448860/4098433-hd_720_1366_50fps_zjyay9.mp4"
          />

          {/* Testimonial 2 */}
          <TestimonialVideoCard
            thumbnail="../assets/thumbnail1.png"
            name="Ngozi A."
            location=""
            videoUrl="https://res.cloudinary.com/colt-copy/video/upload/v1753448860/4098433-hd_720_1366_50fps_zjyay9.mp4"
          />

          {/* Testimonial 3 */}
          <TestimonialVideoCard
            thumbnail="../assets/thumbnail1.png"
            name="Chinedu M."
            location=""
            videoUrl="https://res.cloudinary.com/colt-copy/video/upload/v1753448860/4098433-hd_720_1366_50fps_zjyay9.mp4"
          />
        </div>
      </div>

      {/* Services Carousels */}
      <div className="w-full  py-16 bg-gray-50">
        <div className="text-center mb-8 px-12">
          <h2 className="text-3xl font-extrabold text-text-DEFAULT sm:text-4xl">
            One platform, Multiple services
          </h2>
          <p className="text-text-muted text-lg mt-4">
            We currently offer services in Wellness, Beauty, Fitness and events
          </p>
        </div>
        <AutoScrollingCarousels />
        <div className="ctaServiceBtn w-full flex items-center justify-center mt-8">
          <Link
            href="#get-started"
            className="flex items-center gap-2 px-5 py-3 border border-transparent text-base font-medium rounded-full text-white bg-primary hover:bg-primary-dark transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary md:py-4 md:text-md md:px-5"
          >
            Create an account
            <FaArrowRightLong className="w-5 h-5 ml-2" />
          </Link>
        </div>
      </div>

      {/* FAQ Section */}
      <Faq />

      {/* Create account CTA */}
      <div className="w-full flex flex-col items-center justify-center finalCtaSection md:h-[80vh] h-[60vh] bg-[linear-gradient(96deg,#9FB213_1.76%,#529C23_30.46%,#ACB510_130.81%)]">
        <div className="textDiv">
          <h2 className="w-full text-3xl font-extrabold tracking-tight text-white sm:text-4xl md:text-5xl text-center">
            Let’s make it happen
          </h2>
          <p className="mx-12 text-center mt-2 text-lg text-white md:text-lg mt-4">
            Partner with IJGB for free and start growing your business today.
          </p>
        </div>
        <div className="buttonDiv">
          <Link
            href="#get-started"
            className="mt-8 flex items-center gap-2 px-5 py-3 border border-transparent text-base font-medium rounded-full text-text-DEFAULT bg-white hover:bg-light transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary md:py-4 md:text-md md:px-5 shadow-lg"
          >
            Create an account
            <FaArrowRightLong className="w-5 h-5 ml-2" />
          </Link>
        </div>
      </div>

      {/* Footer */}
      <Footer />
    </section>
  );
};

export default OtherSectionsPtn;
