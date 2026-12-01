import React from 'react';
import Hero from '../components/Hero';
import Stats from '../components/Stats';
import Services from '../components/Services';
import ConnectSection from '../components/ConnectSection';

export default function Home() {
  return (
    <main>
      <Hero />
      <Stats />
      <Services />
      <ConnectSection />
    </main>
  );
}
