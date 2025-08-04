'use client';

import { useState } from 'react';
import { Dialog } from '@headlessui/react';

type TestimonialVideoCardProps = {
  thumbnail: string;
  name: string;
  location: string;
  videoUrl: string;
};

<<<<<<< HEAD
export default function TestimonialVideoCard({
  thumbnail,
  name,
  location,
  videoUrl,
=======
export default function TestimonialVideoCard({ 
  thumbnail, 
  name, 
  location, 
  videoUrl 
>>>>>>> master
}: TestimonialVideoCardProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
<<<<<<< HEAD
      <div
=======
      <div 
>>>>>>> master
        className="relative group overflow-hidden rounded-2xl bg-gray-100 cursor-pointer hover:shadow-lg transition-shadow duration-300"
        onClick={() => setIsOpen(true)}
      >
        <div className="relative aspect-[4/5]">
<<<<<<< HEAD
          <img
            src={thumbnail}
            alt={`${name}'s testimonial`}
=======
          <img 
            src={thumbnail} 
            alt={`${name}'s testimonial`} 
>>>>>>> master
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-black/30 transition-colors duration-300">
            <div className="w-16 h-16 md:w-20 md:h-20 bg-white/80 hover:bg-white/90 rounded-full flex items-center justify-center transition-all duration-300 group-hover:scale-110">
<<<<<<< HEAD
              <svg
                className="w-8 h-8 text-primary"
                fill="currentColor"
                viewBox="0 0 20 20"
=======
              <svg 
                className="w-8 h-8 text-primary" 
                fill="currentColor" 
                viewBox="0 0 20 20" 
>>>>>>> master
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M6.3 2.841A1.5 1.5 0 004 4.11v11.78a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z" />
              </svg>
            </div>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 p-4 md:p-6 bg-gradient-to-t from-black/80 to-transparent text-white">
          <div className="font-medium text-lg">{name}</div>
          <div className="text-sm opacity-80">{location}</div>
        </div>
      </div>

      {/* Video Modal */}
<<<<<<< HEAD
      <Dialog open={isOpen} onClose={() => setIsOpen(false)} className="relative z-50">
=======
      <Dialog
        open={isOpen}
        onClose={() => setIsOpen(false)}
        className="relative z-50"
      >
>>>>>>> master
        <div className="fixed inset-0 bg-black/75" aria-hidden="true" />
        <div className="fixed inset-0 flex items-center justify-center p-4">
          <Dialog.Panel className="w-full max-w-4xl bg-black rounded-xl overflow-hidden">
            <div className="aspect-video w-full">
<<<<<<< HEAD
              <video className="w-full h-full" controls autoPlay src={videoUrl}>
=======
              <video 
                className="w-full h-full" 
                controls 
                autoPlay
                src={videoUrl}
              >
>>>>>>> master
                Your browser does not support the video tag.
              </video>
            </div>
          </Dialog.Panel>
        </div>
      </Dialog>
    </>
  );
}
