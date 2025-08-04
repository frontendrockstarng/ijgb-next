'use client';

import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';

interface CardProps {
  id: number;
  title: string;
  imageUrl: string;
  href: string;
}

const AutoScrollingCarousels: React.FC = () => {
  // First carousel items
  const carousel1Items: CardProps[] = [
    {
      id: 1,
<<<<<<< HEAD
      title: 'Yoga',
      imageUrl: '../assets/carouselImg1.png',
      href: '/services/massage',
    },
    {
      id: 2,
      title: 'Hair Styling',
      imageUrl: '../assets/carouselImg2.png',
      href: '/services/facials',
    },
    {
      id: 3,
      title: 'Gym',
      imageUrl: '../assets/carouselImg3.png',
      href: '/services/hair',
    },
    {
      id: 4,
      title: 'Events',
      imageUrl: '../assets/carouselImg4.png',
      href: '/services/yoga',
    },
    {
      id: 5,
      title: 'Fitness',
      imageUrl: '../assets/carouselImg5.png',
      href: '/services/training',
    },
=======
      title: "Yoga",
      imageUrl: "../assets/carouselImg1.png",
      href: "/services/massage"
    },
    {
      id: 2,
      title: "Hair Styling",
      imageUrl: "../assets/carouselImg2.png",
      href: "/services/facials"
    },
    {
      id: 3,
      title: "Gym",
      imageUrl: "../assets/carouselImg3.png",
      href: "/services/hair"
    },
    {
      id: 4,
      title: "Events",
      imageUrl: "../assets/carouselImg4.png",
      href: "/services/yoga"
    },
    {
      id: 5,
      title: "Fitness",
      imageUrl: "../assets/carouselImg5.png",
      href: "/services/training"
    }
>>>>>>> master
  ];

  // Second carousel items (scrolling in opposite direction)
  const carousel2Items: CardProps[] = [
    {
      id: 6,
<<<<<<< HEAD
      title: 'Make Up',
      imageUrl: '../assets/carouselImg6.png',
      href: '/services/events',
    },
    {
      id: 7,
      title: 'Manicure & Pedicure',
      imageUrl: '../assets/carouselImg7.png',
      href: '/services/spa',
    },
    {
      id: 8,
      title: 'Spa',
      imageUrl: '../assets/carouselImg8.png',
      href: '/services/makeup',
    },
    {
      id: 9,
      title: 'Massage',
      imageUrl: '../assets/carouselImg9.png',
      href: '/services/nutrition',
    },
    {
      id: 10,
      title: 'Nail Salon',
      imageUrl: '../assets/carouselImg10.png',
      href: '/services/retreats',
    },
=======
      title: "Make Up",
      imageUrl: "../assets/carouselImg6.png",
      href: "/services/events"
    },
    {
      id: 7,
      title: "Manicure & Pedicure",
      imageUrl: "../assets/carouselImg7.png",
      href: "/services/spa"
    },
    {
      id: 8,
      title: "Spa",
      imageUrl: "../assets/carouselImg8.png",
      href: "/services/makeup"
    },
    {
      id: 9,
      title: "Massage",
      imageUrl: "../assets/carouselImg9.png",
      href: "/services/nutrition"
    },
    {
      id: 10,
      title: "Nail Salon",
      imageUrl: "../assets/carouselImg10.png",
      href: "/services/retreats"
    }
