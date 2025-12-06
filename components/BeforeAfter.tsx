import React, { useState, useRef, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { BEFORE_AFTER_IMAGES } from '../constants';

export const BeforeAfter: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [itemsToShow, setItemsToShow] = useState(1);
  const touchStartX = useRef<number | null>(null);
  const touchEndX = useRef<number | null>(null);

  // Update items to show based on screen width
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setItemsToShow(3);
      } else if (window.innerWidth >= 768) {
        setItemsToShow(2);
      } else {
        setItemsToShow(1);
      }
    };
    
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const totalItems = BEFORE_AFTER_IMAGES.length;
  const maxIndex = Math.max(0, totalItems - itemsToShow);

  const nextSlide = () => {
    setCurrentIndex(prev => Math.min(prev + 1, maxIndex));
  };

  const prevSlide = () => {
    setCurrentIndex(prev => Math.max(prev - 1, 0));
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.targetTouches[0].clientX;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.targetTouches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (!touchStartX.current || !touchEndX.current) return;
    const distance = touchStartX.current - touchEndX.current;
    const isLeftSwipe = distance > 50;
    const isRightSwipe = distance < -50;

    if (isLeftSwipe && currentIndex < maxIndex) {
      nextSlide();
    }
    if (isRightSwipe && currentIndex > 0) {
      prevSlide();
    }

    touchStartX.current = null;
    touchEndX.current = null;
  };

  // Prevent index out of bounds when resizing
  useEffect(() => {
    if (currentIndex > maxIndex) {
      setCurrentIndex(maxIndex);
    }
  }, [itemsToShow, maxIndex, currentIndex]);

  return (
    <section id="antes-depois" className="py-20 bg-gray-50 overflow-hidden">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-black text-center text-gray-900 mb-4 uppercase">
          Resultados <span className="text-brand-orange">Reais</span>
        </h2>
        <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
          Arraste para o lado e veja transformações incríveis de quem decidiu mudar de vida.
        </p>

        <div className="relative max-w-7xl mx-auto">
          {/* Navigation Buttons (Desktop) */}
          {currentIndex > 0 && (
            <button 
              onClick={prevSlide}
              className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 z-10 bg-white text-brand-orange p-3 rounded-full shadow-lg hover:bg-gray-100 hidden md:flex transition-all hover:scale-110"
              aria-label="Anterior"
            >
              <ChevronLeft size={32} />
            </button>
          )}

          {currentIndex < maxIndex && (
            <button 
              onClick={nextSlide}
              className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 z-10 bg-white text-brand-orange p-3 rounded-full shadow-lg hover:bg-gray-100 hidden md:flex transition-all hover:scale-110"
              aria-label="Próximo"
            >
              <ChevronRight size={32} />
            </button>
          )}

          {/* Carousel Track */}
          <div 
            className="overflow-hidden px-2 py-4"
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
          >
            <div 
              className="flex transition-transform duration-500 ease-out will-change-transform gap-6"
              style={{ transform: `translateX(-${currentIndex * (100 / itemsToShow)}%)` }}
            >
              {BEFORE_AFTER_IMAGES.map((src, idx) => (
                <div 
                  key={idx} 
                  className="flex-shrink-0 relative group"
                  style={{ width: `calc(${100 / itemsToShow}% - ${(24 * (itemsToShow - 1)) / itemsToShow}px)` }}
                >
                  <div className="bg-white p-2 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 h-full">
                    <div className="relative overflow-hidden rounded-xl bg-gray-200 aspect-[4/5]">
                      <img 
                        src={src} 
                        alt={`Transformação ${idx + 1}`} 
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
                      
                      {/* Badge */}
                      <div className="absolute top-3 right-3 bg-brand-orange text-white text-xs font-bold px-3 py-1 rounded-full shadow-md flex items-center gap-1">
                        <Star size={12} fill="currentColor" />
                        VERIFICADO
                      </div>
                      
                      {/* Labels Overlay */}
                      <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black/80 to-transparent p-4 pt-12 flex justify-between items-end">
                        <span className="text-white/80 text-sm font-bold uppercase tracking-wider">Antes</span>
                        <div className="h-4 w-[1px] bg-white/50"></div>
                        <span className="text-white font-bold text-sm uppercase tracking-wider">Depois</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Dots Indicators */}
          <div className="flex justify-center gap-2 mt-8">
            {Array.from({ length: totalItems - itemsToShow + 1 }).map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentIndex(idx)}
                className={`h-3 rounded-full transition-all duration-300 ${
                  currentIndex === idx 
                    ? 'w-8 bg-brand-orange' 
                    : 'w-3 bg-gray-300 hover:bg-gray-400'
                }`}
                aria-label={`Ir para slide ${idx + 1}`}
              />
            ))}
          </div>
          
        </div>
      </div>
    </section>
  );
};