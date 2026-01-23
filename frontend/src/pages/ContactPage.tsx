
import React, { useState } from 'react';
import { MainLayout } from '@/components/layouts/MainLayout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { toast } from '@/components/ui/sonner';
import { Mail, Phone, MapPin, Clock } from 'lucide-react';

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    toast.success("Thank you for your message! We'll get back to you soon.");
    setFormData({
      name: '',
      email: '',
      subject: '',
      message: ''
    });
    setIsSubmitting(false);
  };

  return (
    <MainLayout>
      <div className="container mx-auto px-4 py-12 max-w-6xl">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Contact Us</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
           Our team is here to help.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
          {/* Contact Information */}
          <div className="lg:col-span-2 space-y-8">
            <div>
              <h3 className="text-xl font-semibold mb-4">Get In Touch</h3>
              <p className="text-gray-600 mb-6">
                We're here to answer any questions about our courses, 
                certifications, or how we can help you advance your cybersecurity career.
              </p>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-start">
                <div className="mr-3 mt-1 p-2 bg-accardme-purple-lighter rounded-full">
                  <Mail className="h-5 w-5 text-accardme-purple" />
                </div>
                <div>
                  <h4 className="text-base font-medium">Email Us</h4>
                  <p className="text-gray-600">info@threatxpert.com</p>
                  <p className="text-gray-600">support@threatxpert.com</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="mr-3 mt-1 p-2 bg-accardme-purple-lighter rounded-full">
                  <Phone className="h-5 w-5 text-accardme-purple" />
                </div>
                <div>
                  <h4 className="text-base font-medium">Call Us</h4>
                  <p className="text-gray-600">+91 8079034973</p>
                  <p className="text-gray-600">Mon-Sat, 10am-6pm EST</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="mr-3 mt-1 p-2 bg-accardme-purple-lighter rounded-full">
                  <MapPin className="h-5 w-5 text-accardme-purple" />
                </div>
                <div>
                  <h4 className="text-base font-medium">Location</h4>
                  <p className="text-gray-600">135, Dhanshree Tower, Near Central Spine Vidhyadhar Nagar, Jaipur,</p>
                  <p className="text-gray-600">Rajasthan, India</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="mr-3 mt-1 p-2 bg-accardme-purple-lighter rounded-full">
                  <Clock className="h-5 w-5 text-accardme-purple" />
                </div>
                <div>
                  <h4 className="text-base font-medium">Business Hours</h4>
                  <p className="text-gray-600">Monday - Saturday: 10am - 6pm EST</p>
                  <p className="text-gray-600"> Sunday: Closed</p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-3 bg-white p-8 rounded-xl shadow-sm">
            <h3 className="text-xl font-semibold mb-6">Send Us a Message</h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="name" className="block text-sm font-medium">
                    Your Name
                  </label>
                  <Input
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="Khushi Singh"
                  />
                </div>
                
                <div className="space-y-2">
                  <label htmlFor="email" className="block text-sm font-medium">
                    Email Address
                  </label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="khushi23@example.com"
                  />
                </div>
              </div>
              
              <div className="space-y-2">
                <label htmlFor="subject" className="block text-sm font-medium">
                  Subject
                </label>
                <Input
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  placeholder="How can we help you?"
                />
              </div>
              
              <div className="space-y-2">
                <label htmlFor="message" className="block text-sm font-medium">
                  Message
                </label>
                <Textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  placeholder="Tell us what you need..."
                  rows={6}
                />
              </div>
              
              <div>
                <Button 
                  type="submit" 
                  disabled={isSubmitting}
                  className="w-full"
                >
                  {isSubmitting ? 'Sending...' : 'Send Message'}
                </Button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </MainLayout>
  );
};

export default ContactPage;
