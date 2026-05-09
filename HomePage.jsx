import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, ShieldCheck, Truck, Headphones as HeadphonesIcon } from 'lucide-react';
import { products } from '../data/products.js';
import ProductCard from '../components/ProductCard.jsx';
import { Button } from '@/components/ui/button';
import { Helmet } from 'react-helmet';

const HomePage = () => {
  const featuredProducts = products.slice(0, 4);

  const categories = [
    { name: 'Headphones', image: 'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?auto=format&fit=crop&q=80&w=600', span: 'col-span-1 md:col-span-2' },
    { name: 'Smartwatches', image: 'https://images.unsplash.com/photo-1579586337278-3befd40fd17a?auto=format&fit=crop&q=80&w=600', span: 'col-span-1' },
    { name: 'Accessories', image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&q=80&w=600', span: 'col-span-1' },
    { name: 'Audio', image: 'https://images.unsplash.com/photo-1545454675-3531b543be5d?auto=format&fit=crop&q=80&w=600', span: 'col-span-1 md:col-span-2' },
  ];

  return (
    <div className="min-h-screen">
      <Helmet>
        <title>Pulse Tech | Premium Tech & Audio</title>
        <meta name="description" content="Premium computer accessories and audio equipment. Worldwide shipping available." />
      </Helmet>

      {/* Hero Section */}
      <section className="relative min-h-[85dvh] flex items-center justify-center overflow-hidden bg-[#0a0a0a]">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1637590931735-edb2b9303ba7?auto=format&fit=crop&q=80&w=2000" 
            alt="Premium Tech Setup" 
            className="w-full h-full object-cover opacity-40 mix-blend-overlay"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-transparent" />
        </div>
        
        <div className="container relative z-10 px-4 sm:px-6 lg:px-8 pt-20">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="max-w-2xl"
          >
            <span className="inline-block py-1 px-3 rounded-full bg-primary/10 text-primary font-medium text-sm mb-6 border border-primary/20">
              New Collection 2026
            </span>
            <h1 className="text-5xl md:text-7xl font-bold text-foreground leading-[1.1] mb-6" style={{letterSpacing: '-0.02em'}}>
              Upgrade Your <br className="hidden md:block"/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Digital Life.</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-[500px] leading-relaxed">
              Discover our premium selection of audio gear and computer accessories designed for creators, gamers, and professionals.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button asChild size="lg" className="h-14 px-8 text-base rounded-full shadow-lg shadow-primary/25">
                <Link to="/products">Shop Now <ArrowRight className="ml-2 h-5 w-5" /></Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="h-14 px-8 text-base rounded-full bg-background/50 backdrop-blur-sm border-foreground/10 text-foreground hover:bg-background/80">
                <Link to="/about">Our Story</Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="py-12 border-b bg-muted/30">
        <div className="container px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center divide-y md:divide-y-0 md:divide-x divide-border">
            <div className="flex flex-col items-center justify-center p-4">
              <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                <Truck className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-headings font-semibold text-foreground mb-2">Fast Nationwide Shipping</h3>
              <p className="text-sm text-muted-foreground">Delivery within 2-4 business days across Pakistan.</p>
            </div>
            <div className="flex flex-col items-center justify-center p-4">
              <div className="h-12 w-12 rounded-full bg-secondary/10 flex items-center justify-center mb-4">
                <ShieldCheck className="h-6 w-6 text-secondary" />
              </div>
              <h3 className="font-headings font-semibold text-foreground mb-2">Secure Payments</h3>
              <p className="text-sm text-muted-foreground">Multiple secure gateways including Cards & Mobile Wallets.</p>
            </div>
            <div className="flex flex-col items-center justify-center p-4">
              <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                <HeadphonesIcon className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-headings font-semibold text-foreground mb-2">24/7 Premium Support</h3>
              <p className="text-sm text-muted-foreground">Our tech experts are always here to help you.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Bento Grid */}
      <section className="py-24">
        <div className="container px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Shop by Category</h2>
              <p className="text-muted-foreground text-lg">Curated collections for every tech enthusiast.</p>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[250px]">
            {categories.map((category, idx) => (
              <Link 
                key={category.name}
                to={`/products?category=${category.name}`}
                className={`group relative overflow-hidden rounded-2xl ${category.span}`}
              >
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors duration-500 z-10" />
                <img 
                  src={category.image} 
                  alt={category.name} 
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 p-8 flex flex-col justify-end z-20">
                  <h3 className="text-2xl font-bold text-white mb-2">{category.name}</h3>
                  <span className="text-white/80 font-medium flex items-center gap-2 group-hover:gap-3 transition-all">
                    Explore <ArrowRight className="h-4 w-4" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-24 bg-muted/20 border-t">
        <div className="container px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Trending Now</h2>
              <p className="text-muted-foreground text-lg">Our most popular products this week.</p>
            </div>
            <Button asChild variant="ghost" className="hidden sm:flex text-primary hover:text-primary/80">
              <Link to="/products">View All <ArrowRight className="ml-2 h-4 w-4" /></Link>
            </Button>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          
          <Button asChild variant="outline" className="w-full mt-8 sm:hidden">
            <Link to="/products">View All Products</Link>
          </Button>
        </div>
      </section>
    </div>
  );
};

export default HomePage;