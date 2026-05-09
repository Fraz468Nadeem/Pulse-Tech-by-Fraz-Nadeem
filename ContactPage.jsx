import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { Mail, Phone, MapPin, Clock, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

const ContactPage = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      e.target.reset();
      toast.success('Message sent! We will get back to you shortly.');
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-background">
      <Helmet><title>Contact Us | Pulse Tech</title></Helmet>

      {/* Header */}
      <section className="bg-muted/30 py-16 border-b text-center">
        <div className="container px-4">
          <h1 className="text-4xl md:text-5xl font-bold font-headings text-foreground mb-4">Get in Touch</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Have a question about a product, your order, or need technical support? Our team is here to help.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="container px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            
            {/* Contact Form */}
            <div>
              <h2 className="text-2xl font-bold font-headings text-foreground mb-6">Send us a Message</h2>
              <form onSubmit={handleSubmit} className="space-y-6 bg-card border rounded-2xl p-6 md:p-8 shadow-sm">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground">Name</label>
                    <input required className="flex h-12 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary text-foreground" placeholder="Your name" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground">Email</label>
                    <input required type="email" className="flex h-12 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary text-foreground" placeholder="your@email.com" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Subject</label>
                  <input required className="flex h-12 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary text-foreground" placeholder="How can we help?" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Message</label>
                  <textarea required rows={5} className="flex w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary text-foreground resize-none" placeholder="Details of your inquiry..."></textarea>
                </div>
                <Button type="submit" disabled={isSubmitting} className="w-full h-12 text-base">
                  {isSubmitting ? 'Sending...' : <><Send className="w-4 h-4 mr-2" /> Send Message</>}
                </Button>
              </form>
            </div>

            {/* Info & Map */}
            <div className="space-y-10">
              <div>
                <h2 className="text-2xl font-bold font-headings text-foreground mb-6">Contact Information</h2>
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                      <MapPin className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground text-lg mb-1">Headquarters</h3>
                      <p className="text-muted-foreground">Tech Plaza, Blue Area<br/>Islamabad, Pakistan</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-secondary/10 flex items-center justify-center shrink-0">
                      <Mail className="w-6 h-6 text-secondary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground text-lg mb-1">Email Us</h3>
                      <p className="text-muted-foreground">support@pulsetech.pk<br/>sales@pulsetech.pk</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                      <Phone className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground text-lg mb-1">Call Us</h3>
                      <p className="text-muted-foreground">+92 300 1234567<br/>Mon-Sat, 9AM-6PM (PKT)</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Placeholder Map block */}
              <div className="bg-muted rounded-2xl overflow-hidden h-64 border flex items-center justify-center relative">
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80&w=800')] bg-cover bg-center opacity-30 grayscale" />
                <div className="relative z-10 bg-background/90 backdrop-blur p-4 rounded-lg shadow-sm border text-center">
                  <MapPin className="w-8 h-8 text-primary mx-auto mb-2" />
                  <span className="font-medium">Islamabad, Pakistan</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactPage;