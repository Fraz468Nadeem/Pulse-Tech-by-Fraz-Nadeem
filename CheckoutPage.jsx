import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext.jsx';
import { formatPKR } from '../data/products.js';
import { CreditCard, Smartphone, Building2, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';
import { Helmet } from 'react-helmet';

const CheckoutPage = () => {
  const { cart, total, clearCart } = useCart();
  const navigate = useNavigate();
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [formData, setFormData] = useState({
    firstName: '', lastName: '', email: '', phone: '', address: '', city: ''
  });

  const [paymentDetails, setPaymentDetails] = useState({
    cardNumber: '',
    cardExpiry: '',
    cardCvv: '',
    mobileNumber: '',
    mobileAccount: '',
    bankAccount: '',
    bankName: ''
  });

  if (cart.length === 0) {
    navigate('/cart');
    return null;
  }

  const handleChange = (e) => setFormData({...formData, [e.target.name]: e.target.value});
  const handlePaymentChange = (e) => setPaymentDetails({...paymentDetails, [e.target.name]: e.target.value});

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      const orderId = 'ORD-' + Math.floor(Math.random() * 1000000);
      const orderData = {
        id: orderId,
        items: cart,
        total,
        customer: formData,
        method: paymentMethod,
        date: new Date().toISOString()
      };
      
      localStorage.setItem(`pulse_order_${orderId}`, JSON.stringify(orderData));
      clearCart();
      toast.success('Order placed successfully!');
      navigate(`/confirmation/${orderId}`);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-muted/10 py-12">
      <Helmet><title>Checkout | Pulse Tech</title></Helmet>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
        <h1 className="text-3xl font-bold text-foreground mb-8">Checkout</h1>

        <form onSubmit={handleSubmit} className="flex flex-col lg:flex-row gap-12">
          
          <div className="flex-1 space-y-8">
            {/* Shipping Info */}
            <section className="bg-card border rounded-2xl p-6 md:p-8">
              <h2 className="text-xl font-headings font-semibold text-foreground mb-6">1. Shipping Information</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">First Name</label>
                  <input required name="firstName" value={formData.firstName} onChange={handleChange} className="w-full flex h-12 w-full rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Last Name</label>
                  <input required name="lastName" value={formData.lastName} onChange={handleChange} className="w-full flex h-12 w-full rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Email</label>
                  <input required type="email" name="email" value={formData.email} onChange={handleChange} className="w-full flex h-12 w-full rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Phone Number</label>
                  <input required type="tel" name="phone" value={formData.phone} onChange={handleChange} className="w-full flex h-12 w-full rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50" />
                </div>
                <div className="space-y-2 md:col-span-2">
                  <label className="text-sm font-medium text-foreground">Street Address</label>
                  <input required name="address" value={formData.address} onChange={handleChange} className="w-full flex h-12 w-full rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50" />
                </div>
                <div className="space-y-2 md:col-span-2">
                  <label className="text-sm font-medium text-foreground">City (Pakistan)</label>
                  <input required name="city" value={formData.city} onChange={handleChange} className="w-full flex h-12 w-full rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50" />
                </div>
              </div>
            </section>

            {/* Payment Method */}
            <section className="bg-card border rounded-2xl p-6 md:p-8">
              <h2 className="text-xl font-headings font-semibold text-foreground mb-6">2. Payment Method</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {[
                  { id: 'card', icon: CreditCard, label: 'Credit/Debit Card' },
                  { id: 'mobile', icon: Smartphone, label: 'JazzCash/Easypaisa' },
                  { id: 'bank', icon: Building2, label: 'Bank Transfer' }
                ].map((method) => (
                  <label 
                    key={method.id}
                    className={`relative flex flex-col items-center justify-center p-4 rounded-xl border-2 cursor-pointer transition-all ${
                      paymentMethod === method.id 
                        ? 'border-primary bg-primary/5 text-primary' 
                        : 'border-muted hover:border-primary/50 text-muted-foreground'
                    }`}
                  >
                    <input 
                      type="radio" 
                      name="paymentMethod" 
                      value={method.id}
                      checked={paymentMethod === method.id}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                      className="sr-only"
                    />
                    <method.icon className="h-6 w-6 mb-2" />
                    <span className="text-sm font-medium text-center">{method.label}</span>
                    {paymentMethod === method.id && (
                      <CheckCircle2 className="absolute top-2 right-2 h-4 w-4 text-primary" />
                    )}
                  </label>
                ))}
              </div>

              {/* Dynamic Payment Fields */}
              <div className="mt-6">
                {paymentMethod === 'card' && (
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-foreground">Card Number</label>
                      <input 
                        type="text" 
                        name="cardNumber"
                        value={paymentDetails.cardNumber}
                        onChange={handlePaymentChange}
                        placeholder="1234 5678 9012 3456"
                        className="w-full flex h-12 w-full rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-foreground">Expiry Date</label>
                        <input 
                          type="text" 
                          name="cardExpiry"
                          value={paymentDetails.cardExpiry}
                          onChange={handlePaymentChange}
                          placeholder="MM/YY"
                          className="w-full flex h-12 w-full rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-foreground">CVV</label>
                        <input 
                          type="text" 
                          name="cardCvv"
                          value={paymentDetails.cardCvv}
                          onChange={handlePaymentChange}
                          placeholder="123"
                          className="w-full flex h-12 w-full rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {paymentMethod === 'mobile' && (
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-foreground">Mobile Number</label>
                      <select 
                        name="mobileAccount"
                        value={paymentDetails.mobileAccount}
                        onChange={handlePaymentChange}
                        className="w-full flex h-12 w-full rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                      >
                        <option value="">Select Mobile Account</option>
                        <option value="jazzcash">JazzCash</option>
                        <option value="easypaisa">Easypaisa</option>
                      </select>
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-foreground">Phone Number</label>
                      <input 
                        type="tel" 
                        name="mobileNumber"
                        value={paymentDetails.mobileNumber}
                        onChange={handlePaymentChange}
                        placeholder="03XX-XXXXXXX"
                        className="w-full flex h-12 w-full rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                      />
                    </div>
                    <p className="text-xs text-muted-foreground">You will receive a payment prompt on your mobile phone to approve the transaction.</p>
                  </div>
                )}

                {paymentMethod === 'bank' && (
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-foreground">Bank Name</label>
                      <select 
                        name="bankName"
                        value={paymentDetails.bankName}
                        onChange={handlePaymentChange}
                        className="w-full flex h-12 w-full rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                      >
                        <option value="">Select Bank</option>
                        <option value="habib">Habib Bank Limited (HBL)</option>
                        <option value="mcb">Muslim Commercial Bank (MCB)</option>
                        <option value="ubl">United Bank Limited (UBL)</option>
                        <option value="allied">Allied Bank</option>
                        <option value="askari">Askari Bank</option>
                        <option value="faysal">Faysal Bank</option>
                        <option value="standard">Standard Chartered</option>
                        <option value="other">Other</option>
                      </select>
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-foreground">Account Number</label>
                      <input 
                        type="text" 
                        name="bankAccount"
                        value={paymentDetails.bankAccount}
                        onChange={handlePaymentChange}
                        placeholder="Your bank account number"
                        className="w-full flex h-12 w-full rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                      />
                    </div>
                    <p className="text-xs text-muted-foreground">Please ensure your bank account can receive online transfers.</p>
                  </div>
                )}
              </div>
            </section>
          </div>

          {/* Sidebar Summary */}
          <div className="w-full lg:w-[400px]">
            <div className="bg-card border rounded-2xl p-6 sticky top-28">
              <h3 className="font-headings font-bold text-lg mb-4 text-foreground">Order Total</h3>
              
              <div className="space-y-4 mb-6 border-b pb-6">
                {cart.map(item => (
                  <div key={item.id} className="flex gap-4">
                    <img src={item.image} alt="" className="w-16 h-16 rounded-md object-cover bg-muted" />
                    <div className="flex-1 text-sm">
                      <p className="font-medium text-foreground line-clamp-1">{item.name}</p>
                      <p className="text-muted-foreground">Qty: {item.quantity}</p>
                      <p className="font-medium text-foreground">{formatPKR(item.price * item.quantity)}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex justify-between items-center mb-6">
                <span className="text-base font-semibold text-foreground">Final Total</span>
                <span className="text-2xl font-bold text-primary">{formatPKR(total)}</span>
              </div>

              <Button type="submit" disabled={isSubmitting} size="lg" className="w-full h-14">
                {isSubmitting ? 'Processing...' : 'Place Order securely'}
              </Button>
            </div>
          </div>
          
        </form>
      </div>
    </div>
  );
};

export default CheckoutPage;