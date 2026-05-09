import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { products, formatPKR } from '../data/products.js';
import { useCart } from '../context/CartContext.jsx';
import { Star, Truck, Shield, Minus, Plus, ShoppingCart, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Helmet } from 'react-helmet';

const ProductDetail = () => {
  const { id } = useParams();
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  
  const product = products.find(p => p.id === id);
  const relatedProducts = products.filter(p => p.category === product?.category && p.id !== id).slice(0, 3);

  if (!product) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center gap-4">
        <h2 className="text-2xl font-bold">Product not found</h2>
        <Button asChild><Link to="/products">Back to Shop</Link></Button>
      </div>
    );
  }

  const handleAdd = () => {
    addToCart(product, quantity);
  };

  return (
    <div className="min-h-screen bg-background py-12">
      <Helmet>
        <title>{`${product.name} | Pulse Tech`}</title>
      </Helmet>

      <div className="container px-4 sm:px-6 lg:px-8">
        <Link to="/products" className="inline-flex items-center text-sm font-medium text-muted-foreground hover:text-primary mb-8 transition-colors">
          <ArrowLeft className="h-4 w-4 mr-2" /> Back to Products
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 mb-24">
          {/* Image */}
          <div className="relative aspect-square md:aspect-[4/3] lg:aspect-square bg-muted rounded-3xl overflow-hidden border">
            <img 
              src={product.image} 
              alt={product.name} 
              className="w-full h-full object-cover object-center"
            />
          </div>

          {/* Details */}
          <div className="flex flex-col justify-center">
            <div className="mb-2 flex items-center gap-2">
              <span className="text-sm font-medium text-primary bg-primary/10 px-3 py-1 rounded-full">
                {product.category}
              </span>
            </div>
            
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4 leading-tight">
              {product.name}
            </h1>
            
            <div className="flex items-center gap-4 mb-6">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star 
                    key={i} 
                    className={`h-5 w-5 ${i < Math.floor(product.rating) ? 'fill-secondary text-secondary' : 'text-muted'}`} 
                  />
                ))}
              </div>
              <span className="text-sm font-medium text-foreground">{product.rating} Rating</span>
              <span className="text-sm text-muted-foreground underline">{product.reviews} Reviews</span>
            </div>

            <p className="text-3xl font-bold text-foreground mb-8">
              {formatPKR(product.price)}
            </p>

            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              {product.description}
            </p>

            <div className="space-y-4 mb-10">
              <h3 className="font-headings font-semibold text-foreground">Key Features</h3>
              <ul className="space-y-2">
                {product.features?.map((feature, idx) => (
                  <li key={idx} className="flex items-center gap-3 text-muted-foreground">
                    <div className="h-1.5 w-1.5 rounded-full bg-primary" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 mb-10 pb-10 border-b">
              <div className="flex items-center border rounded-lg bg-background w-fit h-14">
                <button 
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-4 text-muted-foreground hover:text-foreground h-full transition-colors"
                  aria-label="Decrease quantity"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="w-12 text-center font-semibold text-foreground">{quantity}</span>
                <button 
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-4 text-muted-foreground hover:text-foreground h-full transition-colors"
                  aria-label="Increase quantity"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>
              
              <Button onClick={handleAdd} size="lg" className="h-14 flex-1 text-base shadow-lg shadow-primary/20">
                <ShoppingCart className="h-5 w-5 mr-2" /> Add to Cart
              </Button>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="flex items-center gap-3 text-sm text-muted-foreground bg-muted/50 p-4 rounded-xl">
                <Truck className="h-5 w-5 text-primary" />
                <span>Nationwide Shipping</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-muted-foreground bg-muted/50 p-4 rounded-xl">
                <Shield className="h-5 w-5 text-primary" />
                <span>1 Year Warranty</span>
              </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="pt-12 border-t">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-8">You Might Also Like</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedProducts.map(rp => (
                <div key={rp.id} className="group border rounded-2xl overflow-hidden hover:shadow-lg transition-all p-4 bg-card flex items-center gap-4">
                  <img src={rp.image} alt={rp.name} className="w-24 h-24 rounded-lg object-cover bg-muted" />
                  <div className="flex flex-col">
                    <Link to={`/product/${rp.id}`} className="font-headings font-semibold text-foreground hover:text-primary transition-colors line-clamp-1">
                      {rp.name}
                    </Link>
                    <span className="text-primary font-medium mt-1">{formatPKR(rp.price)}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductDetail;