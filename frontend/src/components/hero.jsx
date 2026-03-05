import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { ChevronLeft, ChevronRight, Sparkles, IndianRupee, CreditCard, Smartphone, ArrowRight } from "lucide-react";

const slides = [
  {
    id: 1,
    title: "iPhone 15 Pro Max",
    subtitle: "Titanium. So strong. So light. So Pro.",
    price: "1,48,900",
    originalPrice: "1,59,900",
    badge: "Deal of the Day",
    specs: ["A17 Pro", "48MP Main", "Titanium"],
    image: "/phones/iphone-15-pro-max.png",
    gradient: "from-blue-500/20 to-purple-500/20",
    accent: "text-blue-400"
  },
  {
    id: 2,
    title: "Samsung S24 Ultra",
    subtitle: "The ultimate Galaxy AI experience is here.",
    price: "1,29,999",
    originalPrice: "1,44,999",
    badge: "Best Seller",
    specs: ["Snapdragon 8 Gen 3", "200MP", "Galaxy AI"],
    image: "/phones/samsung-s24-ultra.png",
    gradient: "from-amber-500/20 to-yellow-500/20",
    accent: "text-amber-400"
  },
  {
    id: 3,
    title: "Google Pixel 8 Pro",
    subtitle: "The best of Google. Powered by AI.",
    price: "98,999",
    originalPrice: "1,06,999",
    badge: "Editor's Choice",
    specs: ["Tensor G3", "Best Camera", "7 Years Updates"],
    image: "/phones/google-pixel-8-pro.png",
    gradient: "from-emerald-500/20 to-teal-500/20",
    accent: "text-emerald-400"
  },
];

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const changeSlide = (newIndex) => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentSlide(newIndex);
    setTimeout(() => setIsAnimating(false), 700);
  };

  const nextSlide = () => {
    changeSlide((currentSlide + 1) % slides.length);
  };

  const prevSlide = () => {
    changeSlide((currentSlide - 1 + slides.length) % slides.length);
  };

  useEffect(() => {
    const timer = setInterval(nextSlide, 6000);
    return () => clearInterval(timer);
  }, [currentSlide]);

  const slide = slides[currentSlide];

  return (
    <section className="relative bg-slate-950 min-h-[90vh] lg:h-screen flex items-center overflow-hidden pt-24 lg:pt-20 pb-12 lg:pb-0">
      
      {/* Background Ambience */}
      <div className="absolute inset-0 transition-colors duration-1000 ease-in-out">
        <div className={`absolute top-0 left-0 w-full h-full bg-gradient-to-br ${slide.gradient} opacity-20 blur-[100px] transition-all duration-1000`} />
        <div className="absolute inset-0 opacity-20 brightness-100 contrast-150 bg-repeat mix-blend-overlay" style={{ backgroundImage: `url("https://grainy-gradients.vercel.app/noise.svg")` }}></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="relative">
          
          <div className="relative min-h-[600px] lg:h-[650px]">
            {slides.map((s, index) => (
              <div
                key={s.id}
                className={`absolute inset-0 transition-all duration-700 ease-[cubic-bezier(0.4,0,0.2,1)] ${
                  index === currentSlide
                    ? "opacity-100 translate-x-0 scale-100 pointer-events-auto z-20"
                    : "opacity-0 translate-x-12 scale-95 pointer-events-none z-10"
                }`}
              >
                <div className="h-full flex flex-col-reverse lg:flex-row items-center justify-center lg:justify-between gap-8 lg:gap-16">
                  
                  {/* Text Content */}
                  <div className="flex-1 text-center lg:text-left space-y-5 lg:space-y-8 max-w-2xl w-full pb-16 lg:pb-0">
                    
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-white/5 border border-white/10 rounded-full backdrop-blur-md">
                      <Sparkles className={`w-4 h-4 ${s.accent}`} />
                      <span className="text-white text-[10px] lg:text-xs font-bold tracking-wider uppercase">
                        {s.badge}
                      </span>
                    </div>

                    <div className="space-y-3 lg:space-y-4">
                      <h1 className="text-3xl sm:text-5xl lg:text-7xl font-bold text-white leading-tight tracking-tight">
                        {s.title}
                      </h1>
                      <p className="text-slate-400 text-base sm:text-xl lg:text-2xl font-light leading-relaxed max-w-xl mx-auto lg:mx-0">
                        {s.subtitle}
                      </p>
                    </div>

                    {/* Specs */}
                    <div className="flex flex-wrap gap-2 justify-center lg:justify-start">
                        {s.specs.map((spec, i) => (
                            <span key={i} className="px-2 lg:px-3 py-1 text-[10px] lg:text-xs font-medium text-slate-300 bg-slate-800/50 border border-slate-700 rounded-lg">
                                {spec}
                            </span>
                        ))}
                    </div>

                    {/* Price */}
                    <div className="flex flex-col items-center lg:items-start gap-1">
                      <div className="flex items-baseline gap-3">
                        <span className={`text-3xl lg:text-5xl font-bold ${s.accent} flex items-center`}>
                          <IndianRupee className="w-6 h-6 lg:w-10 lg:h-10 stroke-[2.5]" />
                          {s.price}
                        </span>
                        <span className="text-slate-500 text-sm lg:text-lg line-through decoration-slate-500/50 decoration-2">
                          ₹{s.originalPrice}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 text-[10px] lg:text-xs text-emerald-400 font-medium bg-emerald-500/10 px-2 py-1 rounded">
                        <CreditCard className="w-3 h-3" />
                        No Cost EMI from ₹{(parseInt(s.price.replace(/,/g, '')) / 12).toFixed(0)}/mo
                      </div>
                    </div>

                    {/* Buttons */}
                    <div className="flex flex-col sm:flex-row gap-3 pt-2 w-full lg:w-auto px-4 lg:px-0">
                      <Link to={`/mobiles`} className="group relative px-6 lg:px-8 py-3.5 lg:py-4 bg-white text-slate-950 rounded-2xl font-bold text-sm lg:text-base hover:bg-emerald-400 transition-all duration-300 shadow-[0_0_20px_rgba(255,255,255,0.3)] w-full sm:w-auto flex items-center justify-center">
                        <span className="relative z-10 flex items-center justify-center gap-2">
                          Buy Now <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform"/>
                        </span>
                      </Link>
                      <Link to={`/mobiles`} className="px-6 lg:px-8 py-3.5 lg:py-4 bg-white/5 backdrop-blur-md border border-white/10 text-white rounded-2xl font-semibold text-sm lg:text-base hover:bg-white/10 transition-all duration-300 w-full sm:w-auto flex items-center justify-center">
                        View All Phones
                      </Link>
                    </div>
                  </div>

                  {/* Image */}
                  <div className="flex-1 relative group w-full max-w-[280px] sm:max-w-md lg:max-w-xl mx-auto lg:mx-0">
                    <div className={`absolute inset-0 bg-gradient-to-tr ${s.gradient} rounded-full blur-[60px] lg:blur-[80px] opacity-40 group-hover:opacity-60 transition-opacity duration-700`} />
                    <div className="relative aspect-[4/5] lg:aspect-square rounded-[2rem] lg:rounded-[2.5rem] overflow-hidden border border-white/10 shadow-2xl bg-slate-900/40 backdrop-blur-sm transform group-hover:scale-[1.02] transition-transform duration-500">
                      <img src={s.image} alt={s.title} className="w-full h-full object-contain p-6 transition-transform duration-700 group-hover:scale-110" />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-60" />
                      
                      <div className="absolute bottom-4 left-4 right-4 lg:bottom-6 lg:left-6 lg:right-6 bg-white/10 backdrop-blur-md border border-white/10 p-3 lg:p-4 rounded-xl lg:rounded-2xl flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <div className="p-1.5 lg:p-2 bg-emerald-500 rounded-lg lg:rounded-xl text-white">
                                <Smartphone className="w-4 h-4 lg:w-5 lg:h-5" />
                            </div>
                            <div>
                                <p className="text-white text-xs lg:text-sm font-bold">In Stock</p>
                                <p className="text-emerald-400 text-[10px] lg:text-xs">Fast Delivery</p>
                            </div>
                          </div>
                          <div className="text-right hidden sm:block">
                             <p className="text-slate-300 text-[10px] uppercase tracking-wider">Rating</p>
                             <div className="flex text-amber-400 text-sm">★★★★★</div>
                          </div>
                      </div>
                    </div>
                  </div>

                </div>
              </div>
            ))}
          </div>

          {/* Controls */}
          <div className="absolute -bottom-32 lg:bottom-10 lg:left-96 w-full flex flex-col-reverse lg:flex-row justify-center lg:justify-start lg:gap-8 items-center pointer-events-none z-30 pb-4 lg:pb-0">
             <div className="flex gap-2 lg:gap-3 pointer-events-auto mt-4 lg:mt-0">
                {slides.map((_, index) => (
                <button
                    key={index}
                    onClick={() => changeSlide(index)}
                    className={`h-1.5 rounded-full transition-all duration-500 ${
                    index === currentSlide ? "w-8 lg:w-12 bg-white shadow-[0_0_10px_white]" : "w-2 bg-slate-600 hover:bg-slate-500"
                    }`}
                />
                ))}
            </div>
            <div className="flex gap-4 pointer-events-auto lg:ml-0">
                <button onClick={prevSlide} className="p-2 lg:p-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-full text-white transition-all active:scale-95 backdrop-blur-sm">
                    <ChevronLeft className="w-5 h-5 lg:w-6 lg:h-6" />
                </button>
                <button onClick={nextSlide} className="p-2 lg:p-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-full text-white transition-all active:scale-95 backdrop-blur-sm">
                    <ChevronRight className="w-5 h-5 lg:w-6 lg:h-6" />
                </button>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}