>>>>>>> master
  ];

  // Duplicate items for infinite scroll effect
  const items1 = [...carousel1Items, ...carousel1Items];
  const items2 = [...carousel2Items, ...carousel2Items];

  const [isHovered1, setIsHovered1] = useState(false);
  const [isHovered2, setIsHovered2] = useState(false);

  const carouselRef1 = useRef<HTMLDivElement>(null);
  const carouselRef2 = useRef<HTMLDivElement>(null);

  // First carousel effect
  useEffect(() => {
    const carousel1 = carouselRef1.current;
    if (!carousel1) return;

    let scrollPos1 = 0;
    let animationId1: number;
    let lastTimestamp = 0;
    const scrollSpeed = 1.5; // Base speed
    const hoverSpeed = 0.5; // Slower speed on hover

    const scrollCarousel1 = (timestamp: number) => {
      if (!lastTimestamp) lastTimestamp = timestamp;
      const deltaTime = timestamp - lastTimestamp;
      lastTimestamp = timestamp;

      // Calculate movement based on hover state and time delta for smooth animation
      const speed = isHovered1 ? hoverSpeed : scrollSpeed;
      const movement = (speed * deltaTime) / 16; // Normalize to 60fps

      if (scrollPos1 >= carousel1.scrollWidth / 2) {
        scrollPos1 = 0;
        carousel1.scrollLeft = 0;
      } else {
        scrollPos1 += movement;
        carousel1.scrollLeft = scrollPos1;
      }
<<<<<<< HEAD

=======
      
>>>>>>> master
      animationId1 = requestAnimationFrame(scrollCarousel1);
    };

    // Start first carousel immediately
    animationId1 = requestAnimationFrame(scrollCarousel1);

    return () => {
      if (animationId1) {
        cancelAnimationFrame(animationId1);
      }
    };
  }, [isHovered1]);

  // Second carousel effect
  useEffect(() => {
    const carousel2 = carouselRef2.current;
    if (!carousel2) return;

    let scrollPos2 = carousel2.scrollWidth / 2;
    carousel2.scrollLeft = scrollPos2;
<<<<<<< HEAD

=======
    
>>>>>>> master
    let animationId2: number;
    let lastTimestamp = 0;
    const scrollSpeed = 1.5; // Base speed
    const hoverSpeed = 0.5; // Slower speed on hover

    const scrollCarousel2 = (timestamp: number) => {
      if (!lastTimestamp) lastTimestamp = timestamp;
      const deltaTime = timestamp - lastTimestamp;
      lastTimestamp = timestamp;

      // Calculate movement based on hover state and time delta for smooth animation
      const speed = isHovered2 ? hoverSpeed : scrollSpeed;
      const movement = (speed * deltaTime) / 16; // Normalize to 60fps

      if (scrollPos2 <= 0) {
        scrollPos2 = carousel2.scrollWidth / 2;
        carousel2.scrollLeft = carousel2.scrollWidth / 2;
      } else {
        scrollPos2 -= movement;
        carousel2.scrollLeft = scrollPos2;
      }
<<<<<<< HEAD

=======
      
>>>>>>> master
      animationId2 = requestAnimationFrame(scrollCarousel2);
    };

    // Start second carousel immediately
    animationId2 = requestAnimationFrame(scrollCarousel2);

    return () => {
      if (animationId2) {
        cancelAnimationFrame(animationId2);
      }
    };
  }, [isHovered2]);

  const Card: React.FC<CardProps> = ({ title, imageUrl, href }) => (
    <Link href={href} passHref>
      <motion.div
        className="relative flex-shrink-0 w-64 h-40 m-3 rounded-lg overflow-hidden shadow-md cursor-pointer group"
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.98 }}
      >
        {/* Background Image */}
<<<<<<< HEAD
        <div
=======
        <div 
>>>>>>> master
          className="absolute  inset-0 bg-cover bg-center transition-transform duration-300 group-hover:scale-110"
          style={{ backgroundImage: `url(${imageUrl})` }}
        >
          {/* Gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
        </div>
<<<<<<< HEAD

=======
        
>>>>>>> master
        {/* Title */}
        <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
          <h3 className="text-lg font-bold font-[Blogh] tracking-[0.05em]">{title}</h3>
        </div>
      </motion.div>
    </Link>
  );

  return (
    <div className="py-12 bg-gray-50 px-0">
      <div className="w-full max-w-[100vw] container mx-0 px-0">
        {/* First Carousel */}
        <div className="mb-0">
          <div
            ref={carouselRef1}
            className="flex overflow-hidden py-0"
            onMouseEnter={() => setIsHovered1(true)}
            onMouseLeave={() => setIsHovered1(false)}
          >
            {items1.map((item, index) => (
              <Card key={`${item.id}-${index}`} {...item} />
            ))}
          </div>
        </div>

        {/* Second Carousel */}
        <div>
          <div
            ref={carouselRef2}
            className="flex overflow-hidden py-0"
            onMouseEnter={() => setIsHovered2(true)}
            onMouseLeave={() => setIsHovered2(false)}
          >
            {items2.map((item, index) => (
              <Card key={`${item.id}-${index}`} {...item} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AutoScrollingCarousels;
