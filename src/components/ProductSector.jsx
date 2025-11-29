import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { ChevronDown, ChevronLeft, ChevronRight } from 'lucide-react';
import ProductCard from '@/components/ProductCard';
import { Button } from '@/components/ui/button';

const ProductSector = ({ title, products, defaultOpen = false }) => {
  const [isOpen, setIsOpen] = useState(defaultOpen);
  const scrollRef = useRef(null);
  const { scrollXProgress } = useScroll({ container: scrollRef });
  const scaleX = useSpring(scrollXProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  const [showLeftArrow, setShowLeftArrow] = useState(false);
  const [showRightArrow, setShowRightArrow] = useState(true);

  const handleScroll = () => {
    if (scrollRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
      setShowLeftArrow(scrollLeft > 10);
      setShowRightArrow(scrollLeft < scrollWidth - clientWidth - 10);
    }
  };

  const scroll = (direction) => {
    if (scrollRef.current) {
      const scrollAmount = scrollRef.current.clientWidth * 0.8;
      scrollRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth',
      });
    }
  };

  useEffect(() => {
    const currentRef = scrollRef.current;
    if (currentRef) {
      handleScroll(); // Check on mount
      currentRef.addEventListener('scroll', handleScroll);
    }
    return () => {
      if (currentRef) {
        currentRef.removeEventListener('scroll', handleScroll);
      }
    };
  }, [isOpen]);
  
  useEffect(() => {
    // Recalculate on window resize
    window.addEventListener('resize', handleScroll);
    handleScroll(); // Initial check
    return () => window.removeEventListener('resize', handleScroll);
  }, [products]);

  const sectorVariants = {
    open: { opacity: 1, height: 'auto' },
    closed: { opacity: 0, height: 0 },
  };

  return (
    <div className="border border-slate-800 bg-slate-900/40 rounded-2xl md:rounded-3xl overflow-hidden">
      <Button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between px-4 py-4 md:px-6 md:py-6 text-lg md:text-2xl lg:text-3xl font-black text-white hover:bg-slate-800/50 transition-colors duration-300 text-left h-auto"
      >
        <span className="text-gradient glow-text">{title}</span>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.3 }}
          className="ml-2"
        >
          <ChevronDown className="w-6 h-6 md:w-8 md:h-8 text-amber-400" />
        </motion.div>
      </Button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            key="content"
            initial="closed"
            animate="open"
            exit="closed"
            variants={sectorVariants}
            transition={{ duration: 0.5, ease: [0.04, 0.62, 0.23, 0.98] }}
            className="overflow-hidden"
          >
            <div className="relative border-t border-slate-800">
              <AnimatePresence>
                {showLeftArrow && (
                  <motion.button
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={() => scroll('left')}
                    className="absolute left-0 top-1/2 -translate-y-1/2 z-20 bg-slate-900/50 backdrop-blur-sm p-2 rounded-full m-2 hover:bg-amber-500/20 text-amber-400 transition-all hidden md:block"
                  >
                    <ChevronLeft className="w-6 h-6" />
                  </motion.button>
                )}
              </AnimatePresence>
              <AnimatePresence>
                {showRightArrow && (
                  <motion.button
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={() => scroll('right')}
                    className="absolute right-0 top-1/2 -translate-y-1/2 z-20 bg-slate-900/50 backdrop-blur-sm p-2 rounded-full m-2 hover:bg-amber-500/20 text-amber-400 transition-all hidden md:block"
                  >
                    <ChevronRight className="w-6 h-6" />
                  </motion.button>
                )}
              </AnimatePresence>

              <div
                ref={scrollRef}
                className="flex items-stretch gap-3 md:gap-4 lg:gap-6 p-4 md:p-6 overflow-x-auto scroll-smooth hide-scrollbar"
              >
                {products.map((product, index) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    index={index}
                  />
                ))}
              </div>
              <motion.div
                className="h-1 bg-amber-500 origin-left"
                style={{ scaleX, position: 'absolute', bottom: 0, left: 0, right: 0 }}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ProductSector;