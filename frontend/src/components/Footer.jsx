"use client"

import { Facebook, Twitter, Instagram, Youtube, Mail, Phone, MapPin, Smartphone, ArrowRight, Send } from "lucide-react"
import { Link } from "react-router-dom"

export default function Footer() {
  return (
    <footer className="bg-slate-950 border-t border-white/10 pt-16 pb-8 text-slate-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Section: Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* 1. Brand Info */}
          <div className="space-y-6">
            <Link to="/" className="flex items-center gap-2 group cursor-pointer">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center shadow-lg shadow-emerald-500/20">
                <Smartphone className="w-6 h-6 text-white" />
              </div>
              <div className="flex flex-col">
                <span className="text-white font-bold text-lg leading-tight tracking-wide">Phone <span className="text-emerald-400">Wale</span></span>
              </div>
            </Link>
            <p className="text-slate-400 text-sm leading-relaxed">
              Idar ka sabse bharosemand mobile shop. Original phones, box packed with bill, warranty support aur express delivery. Hum sirf genuine products bechte hain.
            </p>
            <div className="flex gap-4">
              <SocialIcon icon={<Facebook size={18} />} />
              <SocialIcon icon={<Instagram size={18} />} />
              <SocialIcon icon={<Twitter size={18} />} />
              <SocialIcon icon={<Youtube size={18} />} />
            </div>
          </div>

          {/* 2. Quick Links */}
          <div>
            <h3 className="text-white font-bold text-lg mb-6">Quick Links</h3>
            <ul className="space-y-4 text-sm">
              <FooterLink text="All Smartphones" to="/mobiles" />
              <FooterLink text="About Us" to="/about" />
              <FooterLink text="Support" to="/support" />
              <FooterLink text="My Orders" to="/profile" />
              <FooterLink text="Cart" to="/cart" />
            </ul>
          </div>

          {/* 3. Customer Support - LOCAL PHONEWALE LOCATION */}
          <div>
            <h3 className="text-white font-bold text-lg mb-6">Hamara Address</h3>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                <span>Phone Wale Mobile Shop,<br/>Near Bus Stand, Main Road,<br/>Idar, Sabarkantha - 383430,<br/>Gujarat, India</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-emerald-400 shrink-0" />
                <span>+91 98765 43210</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-emerald-400 shrink-0" />
                <span>phonewale.idar@gmail.com</span>
              </li>
            </ul>
          </div>

          {/* 4. Newsletter */}
          <div>
            <h3 className="text-white font-bold text-lg mb-6">Stay Updated</h3>
            <p className="text-slate-400 text-sm mb-4">Subscribe for exclusive deals and price drops on latest launches.</p>
            <div className="relative">
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="w-full bg-slate-900 border border-slate-800 rounded-xl py-3 pl-4 pr-12 text-white focus:outline-none focus:border-emerald-500 transition-colors"
              />
              <button className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 bg-emerald-500 hover:bg-emerald-600 rounded-lg text-white transition-colors">
                <Send size={16} />
              </button>
            </div>
            <div className="mt-6">
                <p className="text-xs text-slate-500 mb-2">Secure Payments via:</p>
                <div className="flex gap-2 opacity-70 grayscale hover:grayscale-0 transition-all">
                    <div className="h-6 w-10 bg-white/10 rounded flex items-center justify-center text-[8px] font-bold">UPI</div>
                    <div className="h-6 w-10 bg-white/10 rounded flex items-center justify-center text-[8px] font-bold">VISA</div>
                    <div className="h-6 w-10 bg-white/10 rounded flex items-center justify-center text-[8px] font-bold">RuPay</div>
                    <div className="h-6 w-10 bg-white/10 rounded flex items-center justify-center text-[8px] font-bold">Master</div>
                </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-500">
          <p>© 2024 PhoneWale, Idar. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-emerald-400 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-emerald-400 transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-emerald-400 transition-colors">Return Policy</a>
          </div>
        </div>
      </div>
    </footer>
  )
}

// Helper Components
function SocialIcon({ icon }) {
  return (
    <a href="#" className="w-10 h-10 rounded-full bg-slate-900 flex items-center justify-center hover:bg-emerald-500 hover:text-white transition-all duration-300 border border-white/5">
      {icon}
    </a>
  )
}

function FooterLink({ text, to = "#" }) {
  return (
    <li>
      <Link to={to} className="flex items-center gap-2 hover:text-emerald-400 transition-colors group">
        <ArrowRight className="w-3 h-3 opacity-0 -ml-3 group-hover:opacity-100 group-hover:ml-0 transition-all duration-300 text-emerald-500" />
        {text}
      </Link>
    </li>
  )
}