'use client';

import { useState } from 'react';
import { FaPlus, FaMinus } from 'react-icons/fa';

const faqs = [
  {
    question: 'How does the IJGB-App work?',
<<<<<<< HEAD
    answer:
      'IJGB-App is a subscription-based platform that gives you access to a network of premium fitness studios, beauty salons, and wellness centers. Download the app, choose your subscription plan, and start booking services across our partner network.',
  },
  {
    question: 'What services can I access with my subscription?',
    answer:
      'Your subscription gives you access to a variety of services including gym memberships, fitness classes, spa treatments, beauty services, and wellness activities at our partner locations.',
  },
  {
    question: 'Can I cancel my subscription anytime?',
    answer:
      'Yes, you can cancel your subscription at any time. Your access will continue until the end of your current billing period.',
  },
  {
    question: 'How do I book appointments?',
    answer:
      "Booking is simple through the IJGB app. Browse available services, select your preferred time slot, and confirm your booking. You'll receive a confirmation with all the details.",
  },
  {
    question: 'Is there a limit to how many services I can book?',
    answer:
      'Your subscription includes a certain number of credits per month, which can be used to book services. The number of credits required varies by service type and location.',
  },
=======
    answer: 'IJGB-App is a subscription-based platform that gives you access to a network of premium fitness studios, beauty salons, and wellness centers. Download the app, choose your subscription plan, and start booking services across our partner network.'
  },
  {
    question: 'What services can I access with my subscription?',
    answer: 'Your subscription gives you access to a variety of services including gym memberships, fitness classes, spa treatments, beauty services, and wellness activities at our partner locations.'
  },
  {
    question: 'Can I cancel my subscription anytime?',
    answer: 'Yes, you can cancel your subscription at any time. Your access will continue until the end of your current billing period.'
  },
  {
    question: 'How do I book appointments?',
    answer: 'Booking is simple through the IJGB app. Browse available services, select your preferred time slot, and confirm your booking. You\'ll receive a confirmation with all the details.'
  },
  {
    question: 'Is there a limit to how many services I can book?',
    answer: 'Your subscription includes a certain number of credits per month, which can be used to book services. The number of credits required varies by service type and location.'
  }
>>>>>>> master
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="w-full flex flex-col md:flex-row justify-between mx-auto px-4 sm:px-6 lg:px-60 gap-8">
        <div className="text-start mb-12 w-full md:w-[40%]">
          <h2 className="text-3xl font-extrabold text-gray-900 sm:text-5xl">
<<<<<<< HEAD
            Got Questions? <br /> <span className="leading-[1.7]">We’ve got answers</span>
=======
          Got Questions? <br /> <span className="leading-[1.7]">We’ve got answers</span>
>>>>>>> master
          </h2>
        </div>

        <div className="w-full md:w-[50%] space-y-4">
          {faqs.map((faq, index) => (
<<<<<<< HEAD
            <div key={index} className="bg-white border-b  overflow-hidden">
=======
            <div 
              key={index}
              className="bg-white border-b  overflow-hidden"
            >
>>>>>>> master
              <button
                className="w-full px-6 py-5 text-left flex items-center justify-between focus:outline-none"
                onClick={() => toggleAccordion(index)}
              >
<<<<<<< HEAD
                <span className="text-lg font-medium text-gray-900">{faq.question}</span>
=======
                <span className="text-lg font-medium text-gray-900">
                  {faq.question}
                </span>
>>>>>>> master
                <span className="ml-6 flex items-center">
                  {openIndex === index ? (
                    <FaMinus className="h-5 w-5 text-text-muted" />
                  ) : (
                    <FaPlus className="h-5 w-5 text-text-muted" />
                  )}
                </span>
              </button>
<<<<<<< HEAD

=======
              
>>>>>>> master
              <div
                className={`transition-all duration-300 ease-in-out ${
                  openIndex === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                }`}
              >
<<<<<<< HEAD
                <div className="px-6 pb-6 pt-2 text-gray-600">{faq.answer}</div>
=======
                <div className="px-6 pb-6 pt-2 text-gray-600">
                  {faq.answer}
                </div>
>>>>>>> master
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
<<<<<<< HEAD
}
=======
}
>>>>>>> master
