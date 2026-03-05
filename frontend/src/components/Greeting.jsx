'use client';

import { Sparkles } from 'lucide-react';

export default function Greeting() {
  return (
    <section className="relative py-24 px-4 sm:px-6 lg:px-8 overflow-hidden bg-gradient-to-b from-slate-800 to-slate-900">
      {/* Animated Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
        <div className="absolute top-10 left-20 w-64 h-64 bg-emerald-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-pulse" />
        <div className="absolute bottom-10 right-20 w-64 h-64 bg-emerald-400 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animation-delay-2000" />
      </div>

      <div className="max-w-4xl mx-auto relative z-10 text-center">
        {/* Badge */}
        <div className="inline-block mb-6">
          <div className="bg-gradient-to-r from-emerald-500/20 to-emerald-600/20 border-2 border-emerald-400/50 rounded-xl px-6 py-3 shadow-lg">
            <span className="text-emerald-400 font-bold text-sm">
              Special Offer
            </span>
          </div>
        </div>

        {/* Main Message */}
        <h2 className="text-5xl sm:text-6xl lg:text-7xl font-black text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-emerald-300 to-emerald-200 mb-6 leading-tight">
          Get Your Perfect Phone Today
        </h2>

        {/* Subheading */}
        <p className="text-xl sm:text-2xl text-slate-300 mb-8 max-w-3xl mx-auto leading-relaxed">
          Explore our exclusive collection of premium smartphones with unbeatable prices. 
          <span className="block mt-2 text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-emerald-300 font-bold">
            Limited time offer - Save up to 40%
          </span>
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <button className="bg-gradient-to-r from-emerald-400 to-emerald-600 text-slate-900 px-8 py-4 rounded-xl font-bold text-lg hover:shadow-emerald-500/40 hover:shadow-2xl hover:scale-105 transition-all duration-300 shadow-lg shadow-emerald-500/20 flex items-center gap-2 group">
            <Sparkles size={20} />
            Shop Now
          </button>
          <button className="border-2 border-emerald-400/50 text-emerald-400 px-8 py-4 rounded-xl font-bold text-lg hover:bg-emerald-500/10 transition-all duration-300 hover:border-emerald-400">
            Learn More
          </button>
        </div>

        {/* Stats Section */}
        <div className="mt-16 grid grid-cols-3 gap-8 max-w-2xl mx-auto">
          <div className="backdrop-blur-xl bg-slate-700/40 border border-emerald-500/20 rounded-xl p-6 shadow-lg hover:shadow-emerald-500/10 transition-all duration-300">
            <p className="text-3xl font-bold text-emerald-400 mb-2">10K+</p>
            <p className="text-sm text-slate-400">Happy Customers</p>
          </div>
          <div className="backdrop-blur-xl bg-slate-700/40 border border-emerald-500/20 rounded-xl p-6 shadow-lg hover:shadow-emerald-500/10 transition-all duration-300">
            <p className="text-3xl font-bold text-emerald-400 mb-2">500+</p>
            <p className="text-sm text-slate-400">Product Range</p>
          </div>
          <div className="backdrop-blur-xl bg-slate-700/40 border border-emerald-500/20 rounded-xl p-6 shadow-lg hover:shadow-emerald-500/10 transition-all duration-300">
            <p className="text-3xl font-bold text-emerald-400 mb-2">24/7</p>
            <p className="text-sm text-slate-400">Customer Support</p>
          </div>
        </div>
      </div>
    </section>
  );
}
