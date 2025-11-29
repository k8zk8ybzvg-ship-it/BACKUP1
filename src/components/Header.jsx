import React from 'react';
import { motion } from 'framer-motion';
import { ShoppingCart } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { Button } from '@/components/ui/button';

const Header = () => {
  const { itemCount, toggleCart } = useCart();

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
      className="fixed top-0 left-0 right-0 z-40 bg-slate-950/80 backdrop-blur-lg border-b border-slate-800"
    >
      <div className="container mx-auto max-w-7xl flex items-center justify-between h-20 px-4">
        <div className="flex-1 md:flex-initial"></div>
        <div className="flex-1 flex justify-center">
             <img
              src="https://horizons-cdn.hostinger.com/bd65d46f-0371-43a2-87ec-eef2d484e476/d55f5f490fa80815f6b2960ede496738.png"
              alt="Alpha Gold Logo"
              className="h-12 md:h-14"
            />
        </div>
       
        <div className="flex-1 flex justify-end">
          <Button
            onClick={toggleCart}
            variant="ghost"
            className="relative p-2 rounded-full text-amber-400 hover:bg-amber-400/10 hover:text-amber-300"
            aria-label={`Ver carrinho com ${itemCount} itens`}
          >
            <ShoppingCart className="h-6 w-6" />
            {itemCount > 0 && (
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0 }}
                className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-amber-500 text-xs font-bold text-slate-900"
              >
                {itemCount}
              </motion.span>
            )}
          </Button>
        </div>
      </div>
    </motion.header>
  );
};

export default Header;