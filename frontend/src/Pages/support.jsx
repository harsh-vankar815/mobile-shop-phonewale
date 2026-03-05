import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, Loader2, CheckCircle } from 'lucide-react';
import API from '../utils/api';
import toast from 'react-hot-toast';

const Support = () => {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await API.post('/contact', form);
      toast.success('Message sent successfully! 🎉');
      setSent(true);
      setForm({ name: '', email: '', message: '' });
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to send message');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white pt-28 pb-20 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold mb-4">We're here to <span className="text-emerald-400">help</span></h1>
          <p className="text-slate-400">Got a question about an order? Need help choosing a phone? Contact us.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          
          {/* Contact Info */}
          <div className="space-y-8">
             <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800">
               <h3 className="text-xl font-bold mb-4">Contact Details</h3>
               <div className="space-y-4">
                 <div className="flex items-center gap-4 text-slate-300">
                   <div className="w-10 h-10 rounded-full bg-emerald-500/10 flex items-center justify-center text-emerald-400"><Phone size={20}/></div>
                   <span>+91 98765 43210</span>
                 </div>
                 <div className="flex items-center gap-4 text-slate-300">
                   <div className="w-10 h-10 rounded-full bg-emerald-500/10 flex items-center justify-center text-emerald-400"><Mail size={20}/></div>
                   <span>phonewale.idar@gmail.com</span>
                 </div>
                 <div className="flex items-center gap-4 text-slate-300">
                   <div className="w-10 h-10 rounded-full bg-emerald-500/10 flex items-center justify-center text-emerald-400"><MapPin size={20}/></div>
                   <span>Near Bus Stand, Main Road, Idar, Gujarat - 383430</span>
                 </div>
               </div>
             </div>

             {/* Working Hours */}
             <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800">
               <h3 className="text-lg font-bold mb-3">Working Hours</h3>
               <div className="space-y-2 text-sm text-slate-400">
                 <div className="flex justify-between"><span>Monday - Friday</span><span className="text-white">9:00 AM - 9:00 PM</span></div>
                 <div className="flex justify-between"><span>Saturday</span><span className="text-white">10:00 AM - 6:00 PM</span></div>
                 <div className="flex justify-between"><span>Sunday</span><span className="text-red-400">Closed</span></div>
               </div>
             </div>
          </div>

          {/* Form */}
          {sent ? (
            <div className="bg-slate-900 p-8 rounded-2xl border border-emerald-500/20 flex flex-col items-center justify-center text-center">
              <CheckCircle className="w-16 h-16 text-emerald-400 mb-4" />
              <h3 className="text-2xl font-bold mb-2">Message Sent!</h3>
              <p className="text-slate-400 mb-6">We'll get back to you within 24 hours.</p>
              <button onClick={() => setSent(false)} className="text-emerald-400 hover:underline font-semibold">Send Another Message</button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="bg-slate-900 p-8 rounded-2xl border border-slate-800 space-y-6">
              <h3 className="text-2xl font-bold">Send us a message</h3>
              
              <div>
                <label className="block text-sm text-slate-400 mb-2">Full Name</label>
                <input type="text" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg p-3 text-white focus:outline-none focus:border-emerald-500 transition" placeholder="John Doe" />
              </div>
              
              <div>
                <label className="block text-sm text-slate-400 mb-2">Email Address</label>
                <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg p-3 text-white focus:outline-none focus:border-emerald-500 transition" placeholder="john@example.com" />
              </div>
              
              <div>
                <label className="block text-sm text-slate-400 mb-2">Message</label>
                <textarea rows="4" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} required
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg p-3 text-white focus:outline-none focus:border-emerald-500 transition" placeholder="How can we help you?"></textarea>
              </div>

              <button type="submit" disabled={loading}
                className="w-full bg-emerald-500 hover:bg-emerald-600 text-black font-bold py-4 rounded-xl flex items-center justify-center gap-2 transition-all disabled:opacity-50 shadow-lg shadow-emerald-500/20">
                {loading ? <Loader2 size={18} className="animate-spin" /> : <Send size={18} />} Send Message
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default Support;