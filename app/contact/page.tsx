"use client";
import { useState } from 'react';
import { createClient } from '@/lib/supabase';
import { Mail, Phone, MapPin, Send, MessageCircle } from 'lucide-react';
import Link from 'next/link';

export default function ContactPage() {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', message: '' });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const supabase = createClient();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const { error } = await supabase.from('contacts').insert({
      name: formData.name, email: formData.email, phone: formData.phone, message: formData.message,
    });
    if (!error) {
      setSuccess(true);
      setFormData({ name: '', email: '', phone: '', message: '' });
    }
    setLoading(false);
  };

  return (
    <div className="py-24 bg-navy min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">Contact Us</h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">Ready to transform your business? Reach out to our team for inquiries, quotes, or support.</p>
        </div>
        <div className="grid lg:grid-cols-3 gap-12">
          <div className="lg:col-span-1 space-y-8">
            <div className="bg-navy-light p-6 rounded-xl border border-gold/10">
              <div className="flex items-center gap-4 mb-4">
                <div className="p-3 bg-gold/10 rounded-lg text-gold"><MapPin size={24} /></div>
                <h3 className="text-white font-bold text-lg">Head Office</h3>
              </div>
              <p className="text-gray-400">15A Admiralty Way, Lekki Phase 1, Lagos, Nigeria</p>
            </div>
            <div className="bg-navy-light p-6 rounded-xl border border-gold/10">
              <div className="flex items-center gap-4 mb-4">
                <div className="p-3 bg-gold/10 rounded-lg text-gold"><Phone size={24} /></div>
                <h3 className="text-white font-bold text-lg">Phone</h3>
              </div>
              <p className="text-gray-400">+234 800 CYGNA NG</p>
              <p className="text-gray-400">+234 812 345 6789</p>
            </div>
            <div className="bg-navy-light p-6 rounded-xl border border-gold/10">
              <div className="flex items-center gap-4 mb-4">
                <div className="p-3 bg-gold/10 rounded-lg text-gold"><Mail size={24} /></div>
                <h3 className="text-white font-bold text-lg">Email</h3>
              </div>
              <p className="text-gray-400">info@cygna.ng</p>
              <p className="text-gray-400">support@cygna.ng</p>
            </div>
            <Link href="https://wa.me/2348123456789" target="_blank" className="flex items-center justify-center gap-3 bg-green-600 text-white p-4 rounded-xl font-bold hover:bg-green-700 transition-colors">
              <MessageCircle size={24} /> Chat on WhatsApp
            </Link>
          </div>
          <div className="lg:col-span-2">
            <div className="bg-navy-light p-8 rounded-2xl border border-gold/20">
              {success ? (
                <div className="text-center py-12">
                  <div className="w-16 h-16 bg-green-900/50 text-green-400 rounded-full flex items-center justify-center mx-auto mb-4"><Send size={32} /></div>
                  <h3 className="text-2xl font-bold text-white mb-2">Message Sent!</h3>
                  <p className="text-gray-400">Thank you for contacting CYGNA. We will get back to you within 24 hours.</p>
                  <button onClick={() => setSuccess(false)} className="mt-6 text-gold hover:underline">Send another message</button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-gray-400 text-sm mb-2">Full Name</label>
                      <input type="text" required className="w-full bg-navy border border-gray-700 text-white px-4 py-3 rounded-md focus:outline-none focus:border-gold" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
                    </div>
                    <div>
                      <label className="block text-gray-400 text-sm mb-2">Email Address</label>
                      <input type="email" required className="w-full bg-navy border border-gray-700 text-white px-4 py-3 rounded-md focus:outline-none focus:border-gold" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} />
                    </div>
                  </div>
                  <div>
                    <label className="block text-gray-400 text-sm mb-2">Phone Number</label>
                    <input type="tel" className="w-full bg-navy border border-gray-700 text-white px-4 py-3 rounded-md focus:outline-none focus:border-gold" value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} />
                  </div>
                  <div>
                    <label className="block text-gray-400 text-sm mb-2">Message</label>
                    <textarea rows={5} required className="w-full bg-navy border border-gray-700 text-white px-4 py-3 rounded-md focus:outline-none focus:border-gold" value={formData.message} onChange={e => setFormData({...formData, message: e.target.value})} />
                  </div>
                  <button type="submit" disabled={loading} className="w-full bg-gold text-navy font-bold py-4 rounded-md hover:bg-gold-light transition-colors disabled:opacity-50 flex items-center justify-center gap-2">
                    {loading ? 'Sending...' : 'Send Message'} <Send size={20} />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}