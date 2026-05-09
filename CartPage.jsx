import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext.jsx';
import { formatPKR } from '../data/products.js';
import { Minus, Plus, Trash2, ShoppingBag, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Helmet } from 'react-helmet';

const CartPage = () => {
  const { cart, removeFromCart, updateQuantity, subtotal, total, shipping, tax } = useCart();
  const navigate = useNavigate();

  if (cart.length === 0) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center bg-background px-4 text-center">
        <Helmet><title>Your Cart | Pulse Tech</title></Helmet>
        <div className="h-24 w-24 rounded-full bg-muted flex items-center justify-center mb-6">
          <ShoppingBag className="h-10 w-10 text-muted-foreground" />
        </div>
        <h2 className="text-3xl font-bold text-foreground mb-3">Your cart is empty</h2>
        <p className="text-muted-foreground max-w-md mb-8 text-lg">
          Looks like you haven't added any items to your cart yet. Discover our latest tech gear.
        </p>
        <Button asChild size="lg" className="rounded-full px-8 h-14">
          <Link to="/products">Start Shopping</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-muted/10 py-12">
      <Helmet><title>Your Cart | Pulse Tech</title></Helmet>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-10">Shopping Cart</h1>

        <div className="flex flex-col lg:flex-row gap-12 items-start">
          {/* Cart Items */}
          <div className="w-full lg:w-2/3 flex flex-col gap-6">
            {cart.map((item) => (
              <div key={item.id} className="flex flex-col sm:flex-row gap-6 p-6 bg-card border rounded-2xl items-start sm:items-center">
                <Link to={`/product/${item.id}`} className="shrink-0">
                  <img src={item.image} alt={item.name} className="w-24 h-24 rounded-xl object-cover bg-muted" />
                </Link>
                
                <div className="flex-1 min-w-0">
                  <Link to={`/product/${item.id}`} className="text-lg font-headings font-semibold text-foreground hover:text-primary transition-colors block truncate">
                    {item.name}
                  </Link>
                  <p className="text-sm text-muted-foreground mb-4">{item.category}</p>
                  <div className="font-bold text-foreground">{formatPKR(item.price)}</div>
                </div>

                <div className="flex flex-col sm:items-end gap-4 w-full sm:w-auto mt-4 sm:mt-0 border-t sm:border-0 pt-4 sm:pt-0">
                  <div className="flex items-center border rounded-lg bg-background w-fit h-10">
                    <button 
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="px-3 text-muted-foreground hover:text-foreground h-full"
                    >
                      <Minus className="h-3 w-3" />
                    </button>
                    <span className="w-10 text-center text-sm font-medium">{item.quantity}</span>
                    <button 
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="px-3 text-muted-foreground hover:text-foreground h-full"
                    >
                      <Plus className="h-3 w-3" />
                    </button>
                  </div>
                  <button 
                    onClick={() => removeFromCart(item.id)}
                    className="text-sm text-destructive hover:text-destructive/80 font-medium flex items-center gap-1 transition-colors"
                  >
                    <Trash2 className="h-4 w-4" /> Remove
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="w-full lg:w-1/3 bg-card border rounded-2xl p-6 lg:p-8 sticky top-28">
            <h2 className="text-xl font-headings font-bold text-foreground mb-6">Order Summary</h2>
            
            <div className="space-y-4 mb-6 text-sm">
              <div className="flex justify-between text-muted-foreground">
                <span>Subtotal</span>
                <span className="text-foreground font-medium">{formatPKR(subtotal)}</span>
              </div>
              <div className="flex justify-between text-muted-foreground">
                <span>Shipping</span>
                <span className="text-foreground font-medium">{formatPKR(shipping)}</span>
              </div>
              <div className="flex justify-between text-muted-foreground">
                <span>Estimated Tax (17%)</span>
                <span className="text-foreground font-medium">{formatPKR(tax)}</span>
              </div>
            </div>

            <div className="border-t pt-4 mb-8">
              <div className="flex justify-between items-center">
                <span className="text-lg font-bold text-foreground">Total</span>
                <span className="text-2xl font-bold text-primary">{formatPKR(total)}</span>
              </div>
              <p className="text-xs text-muted-foreground mt-2">Prices are in PKR inclusive of applicable taxes.</p>
            </div>

            <Button onClick={() => navigate('/checkout')} size="lg" className="w-full h-14 text-base shadow-lg shadow-primary/20">
              Proceed to Checkout <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <div className="mt-4 text-center">
              <Link to="/products" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                or Continue Shopping
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartPage;