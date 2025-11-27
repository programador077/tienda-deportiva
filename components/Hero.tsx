import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay, EffectFade } from 'swiper/modules';
import { HERO_SLIDES } from '../constants';
import { ChevronRight } from 'lucide-react';

// Swiper styles should be loaded via CDN in index.html for this environment, 
// but we import the modules here to use them.

const Hero: React.FC = () => {
  return (
    <section className="relative h-[600px] w-full bg-racing-carbon overflow-hidden">
      <Swiper
        modules={[Navigation, Pagination, Autoplay, EffectFade]}
        spaceBetween={0}
        slidesPerView={1}
        effect="fade"
        navigation
        pagination={{ clickable: true }}
        autoplay={{ delay: 5000, disableOnInteraction: false }}
        className="h-full w-full"
      >
        {HERO_SLIDES.map((slide) => (
          <SwiperSlide key={slide.id} className="relative h-full w-full">
            {/* Background Image with Overlay */}
            <div 
              className="absolute inset-0 bg-cover bg-center"
              style={{ backgroundImage: `url(${slide.image})` }}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-transparent" />
            </div>

            {/* Content */}
            <div className="relative z-10 container mx-auto h-full flex flex-col justify-center px-6 md:px-12">
              <h2 className="text-racing-neon font-display font-bold tracking-wider mb-2 animate-fadeIn">
                {slide.title}
              </h2>
              <h1 className="text-4xl md:text-7xl font-display font-black text-white mb-6 max-w-2xl uppercase italic leading-tight">
                {slide.subtitle}
              </h1>
              <button className="group w-fit flex items-center gap-2 bg-racing-red hover:bg-red-600 text-white px-8 py-4 font-bold uppercase tracking-widest transition-all skew-x-[-10deg]">
                <span className="skew-x-[10deg]">{slide.cta}</span>
                <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform skew-x-[10deg]" />
              </button>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
};

export default Hero;