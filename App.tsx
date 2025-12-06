import React from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { SocialProof } from './components/SocialProof';
import { Benefits } from './components/Benefits';
import { TargetAudience } from './components/TargetAudience';
import { BeforeAfter } from './components/BeforeAfter';
import { Testimonials } from './components/Testimonials';
import { OrderForm } from './components/OrderForm';
import { FAQ } from './components/FAQ';
import { Footer } from './components/Footer';

function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow">
        <Hero />
        <Testimonials />
        <Benefits />
        <TargetAudience />
        <BeforeAfter />
        <SocialProof />
        {/* OrderForm includes Pricing section implicitly per structure logic */}
        <OrderForm />
        <FAQ />
      </main>
      <Footer />
    </div>
  );
}

export default App;