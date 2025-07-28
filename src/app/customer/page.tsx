import React from 'react';
import HeroSection from '@/components/customer/HeroSection';
import OtherSections from '@/components/customer/OtherSections';

export default function CustomerHome(): React.JSX.Element {
  return (
    <div>
      <HeroSection />
      <OtherSections />
      {/* Add more customer-specific sections here */}
    </div>
  );
}
