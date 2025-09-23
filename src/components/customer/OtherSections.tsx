import React from 'react';
import Link from 'next/link';
import { MobileIcon } from '@radix-ui/react-icons';
import TestimonialVideoCard from './TestimonialVideoCard';
import HowItWorks from './HowItWorks';
import Faq from './Faq';
import Footer from '../common/Footer';

const OtherSections = (): React.JSX.Element => {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">One app, all access</h2>
        </div>

        {/* Benefits Section */}
        <div className="benefitSection mt-10 grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Benefit 1 */}
          <div className="bg-gray-50 rounded-2xl p-6 flex flex-col md:flex-col justify-between items-start">
            <div className="md:w-full mb-4 md:mb-0 md:pr-4">
              <h3 className="text-xl font-medium text-gray-900 tracking-tight">
                💳 One Subscription, All Access
              </h3>
              <p className="mt-2 text-md text-gray-500 w-full">
                With just one flexible subscription, you gain access to an entire network of premium
                fitness studios, beauty salons, wellness spas, and event venues.
              </p>
            </div>
            <div className="w-full md:w-full flex justify-center mt-10">
              <img
                src="../assets/benefit1.png"
                alt="Mobile App"
                className="max-h-40 object-contain"
              />
            </div>
          </div>

          {/* Benefit 2 */}
          <div className="bg-gray-50 rounded-2xl p-6 pb-0 flex flex-col md:flex-col justify-between items-start">
            <div className="md:w-full mb-4 md:mb-0 md:pr-4">
              <h3 className="text-xl font-medium text-gray-900 tracking-tight">
                💸 No Long-Term Commitments
              </h3>
              <p className="mt-2 text-base text-gray-500">
                JGB-App is built for flexibility—activate your subscription only when you’re around.
                No recurring bills. No unused memberships. Just pay for what you actually use, when
                you’re ready.
              </p>
            </div>
            <div className="w-full md:w-4xl flex justify-center mt-10">
              <img
                src="../assets/benefit2.png"
                alt="Multiple Venues"
                className="max-h-50 object-contain"
              />
            </div>
          </div>

          {/* Benefit 3 */}
          <div className="bg-gray-50 rounded-2xl p-6 flex flex-col md:flex-col justify-between items-start">
            <div className="md:w-full mb-4 md:mb-0 md:pr-4">
              <h3 className="text-xl font-medium text-gray-900 tracking-tight">
                🗺️ Large Partner Network
              </h3>
              <p className="mt-2 text-md text-gray-500">
                We’ve partnered with top-rated gyms, spas, beauty lounges, and lifestyle spaces
                across major Nigerian cities. You’re covered by a growing network of trusted
                providers.
              </p>
            </div>
            <div className="w-full md:w-fullflex justify-center mt-10">
              <img
                src="../assets/benefit3.png"
                alt="Flexible Credits"
                className="max-h-40 object-contain"
              />
            </div>
          </div>

          {/* Benefit 4 */}
          <div className="bg-gray-50 rounded-2xl p-6 pb-0 flex flex-col md:flex-col justify-between items-start">
            <div className="md:w-full mb-4 md:mb-0 md:pr-4">
              <h3 className="text-xl font-medium text-gray-900 tracking-tight">
                🔄 Flexible & Reloadable Credits
              </h3>
              <p className="mt-2 text-base text-gray-500">
                Our credit system gives you full control—each service has a credit value, and you
                decide how to spend yours. Run out? Simply top up. Didn’t use all your credits? They
                roll over when you renew.
              </p>
            </div>
            <div className="w-full md:w-full flex justify-center mt-10">
              <img
                src="../assets/benefit4.png"
                alt="Easy Booking"
                className="max-h-40 object-contain"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Services CTA Section */}
      <div className="ServicesCTASection max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 md:pt-28 lg:pt-40">
        <div className="serviceCTAContainer flex flex-col md:flex-row justify-between">
          <div className="serviceCTAContent flex flex-col items-start w-full md:w-[40%] mb-8">
            <div className="textDiv">
              <h2 className="w-full text-3xl font-extrabold tracking-tight text-text-DEFAULT sm:text-4xl md:text-5xl">
                What service do you want to book?
              </h2>
              <p className="mt-2 text-lg text-text-muted md:text-lg mt-8">
                Whether you’re hitting the gym, unwinding at a spa, or getting groomed for the
                weekend — find and book premium wellness, fitness, and lifestyle services all in one
                app.
              </p>
            </div>
            <div className="buttonDiv">
              <Link
                href="#get-started"
                className="mt-10 flex items-center gap-2 px-5 py-3 border border-transparent text-base font-medium rounded-full text-white bg-primary hover:bg-primary-dark transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary md:py-4 md:text-lg md:px-5"
              >
                <MobileIcon className="w-6 h-6 text-white" />
                Download App
              </Link>
            </div>
          </div>
          <div className="serviceCTAImage w-full md:w-[50%]">
            <img
              src="../assets/ctaServiceSImg.png"
              alt="What service do you want to book? in IJGB"
            />
          </div>
        </div>
      </div>

      {/* Testimonials Section */}
      <div className="testimonialsSection w-full mt-10 px-4 sm:px-6 lg:px-60 py-10 md:py-20 lg:py-16 bg-gray-50">
        <h2 className="block text-3xl/8 font-extrabold tracking-tight text-text-DEFAULT sm:text-4xl/8 md:text-5xl leading-[1] md:leading-[1.3]">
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

      {/* How it works Section */}
      <HowItWorks />

      {/* FAQ Section */}
      <Faq />

      {/* Download App Section */}
      <div className="bg-accent w-full flex flex-col md:flex-row justify-between items-bottom mx-auto px-4 sm:px-6 lg:px-60 gap-8 py-16 pb-0">
        <div className="flex flex-col items-start justify-start downloadAppContainer w-full md:w-[60%] pb-24 pt-16">
          <p className="text-text-muted text-md font-normal mb-4">Download the IJGB App</p>
          <h2 className="text-3xl font-extrabold tracking-tight text-text-DEFAULT sm:text-4xl md:text-5xl md:w-[80%] md:leading-[1.3]">
            Enjoy Nigeria Without the Hassle
          </h2>

          <div className="donwloadButtons w-full flex md:flex-row gap-4 mt-12">
            <button
              type="button"
              className="flex items-center justify-center w-48 mt-3 text-white bg-black h-14 rounded-xl"
            >
              <div className="mr-3">
                <svg viewBox="0 0 384 512" width="30">
                  <path
                    fill="currentColor"
                    d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3z"
                  ></path>
                </svg>
              </div>
              <div>
                <div className="text-xs">Download on the</div>
                <div className="-mt-1 text-text-DEFAULT text-xl font-medium">App Store</div>
              </div>
            </button>

            <button
              type="button"
              className="flex items-center justify-center w-48 mt-3 text-white bg-black rounded-lg h-14"
            >
              <div className="mr-3">
                <svg viewBox="30 336.7 120.9 129.2" width="30">
                  <path
                    fill="#FFD400"
                    d="M119.2,421.2c15.3-8.4,27-14.8,28-15.3c3.2-1.7,6.5-6.2,0-9.7  c-2.1-1.1-13.4-7.3-28-15.3l-20.1,20.2L119.2,421.2z"
                  ></path>
                  <path
                    fill="#FF3333"
                    d="M99.1,401.1l-64.2,64.7c1.5,0.2,3.2-0.2,5.2-1.3  c4.2-2.3,48.8-26.7,79.1-43.3L99.1,401.1L99.1,401.1z"
                  ></path>
                  <path
                    fill="#48FF48"
                    d="M99.1,401.1l20.1-20.2c0,0-74.6-40.7-79.1-43.1  c-1.7-1-3.6-1.3-5.3-1L99.1,401.1z"
                  ></path>
                  <path
                    fill="#3BCCFF"
                    d="M99.1,401.1l-64.3-64.3c-2.6,0.6-4.8,2.9-4.8,7.6  c0,7.5,0,107.5,0,113.8c0,4.3,1.7,7.4,4.9,7.7L99.1,401.1z"
                  ></path>
                </svg>
              </div>
              <div>
                <div className="text-start text-xs">GET IT ON</div>
                <div className="-mt-1 font-sans text-xl font-semibold">Google Play</div>
              </div>
            </button>
          </div>
        </div>
        <div className="flex justify-center items-center downloadAppImage w-full md:w-[40%]">
          <img
            src="../assets/downloadAppMockup.png"
            alt="Download the IJGB App"
            className="w-100 max-h-140"
          />
        </div>
      </div>

      {/* Footer */}
      <Footer />
    </section>
  );
};

export default OtherSections;
