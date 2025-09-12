import React, { useState } from 'react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Textarea } from '../components/ui/textarea';
import { Separator } from '../components/ui/separator';
import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  MessageCircle, 
  Send,
  CheckCircle
} from 'lucide-react';
import { whatsappNumber, whatsappMessage } from '../mock';
import { toast } from 'sonner';

export const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      console.log('Contact form submitted:', formData);
      toast.success('Message sent successfully! We will get back to you soon.');
      
      // Reset form
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: ''
      });
    } catch (error) {
      toast.error('Failed to send message. Please try again.');
    }

    setIsSubmitting(false);
  };

  const handleWhatsApp = () => {
    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;
    window.open(url, '_blank');
  };

  const contactInfo = [
    {
      icon: MapPin,
      title: "Our Location",
      content: "Vattavada, Munnar\nIdukki District, Kerala 685565",
      action: null
    },
    {
      icon: Phone,
      title: "Phone Number",
      content: "+91 98765 43210",
      action: () => window.open('tel:+919876543210')
    },
    {
      icon: Mail,
      title: "Email Address",
      content: "info@vattavadabooking.com",
      action: () => window.open('mailto:info@vattavadabooking.com')
    },
    {
      icon: Clock,
      title: "Business Hours",
      content: "Mon - Sun: 6:00 AM - 10:00 PM\n24/7 WhatsApp Support",
      action: null
    }
  ];

  const faqs = [
    {
      question: "How do I make a booking?",
      answer: "You can make a booking by filling out the inquiry form on any property page, calling us directly, or messaging us on WhatsApp. We'll respond quickly with availability and booking details."
    },
    {
      question: "What is your cancellation policy?",
      answer: "Our cancellation policy varies by property and season. Generally, we offer flexible cancellation up to 48 hours before check-in. Specific terms will be shared during booking confirmation."
    },
    {
      question: "Do you provide transportation?",
      answer: "Yes, we can arrange transportation from nearby airports and railway stations. We also offer jeep safari services and guided tours. Contact us for pricing and availability."
    },
    {
      question: "What activities are available in Vattavada?",
      answer: "Vattavada offers trekking, tea plantation visits, jeep safaris, camping, bird watching, photography tours, and visits to nearby attractions like Top Station and Pampadum Shola."
    }
  ];

  return (
    <div className="min-h-screen bg-green-50/30">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-green-800 to-emerald-700 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Get in Touch
          </h1>
          <p className="text-xl text-green-100 max-w-2xl mx-auto">
            Have questions about Vattavada or need help planning your stay? 
            We're here to help make your mountain getaway perfect.
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Contact Information */}
          <div className="lg:col-span-1">
            <h2 className="text-2xl font-bold text-green-800 mb-6">
              Contact Information
            </h2>
            
            <div className="space-y-6 mb-8">
              {contactInfo.map((info, index) => {
                const Icon = info.icon;
                return (
                  <Card key={index} className="border-green-100 hover:shadow-md transition-shadow">
                    <CardContent className="p-4">
                      <div className="flex items-start space-x-3">
                        <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                          <Icon className="h-5 w-5 text-green-600" />
                        </div>
                        <div className="flex-1">
                          <h3 className="font-semibold text-green-800 mb-1">
                            {info.title}
                          </h3>
                          <p className="text-green-600 text-sm whitespace-pre-line">
                            {info.content}
                          </p>
                          {info.action && (
                            <Button
                              variant="link"
                              size="sm"
                              onClick={info.action}
                              className="p-0 h-auto text-green-600 hover:text-green-700"
                            >
                              {info.title === "Phone Number" ? "Call Now" : "Send Email"}
                            </Button>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>

            {/* Quick Actions */}
            <div className="space-y-3">
              <Button
                onClick={handleWhatsApp}
                className="w-full bg-green-600 hover:bg-green-700 text-white"
                size="lg"
              >
                <MessageCircle className="h-5 w-5 mr-2" />
                WhatsApp Us
              </Button>
              <Button
                variant="outline"
                className="w-full border-green-600 text-green-600 hover:bg-green-50"
                size="lg"
                onClick={() => window.open('tel:+919876543210')}
              >
                <Phone className="h-5 w-5 mr-2" />
                Call Now
              </Button>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <Card className="border-green-100 shadow-lg">
              <CardHeader>
                <CardTitle className="text-2xl text-green-800">
                  Send us a Message
                </CardTitle>
                <CardDescription>
                  Fill out the form below and we'll get back to you within 2 hours during business hours.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="name" className="text-green-800">Full Name *</Label>
                      <Input
                        id="name"
                        value={formData.name}
                        onChange={(e) => handleInputChange('name', e.target.value)}
                        required
                        className="border-green-200 focus:border-green-500"
                        placeholder="Enter your full name"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email" className="text-green-800">Email Address *</Label>
                      <Input
                        id="email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => handleInputChange('email', e.target.value)}
                        required
                        className="border-green-200 focus:border-green-500"
                        placeholder="Enter your email"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="phone" className="text-green-800">Phone Number</Label>
                      <Input
                        id="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => handleInputChange('phone', e.target.value)}
                        className="border-green-200 focus:border-green-500"
                        placeholder="Enter your phone number"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="subject" className="text-green-800">Subject *</Label>
                      <Input
                        id="subject"
                        value={formData.subject}
                        onChange={(e) => handleInputChange('subject', e.target.value)}
                        required
                        className="border-green-200 focus:border-green-500"
                        placeholder="What is this regarding?"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message" className="text-green-800">Message *</Label>
                    <Textarea
                      id="message"
                      rows={6}
                      value={formData.message}
                      onChange={(e) => handleInputChange('message', e.target.value)}
                      required
                      className="border-green-200 focus:border-green-500"
                      placeholder="Tell us how we can help you..."
                    />
                  </div>

                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-green-600 hover:bg-green-700 text-white"
                    size="lg"
                  >
                    {isSubmitting ? (
                      <>Sending...</>
                    ) : (
                      <>
                        <Send className="h-4 w-4 mr-2" />
                        Send Message
                      </>
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="mt-16">
          <h2 className="text-3xl font-bold text-green-800 text-center mb-12">
            Frequently Asked Questions
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {faqs.map((faq, index) => (
              <Card key={index} className="border-green-100 hover:shadow-md transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-green-800 mb-2">
                        {faq.question}
                      </h3>
                      <p className="text-green-600 text-sm leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Emergency Contact */}
        <div className="mt-12 bg-red-50 border border-red-200 rounded-xl p-6">
          <div className="flex items-center space-x-3 mb-3">
            <Phone className="h-6 w-6 text-red-600" />
            <h3 className="text-lg font-semibold text-red-800">Emergency Contact</h3>
          </div>
          <p className="text-red-700 mb-4">
            For urgent matters during your stay or travel emergencies, please contact us immediately:
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <Button
              variant="outline"
              className="border-red-600 text-red-600 hover:bg-red-50"
              onClick={() => window.open('tel:+919876543210')}
            >
              <Phone className="h-4 w-4 mr-2" />
              Emergency Hotline: +91 98765 43210
            </Button>
            <Button
              variant="outline"
              className="border-red-600 text-red-600 hover:bg-red-50"
              onClick={handleWhatsApp}
            >
              <MessageCircle className="h-4 w-4 mr-2" />
              24/7 WhatsApp Support
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};