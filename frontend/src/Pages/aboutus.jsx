"use client"

import { Users, Award, ShieldCheck, Truck, MapPin, Phone, Clock } from "lucide-react"

export default function About() {
  return (
    <div className="min-h-screen bg-slate-950 pt-28 pb-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
    
      {/* Background Ambience */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-emerald-500/5 rounded-full blur-[100px] pointer-events-none" />

      {/* --- 1. Hero Text --- */}
      <div className="max-w-3xl mx-auto text-center mb-20 relative z-10">
        <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 tracking-tight">
          Your New Phone <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-500">Awaits.</span>
        </h1>
        <p className="text-slate-400 text-lg leading-relaxed">
          PhoneWale, Idar ka sabse bharosemand mobile shop. Hum latest smartphones aur genuine accessories best price pe provide karte hain. Sab kuchh original, box-packed, bill ke saath.
        </p>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* --- 2. Our Story Section --- */}
        <div className="grid md:grid-cols-2 gap-12 items-center mb-24">
          {/* Image Side */}
          <div className="relative group">
            <div className="absolute -inset-2 bg-gradient-to-r from-emerald-500 to-teal-600 rounded-2xl blur opacity-20 group-hover:opacity-40 transition duration-500"></div>
            <div className="relative rounded-2xl overflow-hidden h-[400px] bg-slate-900 flex items-center justify-center">
              {/* Mobile shop illustration */}
              <div className="text-center p-8">
                <div className="w-24 h-24 rounded-full bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center mx-auto mb-6 shadow-lg shadow-emerald-500/30">
                  <Phone className="w-12 h-12 text-white" />
                </div>
                <h3 className="text-3xl font-bold text-white mb-2">Phone<span className="text-emerald-400">Wale</span></h3>
                <p className="text-slate-400 text-sm">Est. 2021 • Idar, Gujarat</p>
                <div className="mt-6 flex items-center justify-center gap-2 text-emerald-400 text-sm">
                  <MapPin size={16} />
                  <span>Near Bus Stand, Main Road, Idar</span>
                </div>
              </div>
            </div>
          </div>

          {/* Text Side */}
          <div className="space-y-6">
            <div className="inline-block px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-bold uppercase tracking-widest">
              Who We Are
            </div>
            <h2 className="text-3xl font-bold text-white">Idar ke Local Shop se Online Leader Tak.</h2>
            <p className="text-slate-400 leading-relaxed">
              Humne 2021 mein ek chhoti si mobile shop se shuruat ki thi Idar mein. Hamara goal simple tha: genuine phones bechna bina kisi confusing sales talk ke.
            </p>
            <p className="text-slate-400 leading-relaxed">
              Aaj PhoneWale aapko wahi premium devices online deta hai, complete peace of mind ke saath. No hidden costs, no fake products — sirf best phones aapke ghar tak delivery ke saath. Hum Idar, Sabarkantha aur puri Gujarat mein deliver karte hain.
            </p>
            <div className="pt-4">
              <div className="flex gap-8">
                <div>
                  <p className="text-3xl font-bold text-white">50k+</p>
                  <p className="text-sm text-slate-500">Phones Sold</p>
                </div>
                <div>
                  <p className="text-3xl font-bold text-white">100%</p>
                  <p className="text-sm text-slate-500">Original Box Pack</p>
                </div>
                <div>
                  <p className="text-3xl font-bold text-white">4.8</p>
                  <p className="text-sm text-slate-500">Google Rating</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* --- 3. Why Buy From Us? --- */}
        <div className="bg-slate-900/50 border border-white/5 rounded-3xl p-8 md:p-12 backdrop-blur-sm mb-16">
          <div className="text-center mb-12">
            <h2 className="text-2xl font-bold text-white">PhoneWale Se Kyun Khareedein?</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <FeatureCard 
              icon={<ShieldCheck className="w-8 h-8 text-emerald-400" />}
              title="Company Sealed"
              desc="Sirf brand new, box-packed phones with proper bill aur warranty."
            />
            <FeatureCard 
              icon={<Truck className="w-8 h-8 text-blue-400" />}
              title="Fast Delivery"
              desc="Idar mein same-day, Gujarat mein 2-3 din mein safe delivery."
            />
            <FeatureCard 
              icon={<Award className="w-8 h-8 text-amber-400" />}
              title="Best Market Rate"
              desc="Market rate se bhi sasta, guaranteed. Price match available."
            />
            <FeatureCard 
              icon={<Users className="w-8 h-8 text-purple-400" />}
              title="Direct Support"
              desc="Koi bhi problem ho toh seedha shop pe call karo. Hum yahan hain."
            />
          </div>
        </div>

        {/* --- 4. Visit Our Shop --- */}
        <div className="bg-slate-900/50 border border-white/5 rounded-3xl p-8 md:p-12 backdrop-blur-sm">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-white">Hamari Shop Visit Karein</h2>
            <p className="text-slate-400 text-sm mt-2">Idar mein hamari shop pe aake phones try kar sakte hain</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-slate-800/30 border border-white/5 rounded-2xl p-6 text-center">
              <MapPin className="w-8 h-8 text-emerald-400 mx-auto mb-3" />
              <h3 className="font-bold text-white mb-2">Address</h3>
              <p className="text-slate-400 text-sm">Phone Wale Mobile Shop,<br/>Near Bus Stand, Main Road,<br/>Idar, Sabarkantha - 383430,<br/>Gujarat</p>
            </div>
            <div className="bg-slate-800/30 border border-white/5 rounded-2xl p-6 text-center">
              <Clock className="w-8 h-8 text-blue-400 mx-auto mb-3" />
              <h3 className="font-bold text-white mb-2">Timing</h3>
              <p className="text-slate-400 text-sm">Monday - Saturday<br/>10:00 AM - 9:00 PM<br/><br/><span className="text-red-400">Sunday - Closed</span></p>
            </div>
            <div className="bg-slate-800/30 border border-white/5 rounded-2xl p-6 text-center">
              <Phone className="w-8 h-8 text-purple-400 mx-auto mb-3" />
              <h3 className="font-bold text-white mb-2">Contact</h3>
              <p className="text-slate-400 text-sm">Phone: +91 98765 43210<br/>Email: phonewale.idar@gmail.com<br/><br/>WhatsApp Available</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

// Simple Helper Component
function FeatureCard({ icon, title, desc }) {
  return (
    <div className="text-center p-4 hover:bg-white/5 rounded-xl transition-colors duration-300">
      <div className="bg-slate-800 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
        {icon}
      </div>
      <h3 className="text-lg font-bold text-white mb-2">{title}</h3>
      <p className="text-sm text-slate-400">{desc}</p>
    </div>
  )
}