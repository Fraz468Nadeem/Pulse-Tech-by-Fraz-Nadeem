import React from 'react';
import { Helmet } from 'react-helmet';
import { Target, Zap, Shield, Users } from 'lucide-react';
import { motion } from 'framer-motion';

const AboutPage = () => {
  return (
    <div className="min-h-screen bg-background">
      <Helmet><title>About Us | Pulse Tech</title></Helmet>

      {/* Hero */}
      <section className="py-20 md:py-32 bg-muted/30 border-b relative overflow-hidden">
        <div className="container px-4 sm:px-6 lg:px-8 relative z-10 text-center max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-bold font-headings text-foreground mb-6 text-balance">
            Elevating the standard of <span className="text-primary">tech and audio</span> gear.
          </h1>
          <p className="text-xl text-muted-foreground leading-relaxed">
            Pulse Tech was founded to bring premium, reliable, and cutting-edge computer accessories and audio equipment to creators, professionals, and enthusiasts across Pakistan.
          </p>
        </div>
      </section>

      {/* Founder Section */}
      <section className="py-24">
        <div className="container px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-16 items-center">
            <div className="relative lg:col-span-3">
              <div className="w-full h-full min-h-[550px] lg:min-h-[650px] rounded-3xl overflow-hidden bg-muted relative z-10 shadow-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1519389950473-1ba2f66e7946?auto=format&fit=crop&q=90&w=1200&crop=center" 
                  alt="Modern tech workspace with computers and professional setup" 
                  className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700"
                  onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=85&w=1200'; }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent pointer-events-none" />
              </div>
              <div className="absolute -inset-2 lg:-inset-4 bg-primary/10 rounded-[2.5rem] z-0 transform translate-x-2 translate-y-2 lg:translate-x-4 lg:translate-y-4" />
            </div>
            
            <div className="lg:col-span-2">
              <span className="text-primary font-medium tracking-wide text-sm uppercase mb-3 block">Our Story</span>
              <h2 className="text-3xl md:text-4xl font-bold font-headings text-foreground mb-6">
                Founded by Fraz Nadeem
              </h2>
              <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
                <p>
                  "The vision for Pulse Tech started from a simple frustration: finding high-quality, authentic tech gear in the local market was difficult and inconsistent."
                </p>
                <p>
                  Today, we bridge that gap by offering a curated selection of products that we personally test and stand behind. Whether you're building a professional workstation or looking for the perfect audio fidelity, we ensure you get the best tools for the job.
                </p>
                <blockquote className="border-l-4 border-primary pl-6 py-2 italic font-medium text-foreground bg-muted/20 rounded-r-lg">
                  Technology should empower your creativity, not hold it back with compromises.
                </blockquote>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 bg-primary text-primary-foreground">
        <div className="container px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold font-headings mb-4">Why Choose Pulse Tech</h2>
            <p className="text-primary-foreground/80 text-lg">We don't just sell boxes; we provide a complete premium experience.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-background/10 backdrop-blur-sm border border-primary-foreground/10 p-8 rounded-2xl">
              <Shield className="w-10 h-10 mb-6 text-secondary" />
              <h3 className="text-xl font-bold mb-3">Authenticity Guaranteed</h3>
              <p className="text-primary-foreground/80">Every product we source is 100% authentic, backed by official brand warranties. No fakes, no compromises.</p>
            </div>
            <div className="bg-background/10 backdrop-blur-sm border border-primary-foreground/10 p-8 rounded-2xl">
              <Zap className="w-10 h-10 mb-6 text-secondary" />
              <h3 className="text-xl font-bold mb-3">Curated Selection</h3>
              <p className="text-primary-foreground/80">We cut through the noise. Instead of endless options, we offer only the products that meet our strict quality standards.</p>
            </div>
            <div className="bg-background/10 backdrop-blur-sm border border-primary-foreground/10 p-8 rounded-2xl">
              <Users className="w-10 h-10 mb-6 text-secondary" />
              <h3 className="text-xl font-bold mb-3">Customer First</h3>
              <p className="text-primary-foreground/80">From pre-purchase advice to after-sales support, our team ensures your complete satisfaction with every order.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;