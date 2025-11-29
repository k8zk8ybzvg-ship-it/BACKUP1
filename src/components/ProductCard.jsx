
import React from 'react';
import { motion } from 'framer-motion';
import { ShoppingCart, Sparkles, PlusCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';
import { useCart } from '@/context/CartContext.jsx';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogTrigger,
  DialogClose,
} from "@/components/ui/dialog";

const ProductCard = ({ product, index }) => {
  const { addToCart } = useCart();
  const { toast } = useToast(); // Still keeping useToast, but won't call it here directly for cart addition

  const handleAddToCart = () => {
    addToCart(product);
    // Removed the toast message for adding products.
    // A visual checkmark icon would require additional UI implementation not covered by existing components.
    // The cart sidebar visually updates, providing immediate feedback.
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.05, duration: 0.5 }}
      className="group relative flex flex-col h-full w-[160px] sm:w-[200px] md:w-[240px] flex-shrink-0"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-amber-500/20 to-yellow-500/20 rounded-2xl md:rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      
      <div className="relative bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl md:rounded-3xl p-3 md:p-4 hover:border-amber-500/50 transition-all duration-300 card-glow flex-grow flex flex-col">
        <div className="absolute top-3 right-3 md:top-4 md:right-4">
          <Sparkles className="w-4 h-4 md:w-5 md:h-5 text-amber-400 animate-pulse" />
        </div>

        <div className="aspect-square mb-3 md:mb-4 rounded-xl md:rounded-2xl overflow-hidden bg-slate-900/50 flex items-center justify-center p-2">
          <img className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-500" alt={product.name} src={product.image} />
        </div>

        <div className="space-y-2 md:space-y-3 flex-grow flex flex-col">
          <div className="flex-grow">
            <h3 className="text-sm md:text-base lg:text-xl font-bold text-white mb-1 leading-tight">{product.name}</h3>
            <p className="text-amber-400 text-xs md:text-sm font-semibold mb-2">{product.dosage}</p>
            
            <Dialog>
              <DialogTrigger asChild>
                <Button 
                  variant="link" 
                  className="text-amber-400 hover:text-amber-500 text-xs md:text-sm p-0 h-auto mb-2"
                >
                  BENEFÍCIOS
                  <PlusCircle className="ml-1 w-4 h-4" />
                </Button>
              </DialogTrigger>
              <DialogContent className="text-white bg-gradient-to-br from-slate-900 to-slate-950 border-amber-500/30">
                <DialogHeader>
                  <DialogTitle className="text-2xl font-black text-gradient glow-text">{product.name}</DialogTitle>
                </DialogHeader>
                <ul className="text-slate-300 text-sm leading-relaxed list-none space-y-2 my-4 max-h-[50vh] overflow-y-auto">
                  {product.description.split('•').filter(d => d.trim()).map((desc, i) => (
                    <li key={i} className="flex items-start">
                      <span className="text-amber-500 mr-2 mt-1">&#8226;</span>
                      <span>{desc.trim()}</span>
                    </li>
                  ))}
                </ul>
                <DialogFooter>
                  <DialogClose asChild>
                    <Button type="button" className="w-full bg-gradient-to-r from-amber-500 to-yellow-600 hover:from-amber-600 hover:to-yellow-700 text-slate-950 font-extrabold">
                      VOLTAR
                    </Button>
                  </DialogClose>
                </DialogFooter>
              </DialogContent>
            </Dialog>

          </div>

          <div className="pt-2 md:pt-3 border-t border-slate-700 mt-auto">
            <div className="flex items-center justify-between mb-2 md:mb-3">
              <div>
                <span className="text-lg md:text-xl font-black text-gradient">R$ {Number(product.price).toFixed(2)}</span>
              </div>
            </div>

            <Button onClick={handleAddToCart} className="w-full bg-gradient-to-r from-amber-500 to-yellow-600 hover:from-amber-600 hover:to-yellow-700 text-slate-950 font-extrabold py-3 rounded-lg shadow-lg hover:shadow-amber-500/50 transition-all duration-300 hover:scale-105 group/btn text-xs md:text-sm">
              <ShoppingCart className="w-4 h-4 mr-1.5 group-hover/btn:rotate-12 transition-transform" />
              ADICIONAR
            </Button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCard;
