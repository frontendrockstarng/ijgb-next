'use client';

const steps = [
  {
    number: '1',
    title: 'Download the app',
<<<<<<< HEAD
    description:
      'Download the IJGB app to search for and book any  appointment you want,It’s available on  play store and apple store',
=======
    description: 'Download the IJGB app to search for and book any  appointment you want,It’s available on  play store and apple store'
>>>>>>> master
  },
  {
    number: '2',
    title: 'Get Credits',
<<<<<<< HEAD
    description:
      'Subscribe to a flexible plan or top your credits to book any service of your choice.',
=======
    description: 'Subscribe to a flexible plan or top your credits to book any service of your choice.'
>>>>>>> master
  },
  {
    number: '3',
    title: 'Start booking',
<<<<<<< HEAD
    description:
      'Keep up a custom fitness & wellness routine by booking your favorites on repeat, or switch it up and try something new',
  },
=======
    description: 'Keep up a custom fitness & wellness routine by booking your favorites on repeat, or switch it up and try something new'
  }
>>>>>>> master
];

export default function HowItWorks() {
  return (
    <section className="py-16 md:py-24 bg-gray-50">
      <div className="flex flex-col items-center max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
<<<<<<< HEAD
          <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">How IJGB works</h2>
          <p className="mt-4 text-xl text-gray-600">Get started in just a few simple steps</p>
        </div>

        <img src="../assets/hiwImg.png" alt="How IJGB works" className="max-h-100 mb-12" />
=======
          <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
            How IJGB works
          </h2>
          <p className="mt-4 text-xl text-gray-600">
            Get started in just a few simple steps
          </p>
        </div>

        <img src="../assets/hiwImg.png"  alt="How IJGB works" className="max-h-100 mb-12" />
>>>>>>> master

        <div className="relative">
          {/* Progress Line */}
          <div className="hidden md:block absolute left-1/2 top-14 h-1 w-2/3 -translate-x-1/2 bg-gray-100">
            <div className="h-full bg-gray-200" />
          </div>

          {/* Steps */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-4">
            {steps.map((step, index) => (
<<<<<<< HEAD
              <div key={index} className="relative flex flex-col items-center text-center p-6">
=======
              <div 
                key={index}
                className="relative flex flex-col items-center text-center p-6"
              >
>>>>>>> master
                {/* Number Badge */}
                <div className="flex items-center justify-center w-16 h-16 rounded-full mb-4 text-2xl font-bold bg-white text-dark">
                  {step.number}
                </div>
<<<<<<< HEAD

                {/* Title & Description */}
                <h3 className="text-lg font-semibold mb-2 text-gray-900">{step.title}</h3>
                <p className="text-gray-600 text-sm">{step.description}</p>

=======
                
                {/* Title & Description */}
                <h3 className="text-lg font-semibold mb-2 text-gray-900">{step.title}</h3>
                <p className="text-gray-600 text-sm">{step.description}</p>
                
>>>>>>> master
                {/* Mobile Progress */}
                {index < steps.length - 1 && (
                  <div className="md:hidden h-8 w-px bg-gray-100 my-4" />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
<<<<<<< HEAD
}
=======
}
>>>>>>> master
