import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProductCard from './components/ProductCard';
import StoreLocator from './components/StoreLocator';
import ChatBot from './components/ChatBot';
import AddProductModal from './components/AddProductModal';
import { PRODUCTS as INITIAL_PRODUCTS, TESTIMONIALS } from './constants';
import { Product } from './types';
import { Plus, Star, Mail, Check, Quote } from 'lucide-react';

const App: React.FC = () => {
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleAddProduct = (newProduct: Product) => {
    setProducts(prev => [newProduct, ...prev]);
  };

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail) {
      setIsSubscribed(true);
      setNewsletterEmail('');
      // In a real app, you would send this to a backend
    }
  };

  return (
    <div className="min-h-screen bg-[#0d0d0d] text-white font-sans selection:bg-racing-neon selection:text-black">
      <Navbar />
      
      <main>
        {/* Hero Slider */}
        <Hero />

        {/* Featured Products */}
        <section className="py-20 container mx-auto px-6">
          <div className="flex flex-col md:flex-row items-end justify-between mb-12 gap-6">
            <div>
              <h2 className="text-racing-neon font-display font-bold tracking-wider mb-2">NEW ARRIVALS</h2>
              <h3 className="text-4xl font-display font-black text-white uppercase italic">
                Pro Gear 2024
              </h3>
            </div>
            <div className="flex items-center gap-4">
              <button 
                onClick={() => setIsModalOpen(true)}
                className="flex items-center gap-2 bg-racing-slate border border-gray-700 hover:border-racing-neon px-6 py-3 rounded uppercase text-sm font-bold tracking-wider transition-all hover:bg-gray-800"
              >
                <Plus className="w-4 h-4 text-racing-neon" />
                List Your Gear
              </button>
              <button className="hidden md:block text-gray-400 hover:text-white uppercase text-sm font-bold tracking-widest border-b border-racing-red pb-1">
                View Collection
              </button>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {products.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>

        {/* Testimonials Section */}
        <section className="py-20 bg-racing-slate border-t border-gray-800 relative overflow-hidden">
          {/* Background decoration */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-racing-red/5 rounded-full blur-[100px] pointer-events-none"></div>
          
          <div className="container mx-auto px-6 relative z-10">
            <div className="text-center mb-16">
              <h2 className="text-racing-neon font-display font-bold tracking-wider mb-2">TRACK RECORD</h2>
              <h3 className="text-4xl font-display font-black text-white uppercase italic">
                Trusted By Pros
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {TESTIMONIALS.map((testimonial) => (
                <div key={testimonial.id} className="bg-black/40 border border-gray-800 p-8 rounded-xl relative hover:border-racing-neon/50 transition-colors">
                  <Quote className="absolute top-6 right-6 text-gray-700 w-8 h-8 opacity-50" />
                  
                  <div className="flex items-center gap-4 mb-6">
                    <img 
                      src={testimonial.image} 
                      alt={testimonial.name} 
                      className="w-14 h-14 rounded-full border-2 border-racing-red object-cover"
                    />
                    <div>
                      <h4 className="font-bold text-white font-display">{testimonial.name}</h4>
                      <span className="text-xs text-racing-neon uppercase tracking-wider">{testimonial.role}</span>
                    </div>
                  </div>

                  <div className="flex gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                    ))}
                  </div>

                  <p className="text-gray-400 text-sm leading-relaxed italic">
                    "{testimonial.comment}"
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Store Locator / Grounding Section */}
        <section className="py-20 bg-racing-carbon relative border-y border-gray-800">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10"></div>
          <div className="container mx-auto px-6 relative z-10">
             <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <div>
                   <h2 className="text-4xl font-display font-black text-white mb-6 italic uppercase">
                     Global Circuit Access
                   </h2>
                   <p className="text-gray-400 text-lg mb-8">
                     Whether you need emergency parts at the Nürburgring or looking for the nearest FIA certified homologation center, our AI-powered satellite system has you covered.
                   </p>
                   
                   <div className="flex gap-8 mb-10 border-b border-gray-800 pb-8">
                      <div className="text-center">
                        <span className="block text-3xl font-bold text-racing-red">50+</span>
                        <span className="text-xs text-gray-500 uppercase tracking-widest">Countries</span>
                      </div>
                      <div className="w-px bg-gray-700 h-12"></div>
                      <div className="text-center">
                        <span className="block text-3xl font-bold text-racing-red">24/7</span>
                        <span className="text-xs text-gray-500 uppercase tracking-widest">Support</span>
                      </div>
                   </div>

                   {/* Newsletter Signup */}
                   <div className="bg-gray-900/50 p-6 rounded-lg border border-gray-800">
                     <div className="flex items-center gap-3 mb-4">
                       <Mail className="text-racing-neon w-5 h-5" />
                       <h3 className="font-bold text-white uppercase tracking-wider text-sm">Stay on the Grid</h3>
                     </div>
                     <p className="text-gray-400 text-xs mb-4">
                       Register your email to receive race day notifications, exclusive drops, and track alerts.
                     </p>
                     
                     {isSubscribed ? (
                       <div className="flex items-center gap-2 text-green-500 bg-green-500/10 p-3 rounded border border-green-500/20">
                         <Check className="w-5 h-5" />
                         <span className="font-bold text-sm">You are registered!</span>
                       </div>
                     ) : (
                       <form onSubmit={handleSubscribe} className="flex gap-2">
                         <input 
                           type="email" 
                           required
                           placeholder="Enter your email" 
                           value={newsletterEmail}
                           onChange={(e) => setNewsletterEmail(e.target.value)}
                           className="flex-1 bg-black border border-gray-700 rounded px-4 py-2 text-sm text-white focus:border-racing-neon focus:outline-none"
                         />
                         <button 
                           type="submit"
                           className="bg-racing-neon hover:bg-cyan-400 text-black font-bold px-4 py-2 rounded text-sm uppercase tracking-wide transition-colors"
                         >
                           Join
                         </button>
                       </form>
                     )}
                   </div>
                </div>
                <StoreLocator />
             </div>
          </div>
        </section>
      </main>

      <footer className="bg-black py-12 border-t border-gray-800">
        <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-racing-red skew-x-[-10deg]" />
            <span className="text-xl font-display font-bold text-white">APEX<span className="text-racing-red">VELOCITY</span></span>
          </div>
          <div className="text-gray-500 text-sm">
            © 2024 Apex Velocity Gear. Built for speed.
          </div>
        </div>
      </footer>

      {/* Floating AI Chat */}
      <ChatBot />

      {/* Add Product Modal */}
      <AddProductModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onAddProduct={handleAddProduct}
      />
    </div>
  );
};

export default App;