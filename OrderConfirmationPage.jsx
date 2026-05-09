import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { formatPKR } from '../data/products.js';
import { CheckCircle, Package, ArrowRight, Truck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet';

const OrderConfirmationPage = () => {
  const { id } = useParams();
  const [order, setOrder] = useState(null);

  useEffect(() => {
    const saved = localStorage.getItem(`pulse_order_${id}`);
    if (saved) {
      setOrder(JSON.parse(saved));
    }
  }, [id]);

  if (!order) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center space-y-4">
          <p className="text-muted-foreground">Looking for order details...</p>
          <Button asChild><Link to="/">Return Home</Link></Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-muted/10 py-12 md:py-20">
      <Helmet><title>Order Confirmed | Pulse Tech</title></Helmet>
      <div className="container max-w-3xl mx-auto px-4">
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-card border rounded-3xl p-8 md:p-12 shadow-sm text-center mb-8"
        >
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-green-100 text-green-600 mb-6">
            <CheckCircle className="w-10 h-10" />
          </div>
          <h1 className="text-3xl md:text-4xl font-headings font-bold text-foreground mb-4">Thank you for your order!</h1>
          <p className="text-lg text-muted-foreground mb-2">We've received your order and will begin processing it right away.</p>
          <p className="text-sm font-medium text-foreground bg-muted inline-block px-4 py-2 rounded-full mt-4">
            Order #: {order.id}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          <div className="bg-card border rounded-2xl p-6">
            <h2 className="flex items-center gap-2 font-headings font-semibold text-lg text-foreground mb-4 pb-4 border-b">
              <Package className="w-5 h-5 text-primary" /> Order Details
            </h2>
            <div className="space-y-4">
              {order.items.map(item => (
                <div key={item.id} className="flex justify-between items-center text-sm">
                  <span className="text-muted-foreground flex-1 pr-4">{item.quantity}x {item.name}</span>
                  <span className="font-medium text-foreground">{formatPKR(item.price * item.quantity)}</span>
                </div>
              ))}
              <div className="pt-4 border-t flex justify-between items-center">
                <span className="font-semibold text-foreground">Total Paid</span>
                <span className="font-bold text-primary text-lg">{formatPKR(order.total)}</span>
              </div>
            </div>
          </div>

          <div className="bg-card border rounded-2xl p-6">
            <h2 className="flex items-center gap-2 font-headings font-semibold text-lg text-foreground mb-4 pb-4 border-b">
              <Truck className="w-5 h-5 text-primary" /> Delivery Info
            </h2>
            <div className="text-sm space-y-3">
              <p><strong className="text-foreground">Name:</strong> <span className="text-muted-foreground">{order.customer.firstName} {order.customer.lastName}</span></p>
              <p><strong className="text-foreground">Address:</strong> <span className="text-muted-foreground">{order.customer.address}, {order.customer.city}</span></p>
              <p><strong className="text-foreground">Method:</strong> <span className="text-muted-foreground uppercase">{order.method}</span></p>
              
              <div className="mt-6 bg-primary/10 border border-primary/20 rounded-lg p-3">
                <p className="text-primary font-medium text-xs mb-1">Estimated Delivery</p>
                <p className="text-foreground font-semibold">2 - 4 Business Days</p>
              </div>
            </div>
          </div>
        </div>

        <div className="text-center">
          <Button asChild size="lg" className="rounded-full px-8">
            <Link to="/products">Continue Shopping <ArrowRight className="w-4 h-4 ml-2" /></Link>
          </Button>
        </div>

      </div>
    </div>
  );
};

export default OrderConfirmationPage;