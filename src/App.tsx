/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  ShieldCheck, 
  Award, 
  HeartPulse, 
  CheckCircle2, 
  Phone, 
  MessageCircle, 
  ShoppingCart, 
  Truck, 
  Star, 
  Check, 
  Info, 
  ChevronRight, 
  Sparkles, 
  MapPin, 
  User, 
  X, 
  Plus, 
  Minus, 
  ArrowRight,
  Flame,
  Activity,
  CheckSquare
} from 'lucide-react';
import bagImage from '/src/assets/images/ragini_rice_bag_1796459234605.jpg';
import grainImage from '/src/assets/images/rice_grain_macro_1796459234461.jpg';
import logoImage from '/src/assets/images/ragini_farmer_logo_1796630256790.jpg';

interface CartItem {
  id: string;
  name: string;
  weight: string;
  price: number;
  quantity: number;
  image: string;
}

export default function App() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [orderSuccess, setOrderSuccess] = useState(false);
  const [activeTab, setActiveTab] = useState<'overview' | 'benefits' | 'comparison' | 'recipes'>('overview');

  // Form state
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    address: '',
    city: '',
    pincode: '',
    notes: ''
  });

  const [feedbackData, setFeedbackData] = useState({
    name: '',
    phone: '',
    rating: 5,
    bloodSugarEffect: 'Excellent control',
    comment: ''
  });
  const [feedbackSubmitted, setFeedbackSubmitted] = useState(false);

  const products = [
    {
      id: 'ragini-1kg',
      name: 'Ragini Diabetic Fit Quality Rice',
      weight: '1 Kg Pack',
      price: 120,
      originalPrice: 150,
      badge: 'Trial Pack',
      image: bagImage,
      description: 'Ideal for trying out the amazing health benefits and superior cooking quality.'
    },
    {
      id: 'ragini-5kg',
      name: 'Ragini Diabetic Fit Quality Rice',
      weight: '5 Kg Family Pack',
      price: 550,
      originalPrice: 650,
      badge: 'Most Popular • Save ₹50',
      image: bagImage,
      description: 'Perfect for small families. Enjoy steady blood sugar control all month.'
    },
    {
      id: 'ragini-10kg',
      name: 'Ragini Diabetic Fit Quality Rice',
      weight: '10 Kg Economy Pack',
      price: 1100,
      originalPrice: 1350,
      badge: 'Best Value • Free Delivery',
      image: bagImage,
      description: 'Maximum savings for daily household consumption. 100% Unpolished.'
    }
  ];

  const giComparison = [
    { name: 'White Rice', gi: '63 - 73', status: 'High GI', color: 'bg-red-100 text-red-700 border-red-300', width: 'w-full' },
    { name: 'Brown Rice', gi: '50 - 68', status: 'Moderate GI', color: 'bg-amber-100 text-amber-700 border-amber-300', width: 'w-4/5' },
    { name: 'Wheat Roti', gi: '52 - 70', status: 'Moderate GI', color: 'bg-amber-100 text-amber-700 border-amber-300', width: 'w-4/5' },
    { name: 'Millets', gi: '40 - 70', status: 'Variable GI', color: 'bg-amber-100 text-amber-700 border-amber-300', width: 'w-3/4' },
    { name: 'Jowar Flour', gi: '62', status: 'Moderate GI', color: 'bg-amber-100 text-amber-700 border-amber-300', width: 'w-4/5' },
    { name: 'Ragini Diabetic Fit Rice', gi: '< 52', status: 'Low GI (Best)', color: 'bg-emerald-600 text-white border-emerald-700 shadow-lg scale-105', width: 'w-2/5' },
  ];

  const addToCart = (product: typeof products[0]) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, {
        id: product.id,
        name: product.name,
        weight: product.weight,
        price: product.price,
        quantity: 1,
        image: product.image
      }];
    });
    setIsCartOpen(true);
  };

  const updateQuantity = (id: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = item.quantity + delta;
        return newQty > 0 ? { ...item, quantity: newQty } : null;
      }
      return item;
    }).filter(Boolean) as CartItem[]);
  };

  const totalCartPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const totalItemsCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const handleWhatsAppOrder = () => {
    const orderText = cart.map(item => `${item.name} (${item.weight}) x ${item.quantity} = ₹${item.price * item.quantity}`).join('\n');
    const msg = `Hello! I want to order RAGINI DIABETIC FIT QUALITY RICE:\n\n${orderText}\n\nTotal: ₹${totalCartPrice}\nFree Home Delivery.\n\nMy Details:\nName: ${formData.name}\nPhone: ${formData.phone}\nAddress: ${formData.address}, ${formData.city} - ${formData.pincode}`;
    const url = `https://wa.me/918106362402?text=${encodeURIComponent(msg)}`;
    window.open(url, '_blank');
  };

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setOrderSuccess(true);
  };

  return (
    <div className="min-h-screen bg-stone-50 text-stone-800 font-sans selection:bg-emerald-500 selection:text-white">
      {/* Top Announcement Bar */}
      <div className="bg-emerald-900 text-emerald-100 text-xs sm:text-sm py-2 px-4 text-center font-medium flex items-center justify-center gap-2 sm:gap-6 flex-wrap">
        <span className="flex items-center gap-1.5"><Sparkles className="w-4 h-4 text-amber-400" /> Sugar Controlled Low GI Rice (&lt;52 GI)</span>
        <span className="hidden md:inline">•</span>
        <span className="flex items-center gap-1.5"><Truck className="w-4 h-4 text-amber-400" /> Free Home Delivery Across India</span>
        <span className="hidden md:inline">•</span>
        <span className="flex items-center gap-1.5"><Award className="w-4 h-4 text-amber-400" /> ICMR & NIN Scientist Approved</span>
      </div>

      {/* Navigation Header */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-stone-200 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img 
              src={logoImage} 
              alt="Ragini Diabetic Fit Logo" 
              className="w-12 h-12 rounded-full object-cover shadow-md border-2 border-amber-400" 
            />
            <div>
              <h1 className="text-lg sm:text-xl font-bold tracking-tight text-emerald-950 uppercase leading-none">
                Ragini <span className="text-amber-600">Diabetic Fit</span>
              </h1>
              <p className="text-xs text-stone-500 tracking-wider mt-0.5">QUALITY RICE • SUGAR CONTROLLED</p>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-8 font-medium text-sm text-stone-600">
            <a href="#products" className="hover:text-emerald-700 transition">Products & Pricing</a>
            <a href="#benefits" className="hover:text-emerald-700 transition">Health Benefits</a>
            <a href="#comparison" className="hover:text-emerald-700 transition">GI Comparison</a>
            <a href="#certifications" className="hover:text-emerald-700 transition">Certifications</a>
            <a href="#feedback" className="hover:text-emerald-700 transition">Feedback</a>
            <a href="#contact" className="hover:text-emerald-700 transition">Contact</a>
          </div>

          <div className="flex items-center gap-3">
            <a 
              href="tel:8328411038" 
              className="hidden lg:flex items-center gap-2 text-xs font-semibold bg-stone-100 hover:bg-stone-200 px-3 py-2 rounded-lg text-stone-700 transition"
            >
              <Phone className="w-4 h-4 text-emerald-700" />
              <span>8328-411038</span>
            </a>
            
            <a 
              href="https://wa.me/918106362402" 
              target="_blank" 
              rel="noreferrer"
              className="hidden sm:flex items-center gap-2 text-xs font-semibold bg-emerald-50 hover:bg-emerald-100 text-emerald-800 px-3 py-2 rounded-lg border border-emerald-200 transition"
            >
              <MessageCircle className="w-4 h-4 text-emerald-600 fill-emerald-600" />
              <span>WhatsApp Us</span>
            </a>

            <button 
              onClick={() => setIsCartOpen(true)}
              className="relative bg-emerald-800 hover:bg-emerald-900 text-white p-2.5 rounded-xl shadow-md transition flex items-center gap-2 cursor-pointer"
              aria-label="Shopping Cart"
            >
              <ShoppingCart className="w-5 h-5" />
              {totalItemsCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-amber-500 text-stone-900 font-bold text-xs w-5 h-5 rounded-full flex items-center justify-center shadow-sm">
                  {totalItemsCount}
                </span>
              )}
              <span className="hidden sm:inline font-medium text-sm pr-1">Cart</span>
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative bg-gradient-to-b from-emerald-900 via-emerald-950 to-stone-900 text-white overflow-hidden py-16 lg:py-24">
        <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#d97706_1px,transparent_1px)] [background-size:16px_16px]"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 bg-emerald-800/80 border border-emerald-600/50 rounded-full px-4 py-1.5 text-xs sm:text-sm font-medium text-amber-300 shadow-inner">
                <ShieldCheck className="w-4 h-4 text-amber-400" /> Doctors Verified & ICMR, NIN Approved
              </div>
              
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight">
                Ragini Diabetic Fit <br />
                <span className="text-amber-400 underline decoration-amber-500/40 underline-offset-8">Quality Rice</span>
              </h1>

              <p className="text-lg text-stone-300 max-w-2xl leading-relaxed">
                The ultimate sugar-controlled super fine rice with <strong className="text-white font-semibold">Low Glycemic Index (&lt;52 GI)</strong>. Packed with high fiber, high protein, essential vitamins E, D & B12 for a healthy, active lifestyle without giving up your favorite meals.
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 py-2">
                <div className="bg-white/10 backdrop-blur-xs rounded-xl p-3 border border-white/10 text-center">
                  <div className="text-amber-400 font-black text-xl">&lt; 52</div>
                  <div className="text-xs text-stone-300 mt-0.5">Glycemic Index</div>
                </div>
                <div className="bg-white/10 backdrop-blur-xs rounded-xl p-3 border border-white/10 text-center">
                  <div className="text-amber-400 font-black text-xl">100%</div>
                  <div className="text-xs text-stone-300 mt-0.5">Unpolished Rice</div>
                </div>
                <div className="bg-white/10 backdrop-blur-xs rounded-xl p-3 border border-white/10 text-center">
                  <div className="text-amber-400 font-black text-xl">High</div>
                  <div className="text-xs text-stone-300 mt-0.5">Fiber & Protein</div>
                </div>
                <div className="bg-white/10 backdrop-blur-xs rounded-xl p-3 border border-white/10 text-center">
                  <div className="text-amber-400 font-black text-xl">₹120</div>
                  <div className="text-xs text-stone-300 mt-0.5">Starts Per Kg</div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a 
                  href="#products" 
                  className="bg-amber-500 hover:bg-amber-600 text-stone-950 font-bold px-8 py-4 rounded-xl shadow-lg transition flex items-center gap-2 text-base"
                >
                  <span>Order Now & Save</span>
                  <ArrowRight className="w-5 h-5" />
                </a>
                <a 
                  href="https://wa.me/918106362402?text=Hi,%20I%20want%20to%20know%20more%20about%20Ragini%20Diabetic%20Fit%20Rice" 
                  target="_blank"
                  rel="noreferrer"
                  className="bg-emerald-800 hover:bg-emerald-700 text-white font-semibold px-6 py-4 rounded-xl border border-emerald-600 transition flex items-center gap-2 text-base"
                >
                  <MessageCircle className="w-5 h-5 text-emerald-300 fill-emerald-300" />
                  <span>Chat on WhatsApp</span>
                </a>
              </div>

              <div className="flex items-center gap-6 text-xs text-stone-400 pt-2">
                <span className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-emerald-400" /> Free Home Delivery</span>
                <span className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-emerald-400" /> COD Available</span>
                <span className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-emerald-400" /> Premium Super Fine Quality</span>
              </div>
            </div>

            <div className="lg:col-span-5 flex justify-center">
              <div className="relative w-full max-w-md">
                <div className="absolute -inset-2 bg-gradient-to-r from-amber-500 to-emerald-500 rounded-3xl blur-xl opacity-30 animate-pulse"></div>
                <div className="relative bg-white rounded-2xl shadow-2xl p-4 text-stone-800 border-4 border-amber-400/80">
                  <div className="absolute top-6 right-6 bg-amber-500 text-stone-950 font-extrabold text-xs px-3 py-1 rounded-full uppercase tracking-wider shadow-sm z-10">
                    Best for Diabetics
                  </div>
                  <img 
                    src={bagImage} 
                    alt="Ragini Diabetic Fit Quality Rice Bag" 
                    className="rounded-xl w-full h-80 object-cover shadow-inner"
                  />
                  <div className="mt-4 text-center">
                    <h3 className="font-bold text-lg text-emerald-950">Ragini Diabetic Fit Quality Rice</h3>
                    <p className="text-xs text-stone-500 mt-1">Sugar Controlled • Low GI (&lt;52) • 100% Unpolished</p>
                    <div className="mt-3 flex items-center justify-center gap-2">
                      <span className="text-2xl font-black text-emerald-800">₹550</span>
                      <span className="text-sm text-stone-400 line-through">₹650</span>
                      <span className="bg-emerald-100 text-emerald-800 text-xs font-bold px-2 py-0.5 rounded">5 Kg Pack</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Pricing & Products Section */}
      <section id="products" className="py-20 bg-stone-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-emerald-700 font-semibold text-sm uppercase tracking-widest bg-emerald-100 px-3 py-1 rounded-full">
              Choose Your Pack
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-emerald-950 mt-3">
              Pure Health & Superior Taste at Best Prices
            </h2>
            <p className="text-stone-600 mt-3 text-base">
              Select the right size for your household. All packs include <strong className="text-emerald-800">Free Home Delivery</strong> right to your doorstep.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {products.map((prod) => (
              <div 
                key={prod.id} 
                className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 border border-stone-200 overflow-hidden flex flex-col justify-between group"
              >
                <div>
                  <div className="relative h-60 overflow-hidden bg-stone-200">
                    <span className="absolute top-4 left-4 z-10 bg-emerald-800 text-amber-300 font-bold text-xs px-3 py-1.5 rounded-lg shadow-md uppercase tracking-wider">
                      {prod.badge}
                    </span>
                    <img 
                      src={prod.image} 
                      alt={prod.name} 
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                    />
                  </div>
                  
                  <div className="p-6">
                    <div className="text-xs font-bold text-emerald-700 uppercase tracking-wide">{prod.weight}</div>
                    <h3 className="text-xl font-bold text-emerald-950 mt-1">{prod.name}</h3>
                    <p className="text-sm text-stone-600 mt-2">{prod.description}</p>
                    
                    <div className="mt-6 flex items-baseline gap-3">
                      <span className="text-3xl font-black text-emerald-900">₹{prod.price}</span>
                      <span className="text-sm text-stone-400 line-through">₹{prod.originalPrice}</span>
                      <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded">Free Delivery</span>
                    </div>

                    <ul className="mt-6 space-y-2.5 text-xs text-stone-600">
                      <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-600" /> Low Glycemic Index (&lt;52)</li>
                      <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-600" /> Rich in Vitamin E, D & B12</li>
                      <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-600" /> High Fiber & Complex Carbs</li>
                      <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-600" /> Doctors Verified & ICMR Approved</li>
                    </ul>
                  </div>
                </div>

                <div className="p-6 pt-0">
                  <button 
                    onClick={() => addToCart(prod)}
                    className="w-full bg-emerald-800 hover:bg-emerald-900 text-white font-bold py-3.5 px-4 rounded-xl shadow-md transition flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <ShoppingCart className="w-4 h-4" />
                    <span>Add to Cart - ₹{prod.price}</span>
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 bg-amber-50 border border-amber-200 rounded-2xl p-6 text-center max-w-4xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-4 text-left">
              <div className="w-12 h-12 bg-amber-500 rounded-full flex items-center justify-center text-stone-950 font-bold shrink-0">
                <Truck className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-stone-900 text-lg">Need Bulk Order or Quick Phone Booking?</h4>
                <p className="text-sm text-stone-600">Call us directly at <span className="font-bold text-emerald-800">8328411038</span> or WhatsApp <span className="font-bold text-emerald-800">8106362402</span>.</p>
              </div>
            </div>
            <a 
              href="tel:8328411038"
              className="bg-stone-900 hover:bg-stone-800 text-white font-bold px-6 py-3 rounded-xl transition whitespace-nowrap shadow-sm text-sm"
            >
              Call Now: 8328411038
            </a>
          </div>

        </div>
      </section>

      {/* GI Comparison Section */}
      <section id="comparison" className="py-20 bg-white border-y border-stone-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-amber-700 font-semibold text-sm uppercase tracking-widest bg-amber-100 px-3 py-1 rounded-full">
              Glycemic Index Analysis
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-emerald-950 mt-3">
              Compare GI Values: Why Ragini Rice Stands Out
            </h2>
            <p className="text-stone-600 mt-3 text-base">
              Foods with a lower Glycemic Index (&lt;55) are digested and absorbed more slowly, causing a gradual rise in blood sugar levels. See how Ragini Rice compares.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-6 space-y-4">
              <div className="space-y-3">
                {giComparison.map((item, index) => (
                  <div key={index} className={`p-4 rounded-xl border transition-all ${item.color} flex items-center justify-between`}>
                    <div className="flex items-center gap-3">
                      <span className="font-bold text-sm sm:text-base">{item.name}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-xs uppercase font-semibold px-2.5 py-1 rounded-md bg-white/60">
                        {item.status}
                      </span>
                      <span className="font-black text-base sm:text-lg min-w-[70px] text-right">
                        GI {item.gi}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
              <p className="text-xs text-stone-500 italic text-center sm:text-left">
                * Note: Lower GI prevents sudden blood glucose spikes, making it ideal for diabetic and fitness-conscious individuals.
              </p>
            </div>

            <div className="lg:col-span-6 bg-emerald-900 text-white rounded-3xl p-8 sm:p-10 shadow-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 transform translate-x-8 -translate-y-8 w-48 h-48 bg-emerald-800 rounded-full opacity-50 blur-2xl"></div>
              <div className="relative z-10 space-y-6">
                <div className="inline-flex items-center gap-2 bg-amber-400 text-stone-950 font-bold text-xs px-3 py-1 rounded-full uppercase">
                  <Activity className="w-4 h-4" /> Breakthrough Sugar Control
                </div>
                <h3 className="text-2xl sm:text-3xl font-bold leading-snug">
                  The Science Behind Ragini Diabetic Fit Rice
                </h3>
                <p className="text-emerald-100 text-sm sm:text-base leading-relaxed">
                  Traditional white rice causes rapid insulin spikes due to a high Glycemic Index of 63–73. Ragini Diabetic Fit Rice is specially cultivated and processed to retain its natural complex carbohydrates and rich nutrients, achieving a remarkable <strong className="text-amber-300 font-bold">GI of &lt;52</strong>.
                </p>

                <div className="space-y-3 pt-2">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-semibold text-white">Complex Carbohydrates</h4>
                      <p className="text-xs text-emerald-200">Digests slowly, ensuring sustained energy and stable blood glucose.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-semibold text-white">Rich in Vitamin E, D & B12</h4>
                      <p className="text-xs text-emerald-200">Boosts immunity, nerve health, and vitality.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-semibold text-white">High Protein & Dietary Fiber</h4>
                      <p className="text-xs text-emerald-200">Improves digestion, satiety, and cardiovascular health.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Health Benefits & Features Section */}
      <section id="benefits" className="py-20 bg-stone-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-emerald-700 font-semibold text-sm uppercase tracking-widest bg-emerald-100 px-3 py-1 rounded-full">
              Nutritional Excellence
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-emerald-950 mt-3">
              Why Doctors & Scientists Recommend Ragini Rice
            </h2>
            <p className="text-stone-600 mt-3 text-base">
              Approved by ICMR, NIN (National Institute of Nutrition), and Agricultural University Scientists.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            
            <div className="bg-white p-8 rounded-2xl shadow-xs border border-stone-200 hover:shadow-lg transition group">
              <div className="w-14 h-14 bg-emerald-100 text-emerald-800 rounded-2xl flex items-center justify-center font-bold text-2xl mb-6 group-hover:bg-emerald-800 group-hover:text-white transition">
                <HeartPulse className="w-7 h-7" />
              </div>
              <h3 className="text-lg font-bold text-emerald-950">Sugar Controlled</h3>
              <p className="text-stone-600 text-sm mt-2 leading-relaxed">
                Specially formulated for diabetics. Helps manage blood sugar levels effectively with a low glycemic index (&lt;52 GI).
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-xs border border-stone-200 hover:shadow-lg transition group">
              <div className="w-14 h-14 bg-amber-100 text-amber-800 rounded-2xl flex items-center justify-center font-bold text-2xl mb-6 group-hover:bg-amber-600 group-hover:text-white transition">
                <Sparkles className="w-7 h-7" />
              </div>
              <h3 className="text-lg font-bold text-emerald-950">100% Unpolished</h3>
              <p className="text-stone-600 text-sm mt-2 leading-relaxed">
                Retains natural bran layer, essential minerals, and vital nutrients stripped away in regular polished white rice.
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-xs border border-stone-200 hover:shadow-lg transition group">
              <div className="w-14 h-14 bg-emerald-100 text-emerald-800 rounded-2xl flex items-center justify-center font-bold text-2xl mb-6 group-hover:bg-emerald-800 group-hover:text-white transition">
                <ShieldCheck className="w-7 h-7" />
              </div>
              <h3 className="text-lg font-bold text-emerald-950">Vitamins E, D & B12</h3>
              <p className="text-stone-600 text-sm mt-2 leading-relaxed">
                Enriched with key vitamins essential for bone health, neurological function, and radiant skin.
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-xs border border-stone-200 hover:shadow-lg transition group">
              <div className="w-14 h-14 bg-amber-100 text-amber-800 rounded-2xl flex items-center justify-center font-bold text-2xl mb-6 group-hover:bg-amber-600 group-hover:text-white transition">
                <Award className="w-7 h-7" />
              </div>
              <h3 className="text-lg font-bold text-emerald-950">Super Fine Cooking</h3>
              <p className="text-stone-600 text-sm mt-2 leading-relaxed">
                Unlike coarse brown rices, Ragini Rice offers excellent cooking quality, soft texture, and delicious aroma.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* Certifications & Trust Section */}
      <section id="certifications" className="py-20 bg-emerald-950 text-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-6 space-y-6">
              <span className="text-amber-400 font-semibold text-sm uppercase tracking-widest bg-emerald-900 px-3 py-1 rounded-full border border-emerald-800">
                Verified & Approved
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
                Scientifically Tested & Doctors Verified
              </h2>
              <p className="text-stone-300 text-base leading-relaxed">
                Ragini Diabetic Fit Quality Rice undergoes rigorous laboratory testing and scientific validation. Approved by leading agricultural universities, ICMR, and NIN scientists for everyday consumption by diabetic patients.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="bg-emerald-900/80 p-4 rounded-xl border border-emerald-800 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-amber-400/20 text-amber-400 flex items-center justify-center font-bold">
                    <Check className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm">ICMR & NIN Approved</h4>
                    <p className="text-xs text-stone-400">Nutritional standards met</p>
                  </div>
                </div>

                <div className="bg-emerald-900/80 p-4 rounded-xl border border-emerald-800 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-amber-400/20 text-amber-400 flex items-center justify-center font-bold">
                    <Check className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm">Agricultural University</h4>
                    <p className="text-xs text-stone-400">Scientist verified seeds</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 flex justify-center">
              <div className="bg-white text-stone-900 p-8 rounded-3xl shadow-2xl max-w-md w-full border-4 border-amber-400">
                <div className="flex items-center gap-3 mb-6">
                  <img 
                    src={logoImage} 
                    alt="Ragini Diabetic Fit Logo" 
                    className="w-12 h-12 rounded-full object-cover border-2 border-amber-400" 
                  />
                  <div>
                    <h3 className="font-bold text-lg text-emerald-950">Quality Guarantee</h3>
                    <p className="text-xs text-stone-500">100% Pure & Unpolished Rice</p>
                  </div>
                </div>

                <ul className="space-y-4 text-sm text-stone-700">
                  <li className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0" />
                    <span>Low Glycemic Index &lt;52 verified by labs</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0" />
                    <span>High Fiber, High Protein & Low Fat</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0" />
                    <span>Free Home Delivery across all pin codes</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0" />
                    <span>Direct customer support via phone & WhatsApp</span>
                  </li>
                </ul>

                <div className="mt-8 pt-6 border-t border-stone-200 flex items-center justify-between">
                  <div>
                    <div className="text-xs text-stone-500">Instant Helpline</div>
                    <a href="tel:8328411038" className="font-bold text-emerald-800 text-base">8328-411038</a>
                  </div>
                  <a 
                    href="https://wa.me/918106362402" 
                    target="_blank" 
                    rel="noreferrer"
                    className="bg-emerald-800 hover:bg-emerald-900 text-white font-bold px-4 py-2.5 rounded-xl text-xs flex items-center gap-1.5 transition"
                  >
                    <MessageCircle className="w-4 h-4 text-emerald-300 fill-emerald-300" /> WhatsApp
                  </a>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Customer Reviews Section */}
      <section className="py-20 bg-stone-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-emerald-700 font-semibold text-sm uppercase tracking-widest bg-emerald-100 px-3 py-1 rounded-full">
              Customer Testimonials
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-emerald-950 mt-3">
              Trusted by Thousands of Diabetic Families
            </h2>
            <p className="text-stone-600 mt-3 text-base">
              See what our customers say about Ragini Diabetic Fit Quality Rice.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            <div className="bg-white p-8 rounded-2xl shadow-xs border border-stone-200 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-1 text-amber-500 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-500" />
                  ))}
                </div>
                <p className="text-stone-700 text-sm italic leading-relaxed">
                  "My fasting blood sugar levels were fluctuating heavily with regular white rice. Ever since switching to Ragini Diabetic Fit Rice on my doctor's recommendation, my sugar levels are much better controlled. Plus, the cooking quality is super soft!"
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-stone-100 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-emerald-800 text-white font-bold flex items-center justify-center text-sm">
                  RV
                </div>
                <div>
                  <h4 className="font-bold text-sm text-stone-900">Ramesh V.</h4>
                  <p className="text-xs text-stone-500">Verified Buyer • Hyderabad</p>
                </div>
              </div>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-xs border border-stone-200 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-1 text-amber-500 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-500" />
                  ))}
                </div>
                <p className="text-stone-700 text-sm italic leading-relaxed">
                  "Finding a low GI rice (&lt;52) that tastes delicious was tough until we tried Ragini Rice. The 10kg pack is economical and free home delivery made it so convenient. Highly recommended for diabetic patients."
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-stone-100 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-amber-600 text-white font-bold flex items-center justify-center text-sm">
                  LS
                </div>
                <div>
                  <h4 className="font-bold text-sm text-stone-900">Dr. Lakshmi S.</h4>
                  <p className="text-xs text-stone-500">Verified Buyer • Chennai</p>
                </div>
              </div>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-xs border border-stone-200 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-1 text-amber-500 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-500" />
                  ))}
                </div>
                <p className="text-stone-700 text-sm italic leading-relaxed">
                  "Unpolished, rich in Vitamin B12 and fiber! My whole family eats Ragini Rice now. It keeps us full longer and avoids lethargy after meals. Excellent service and fast WhatsApp ordering."
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-stone-100 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-emerald-900 text-white font-bold flex items-center justify-center text-sm">
                  AN
                </div>
                <div>
                  <h4 className="font-bold text-sm text-stone-900">Anil N.</h4>
                  <p className="text-xs text-stone-500">Verified Buyer • Bengaluru</p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Customer Feedback Form Section */}
      <section id="feedback" className="py-20 bg-emerald-50 border-t border-emerald-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-emerald-700 font-semibold text-sm uppercase tracking-widest bg-emerald-100 px-3 py-1 rounded-full">
              Your Opinion Matters
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-emerald-950 mt-3">
              Share Your Feedback & Experience
            </h2>
            <p className="text-stone-600 mt-2 text-sm sm:text-base">
              Help us and other diabetic families by sharing your experience with Ragini Diabetic Fit Quality Rice.
            </p>
          </div>

          <div className="bg-white rounded-3xl shadow-xl p-8 sm:p-10 border border-emerald-200">
            {feedbackSubmitted ? (
              <div className="text-center py-12 space-y-4">
                <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-bold text-emerald-950">Thank You For Your Feedback!</h3>
                <p className="text-stone-600 text-sm max-w-md mx-auto">
                  We truly appreciate you taking the time to share your experience with Ragini Diabetic Fit Quality Rice.
                </p>
                <button 
                  onClick={() => setFeedbackSubmitted(false)}
                  className="bg-emerald-800 text-white px-6 py-2.5 rounded-xl text-sm font-bold shadow-md hover:bg-emerald-950 transition cursor-pointer"
                >
                  Submit Another Feedback
                </button>
              </div>
            ) : (
              <form onSubmit={(e) => {
                e.preventDefault();
                setFeedbackSubmitted(true);
              }} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-bold text-stone-700 uppercase mb-2">Your Name *</label>
                    <input 
                      type="text" 
                      required
                      placeholder="Enter your name"
                      value={feedbackData.name}
                      onChange={e => setFeedbackData({...feedbackData, name: e.target.value})}
                      className="w-full px-4 py-3 rounded-xl border border-stone-300 text-sm focus:outline-none focus:border-emerald-600 bg-stone-50"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-stone-700 uppercase mb-2">Phone Number *</label>
                    <input 
                      type="tel" 
                      required
                      placeholder="Enter mobile number"
                      value={feedbackData.phone}
                      onChange={e => setFeedbackData({...feedbackData, phone: e.target.value})}
                      className="w-full px-4 py-3 rounded-xl border border-stone-300 text-sm focus:outline-none focus:border-emerald-600 bg-stone-50"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-bold text-stone-700 uppercase mb-2">Overall Rating *</label>
                    <div className="flex items-center gap-2 pt-1">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          type="button"
                          key={star}
                          onClick={() => setFeedbackData({...feedbackData, rating: star})}
                          className="p-1 focus:outline-none cursor-pointer"
                        >
                          <Star className={`w-8 h-8 ${star <= feedbackData.rating ? 'text-amber-500 fill-amber-500' : 'text-stone-300'}`} />
                        </button>
                      ))}
                      <span className="ml-2 font-bold text-emerald-950 text-sm">{feedbackData.rating} / 5 Stars</span>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-stone-700 uppercase mb-2">Blood Sugar Control Experience</label>
                    <select
                      value={feedbackData.bloodSugarEffect}
                      onChange={e => setFeedbackData({...feedbackData, bloodSugarEffect: e.target.value})}
                      className="w-full px-4 py-3 rounded-xl border border-stone-300 text-sm focus:outline-none focus:border-emerald-600 bg-stone-50"
                    >
                      <option value="Excellent control">Excellent blood sugar control</option>
                      <option value="Good improvement">Good noticeable improvement</option>
                      <option value="Stable energy">Stable energy without spikes</option>
                      <option value="Great cooking & taste">Great taste & soft cooking quality</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-stone-700 uppercase mb-2">Your Detailed Review / Comments *</label>
                  <textarea 
                    required
                    rows={4}
                    placeholder="Tell us about how Ragini Diabetic Fit Rice helped you and your family..."
                    value={feedbackData.comment}
                    onChange={e => setFeedbackData({...feedbackData, comment: e.target.value})}
                    className="w-full px-4 py-3 rounded-xl border border-stone-300 text-sm focus:outline-none focus:border-emerald-600 bg-stone-50"
                  ></textarea>
                </div>

                <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
                  <button 
                    type="submit"
                    className="w-full sm:w-auto bg-emerald-800 hover:bg-emerald-900 text-white font-bold px-8 py-4 rounded-xl shadow-md transition text-sm cursor-pointer"
                  >
                    Submit Feedback
                  </button>

                  <a 
                    href={`https://wa.me/918106362402?text=${encodeURIComponent(`Customer Feedback from ${feedbackData.name}:\nRating: ${feedbackData.rating}/5\nExperience: ${feedbackData.bloodSugarEffect}\nComment: ${feedbackData.comment}`)}`}
                    target="_blank"
                    rel="noreferrer"
                    className="w-full sm:w-auto bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-300 font-bold px-6 py-4 rounded-xl transition text-sm flex items-center justify-center gap-2"
                  >
                    <MessageCircle className="w-5 h-5 fill-emerald-600 text-emerald-600" />
                    <span>Share Feedback on WhatsApp</span>
                  </a>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Contact & FAQ Section */}
      <section id="contact" className="py-20 bg-white border-t border-stone-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            
            <div className="space-y-6">
              <span className="text-emerald-700 font-semibold text-sm uppercase tracking-widest bg-emerald-100 px-3 py-1 rounded-full">
                Get In Touch
              </span>
              <h2 className="text-3xl font-extrabold text-emerald-950">
                Have Questions? Order Directly Over Phone or WhatsApp
              </h2>
              <p className="text-stone-600 text-sm leading-relaxed">
                We offer free home delivery across all locations. Reach out to our customer care team anytime for bulk orders, dealership inquiries, or dietary advice.
              </p>

              <div className="space-y-4 pt-4">
                <a 
                  href="tel:8328411038" 
                  className="flex items-center gap-4 p-4 rounded-xl bg-stone-50 hover:bg-emerald-50 border border-stone-200 transition group"
                >
                  <div className="w-12 h-12 rounded-xl bg-emerald-800 text-white flex items-center justify-center group-hover:scale-105 transition">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="text-xs text-stone-500 uppercase font-semibold">Call Phone</div>
                    <div className="text-lg font-bold text-emerald-950">8328411038</div>
                  </div>
                </a>

                <a 
                  href="https://wa.me/918106362402" 
                  target="_blank" 
                  rel="noreferrer"
                  className="flex items-center gap-4 p-4 rounded-xl bg-stone-50 hover:bg-emerald-50 border border-stone-200 transition group"
                >
                  <div className="w-12 h-12 rounded-xl bg-emerald-600 text-white flex items-center justify-center group-hover:scale-105 transition">
                    <MessageCircle className="w-6 h-6 fill-white" />
                  </div>
                  <div>
                    <div className="text-xs text-stone-500 uppercase font-semibold">WhatsApp Order</div>
                    <div className="text-lg font-bold text-emerald-950">8106362402</div>
                  </div>
                </a>

                <div className="flex items-center gap-4 p-4 rounded-xl bg-stone-50 border border-stone-200">
                  <div className="w-12 h-12 rounded-xl bg-amber-500 text-stone-950 flex items-center justify-center shrink-0">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="text-xs text-stone-500 uppercase font-semibold">Head Office Address</div>
                    <div className="text-sm font-bold text-emerald-950 mt-0.5 leading-snug">
                      H.No 7-46, RS Towers, Habsiguda, Near Metro Station, Hyderabad, Telangana
                    </div>
                  </div>
                </div>

              </div>
            </div>

            <div className="space-y-6">
              <h3 className="text-2xl font-bold text-emerald-950">Frequently Asked Questions</h3>
              
              <div className="space-y-4">
                <div className="bg-stone-50 p-5 rounded-xl border border-stone-200">
                  <h4 className="font-bold text-stone-900 flex items-center gap-2">
                    <Info className="w-4 h-4 text-emerald-700" /> Is Ragini Rice suitable for daily consumption?
                  </h4>
                  <p className="text-stone-600 text-xs sm:text-sm mt-2">
                    Yes! It is 100% unpolished, rich in fiber, protein, vitamins E, D & B12, and has a low GI (&lt;52), making it ideal for daily meals for both diabetics and non-diabetics.
                  </p>
                </div>

                <div className="bg-stone-50 p-5 rounded-xl border border-stone-200">
                  <h4 className="font-bold text-stone-900 flex items-center gap-2">
                    <Info className="w-4 h-4 text-emerald-700" /> Is home delivery really free?
                  </h4>
                  <p className="text-stone-600 text-xs sm:text-sm mt-2">
                    Yes, we provide free home delivery across all pack sizes (1Kg, 5Kg, 10Kg) with no hidden delivery charges.
                  </p>
                </div>

                <div className="bg-stone-50 p-5 rounded-xl border border-stone-200">
                  <h4 className="font-bold text-stone-900 flex items-center gap-2">
                    <Info className="w-4 h-4 text-emerald-700" /> How is it different from normal white rice?
                  </h4>
                  <p className="text-stone-600 text-xs sm:text-sm mt-2">
                    Normal white rice has a high GI (63-73) which raises blood sugar rapidly. Ragini Rice has a low GI (&lt;52), preserves the natural bran and nutrients, and digests slowly.
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-stone-900 text-stone-400 py-12 border-t border-stone-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-stone-800">
            <div className="flex items-center gap-3">
              <img 
                src={logoImage} 
                alt="Ragini Diabetic Fit Logo" 
                className="w-10 h-10 rounded-full object-cover border border-amber-400" 
              />
              <span className="text-white font-bold text-lg uppercase tracking-wider">
                Ragini <span className="text-amber-400">Diabetic Fit Rice</span>
              </span>
            </div>
            
            <div className="flex items-center gap-6 text-sm">
              <a href="#products" className="hover:text-white transition">Products</a>
              <a href="#benefits" className="hover:text-white transition">Benefits</a>
              <a href="#comparison" className="hover:text-white transition">GI Comparison</a>
              <a href="#contact" className="hover:text-white transition">Contact</a>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
            <p>© {new Date().getFullYear()} Ragini Diabetic Fit Quality Rice. All rights reserved.</p>
            <p className="text-stone-500">Doctors Verified • ICMR & NIN Scientist Approved • Free Home Delivery</p>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Quick Contact */}
      <div className="fixed bottom-6 right-6 z-30 flex flex-col gap-3">
        <a 
          href="https://wa.me/918106362402?text=Hi,%20I%20want%20to%20order%20Ragini%20Diabetic%20Fit%20Rice" 
          target="_blank" 
          rel="noreferrer"
          className="bg-emerald-600 hover:bg-emerald-700 text-white p-4 rounded-full shadow-2xl flex items-center justify-center transition transform hover:scale-110 cursor-pointer"
          aria-label="Chat on WhatsApp"
        >
          <MessageCircle className="w-7 h-7 fill-white" />
        </a>
      </div>

      {/* Slide-over Shopping Cart Modal */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden bg-black/50 backdrop-blur-xs flex justify-end">
          <div className="w-full max-w-md bg-white h-full shadow-2xl flex flex-col justify-between animate-in slide-in-from-right duration-300">
            
            {/* Cart Header */}
            <div className="p-6 border-b border-stone-200 flex items-center justify-between bg-stone-50">
              <div className="flex items-center gap-2">
                <ShoppingCart className="w-5 h-5 text-emerald-800" />
                <h3 className="font-bold text-lg text-emerald-950">Your Shopping Cart ({totalItemsCount})</h3>
              </div>
              <button 
                onClick={() => setIsCartOpen(false)}
                className="p-2 hover:bg-stone-200 rounded-full text-stone-500 transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Cart Items List */}
            <div className="p-6 overflow-y-auto flex-1 space-y-4">
              {cart.length === 0 ? (
                <div className="text-center py-16 space-y-4">
                  <div className="w-16 h-16 bg-stone-100 rounded-full flex items-center justify-center mx-auto text-stone-400">
                    <ShoppingCart className="w-8 h-8" />
                  </div>
                  <p className="text-stone-500 font-medium">Your cart is empty.</p>
                  <button 
                    onClick={() => setIsCartOpen(false)}
                    className="bg-emerald-800 text-white px-6 py-2.5 rounded-xl font-semibold text-sm shadow-sm"
                  >
                    Start Shopping
                  </button>
                </div>
              ) : (
                cart.map(item => (
                  <div key={item.id} className="flex gap-4 items-center bg-stone-50 p-4 rounded-2xl border border-stone-200">
                    <img src={item.image} alt={item.name} className="w-16 h-16 object-cover rounded-xl border border-stone-300" />
                    <div className="flex-1">
                      <h4 className="font-bold text-sm text-emerald-950">{item.name}</h4>
                      <p className="text-xs text-stone-500">{item.weight}</p>
                      <div className="font-extrabold text-emerald-900 mt-1">₹{item.price * item.quantity}</div>
                    </div>
                    <div className="flex items-center gap-2 bg-white border border-stone-300 rounded-lg p-1">
                      <button 
                        onClick={() => updateQuantity(item.id, -1)}
                        className="p-1 hover:bg-stone-100 rounded text-stone-600 transition"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="text-xs font-bold w-5 text-center">{item.quantity}</span>
                      <button 
                        onClick={() => updateQuantity(item.id, 1)}
                        className="p-1 hover:bg-stone-100 rounded text-stone-600 transition"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Cart Footer */}
            {cart.length > 0 && (
              <div className="p-6 border-t border-stone-200 bg-stone-50 space-y-4">
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between text-stone-600">
                    <span>Subtotal</span>
                    <span className="font-semibold text-stone-900">₹{totalCartPrice}</span>
                  </div>
                  <div className="flex justify-between text-stone-600">
                    <span>Home Delivery</span>
                    <span className="font-semibold text-emerald-600">FREE</span>
                  </div>
                  <div className="flex justify-between text-base font-extrabold text-emerald-950 pt-2 border-t border-stone-200">
                    <span>Total Amount</span>
                    <span>₹{totalCartPrice}</span>
                  </div>
                </div>

                <div className="space-y-2">
                  <button 
                    onClick={() => {
                      setIsCartOpen(false);
                      setIsCheckoutOpen(true);
                    }}
                    className="w-full bg-emerald-800 hover:bg-emerald-900 text-white font-bold py-3.5 rounded-xl shadow-md transition text-sm flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span>Proceed to Checkout</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>

                  <button 
                    onClick={handleWhatsAppOrder}
                    className="w-full bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-300 font-bold py-3 rounded-xl transition text-sm flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <MessageCircle className="w-4 h-4 fill-emerald-600 text-emerald-600" />
                    <span>Quick Order via WhatsApp</span>
                  </button>
                </div>
              </div>
            )}

          </div>
        </div>
      )}

      {/* Checkout Modal */}
      {isCheckoutOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl relative animate-in zoom-in-95 duration-200">
            <button 
              onClick={() => {
                setIsCheckoutOpen(false);
                setOrderSuccess(false);
              }}
              className="absolute top-6 right-6 p-2 hover:bg-stone-100 rounded-full text-stone-500 transition"
            >
              <X className="w-5 h-5" />
            </button>

            {orderSuccess ? (
              <div className="text-center py-8 space-y-6">
                <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-inner">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-2xl font-extrabold text-emerald-950">Order Placed Successfully!</h3>
                  <p className="text-stone-600 text-sm">
                    Thank you {formData.name}! Your order for Ragini Diabetic Fit Quality Rice has been received. Our team will call you at <strong className="text-stone-900">{formData.phone}</strong> to confirm delivery.
                  </p>
                </div>

                <div className="bg-stone-50 p-4 rounded-xl border border-stone-200 text-left text-xs space-y-1.5">
                  <div className="font-bold text-emerald-950">Delivery Address:</div>
                  <div className="text-stone-700">{formData.address}, {formData.city} - {formData.pincode}</div>
                  <div className="font-bold text-emerald-950 pt-2">Total Amount (Free Shipping): ₹{totalCartPrice} (Cash on Delivery)</div>
                </div>

                <div className="space-y-3 pt-2">
                  <button 
                    onClick={() => {
                      handleWhatsAppOrder();
                    }}
                    className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3.5 rounded-xl transition flex items-center justify-center gap-2 text-sm shadow-sm"
                  >
                    <MessageCircle className="w-4 h-4 fill-white" />
                    <span>Send Order Details on WhatsApp</span>
                  </button>
                  <button 
                    onClick={() => {
                      setCart([]);
                      setOrderSuccess(false);
                      setIsCheckoutOpen(false);
                    }}
                    className="w-full bg-stone-200 hover:bg-stone-300 text-stone-800 font-bold py-3 rounded-xl transition text-sm"
                  >
                    Back to Home
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleCheckoutSubmit} className="space-y-6">
                <div>
                  <span className="text-emerald-700 font-semibold text-xs uppercase tracking-widest bg-emerald-100 px-2.5 py-1 rounded-full">
                    Free Home Delivery
                  </span>
                  <h3 className="text-2xl font-extrabold text-emerald-950 mt-2">Enter Delivery Details</h3>
                  <p className="text-stone-500 text-xs mt-1">Please provide your details for doorstep delivery.</p>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-stone-700 uppercase mb-1">Full Name *</label>
                    <input 
                      type="text" 
                      required
                      placeholder="Enter your full name"
                      value={formData.name}
                      onChange={e => setFormData({...formData, name: e.target.value})}
                      className="w-full px-4 py-3 rounded-xl border border-stone-300 text-sm focus:outline-none focus:border-emerald-600 bg-stone-50"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-stone-700 uppercase mb-1">Phone Number (WhatsApp) *</label>
                    <input 
                      type="tel" 
                      required
                      placeholder="10-digit mobile number"
                      value={formData.phone}
                      onChange={e => setFormData({...formData, phone: e.target.value})}
                      className="w-full px-4 py-3 rounded-xl border border-stone-300 text-sm focus:outline-none focus:border-emerald-600 bg-stone-50"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-stone-700 uppercase mb-1">Delivery Address *</label>
                    <textarea 
                      required
                      rows={2}
                      placeholder="House No, Street Name, Area / Landmark"
                      value={formData.address}
                      onChange={e => setFormData({...formData, address: e.target.value})}
                      className="w-full px-4 py-3 rounded-xl border border-stone-300 text-sm focus:outline-none focus:border-emerald-600 bg-stone-50"
                    ></textarea>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-stone-700 uppercase mb-1">City / Town *</label>
                      <input 
                        type="text" 
                        required
                        placeholder="City"
                        value={formData.city}
                        onChange={e => setFormData({...formData, city: e.target.value})}
                        className="w-full px-4 py-3 rounded-xl border border-stone-300 text-sm focus:outline-none focus:border-emerald-600 bg-stone-50"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-stone-700 uppercase mb-1">Pincode *</label>
                      <input 
                        type="text" 
                        required
                        placeholder="Pincode"
                        value={formData.pincode}
                        onChange={e => setFormData({...formData, pincode: e.target.value})}
                        className="w-full px-4 py-3 rounded-xl border border-stone-300 text-sm focus:outline-none focus:border-emerald-600 bg-stone-50"
                      />
                    </div>
                  </div>
                </div>

                <div className="bg-emerald-50 p-4 rounded-xl border border-emerald-200 flex items-center justify-between text-sm">
                  <div>
                    <div className="font-bold text-emerald-950">Total Payable Amount</div>
                    <div className="text-xs text-stone-600">Free Home Delivery • Cash on Delivery</div>
                  </div>
                  <div className="text-xl font-extrabold text-emerald-900">₹{totalCartPrice}</div>
                </div>

                <div className="flex gap-3 pt-2">
                  <button 
                    type="submit"
                    className="flex-1 bg-emerald-800 hover:bg-emerald-900 text-white font-bold py-3.5 rounded-xl shadow-md transition text-sm cursor-pointer"
                  >
                    Confirm Order (COD)
                  </button>
                  <button 
                    type="button"
                    onClick={handleWhatsAppOrder}
                    className="bg-emerald-100 hover:bg-emerald-200 text-emerald-800 px-4 py-3.5 rounded-xl font-bold transition text-sm flex items-center gap-1.5"
                  >
                    <MessageCircle className="w-4 h-4 fill-emerald-700 text-emerald-700" />
                    <span>WhatsApp</span>
                  </button>
                </div>
              </form>
            )}

          </div>
        </div>
      )}

    </div>
  );
}
