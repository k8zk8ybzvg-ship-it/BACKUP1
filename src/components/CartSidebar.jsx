import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '@/context/CartContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { X, ShoppingBag, Plus, Minus, Trash2, Tags, ArrowRight } from 'lucide-react';
import { useToast } from '@/components/ui/use-toast';
import { cn } from '@/lib/utils';

const CartSidebar = () => {
  const { cart, isCartOpen, toggleCart, updateQuantity, removeFromCart, itemCount, cartTotal, coupon, applyCoupon, removeCoupon, appliedCoupon, couponDiscount, finalTotal } = useCart();
  const { toast } = useToast();
  const [couponInput, setCouponInput] = useState('');

  const formatCurrency = (value) => value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

  const handleCheckout = () => {
    toggleCart();
    const orderSection = document.getElementById('comprar');
    if (orderSection) {
      orderSection.scrollIntoView({ behavior: 'smooth' });
    } else {
      toast({
        title: "Erro",
        description: "Seção de compra não encontrada.",
        variant: "destructive",
      });
    }
  };

  const handleRemove = (id, name) => {
    removeFromCart(id);
    toast({
      title: "Item Removido",
      description: `${name} foi removido do seu carrinho.`,
      variant: "destructive",
    });
  }

  const handleApplyCoupon = () => {
    if(!couponInput) return;
    applyCoupon(couponInput);
    setCouponInput('');
  }

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={toggleCart}
            className="fixed inset-0 bg-black/60 z-50"
            aria-hidden="true"
          />
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            className="fixed top-0 right-0 h-full w-full max-w-md bg-gradient-to-b from-slate-900 to-slate-950 z-50 flex flex-col shadow-2xl shadow-black"
            role="dialog"
            aria-modal="true"
            aria-labelledby="cart-heading"
          >
            <div className="flex items-center justify-between p-4 border-b border-slate-800">
              <h2 id="cart-heading" className="text-xl font-bold text-gradient glow-text flex items-center gap-2">
                <ShoppingBag /> Seu Pedido
              </h2>
              <Button variant="ghost" size="icon" onClick={toggleCart} aria-label="Fechar carrinho">
                <X className="h-6 w-6 text-slate-400" />
              </Button>
            </div>

            <div className="flex-grow overflow-y-auto p-4 space-y-4">
              {cart.length === 0 ? (
                <div className="text-center text-slate-400 h-full flex flex-col justify-center items-center">
                  <ShoppingBag className="w-16 h-16 mb-4 text-slate-600" />
                  <p className="font-semibold text-lg">Seu carrinho está vazio.</p>
                  <p className="text-sm">Adicione produtos para vê-los aqui.</p>
                </div>
              ) : (
                cart.map(item => (
                  <motion.div
                    layout
                    key={item.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: -50 }}
                    className="flex gap-4 items-center bg-slate-800/50 p-3 rounded-lg border border-slate-700"
                  >
                    <img src={item.image} alt={item.name} className="w-20 h-20 object-contain rounded-md bg-slate-900" />
                    <div className="flex-grow">
                      <p className="font-semibold text-white">{item.name}</p>
                      <p className="text-sm text-slate-400">{formatCurrency(item.price)}</p>
                      <div className="flex items-center gap-2 mt-2">
                        <Button size="icon" variant="outline" className="h-7 w-7 bg-slate-700 border-slate-600" onClick={() => updateQuantity(item.id, item.quantity - 1)}>
                          <Minus className="h-4 w-4" />
                        </Button>
                        <span className="font-bold w-6 text-center">{item.quantity}</span>
                        <Button size="icon" variant="outline" className="h-7 w-7 bg-slate-700 border-slate-600" onClick={() => updateQuantity(item.id, item.quantity + 1)}>
                          <Plus className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                    <div className="flex flex-col items-end justify-between h-full">
                       <p className="font-bold text-amber-400 text-lg">{formatCurrency(item.price * item.quantity)}</p>
                       <Button variant="ghost" size="icon" className="text-slate-500 hover:text-red-500" onClick={() => handleRemove(item.id, item.name)}>
                         <Trash2 className="h-4 w-4" />
                       </Button>
                    </div>
                  </motion.div>
                ))
              )}
            </div>

            {cart.length > 0 && (
              <div className="p-4 border-t border-slate-800 space-y-4 bg-slate-900">
                <div className="space-y-2">
                    <div className="flex justify-between font-bold">
                        <span className="text-slate-300">Subtotal</span>
                        <span className="text-white">{formatCurrency(cartTotal)}</span>
                    </div>
                    <AnimatePresence>
                    {appliedCoupon && (
                        <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="flex justify-between text-green-400 font-bold"
                        >
                        <span>Desconto ({appliedCoupon.code})</span>
                        <span>- {formatCurrency(couponDiscount)}</span>
                        </motion.div>
                    )}
                    </AnimatePresence>
                </div>

                <div className={cn("space-y-2", appliedCoupon && 'hidden')}>
                    <label htmlFor="coupon-sidebar" className="flex items-center gap-2 text-sm font-semibold text-slate-300"><Tags className="w-4 h-4 text-amber-400"/> Aplicar Cupom de Atleta</label>
                    <div className="flex gap-2">
                        <Input id="coupon-sidebar" value={couponInput} onChange={e => setCouponInput(e.target.value)} placeholder="Ex: ALPHA5" className="bg-slate-800 border-slate-700 h-10"/>
                        <Button onClick={handleApplyCoupon} size="icon" className="bg-amber-500 hover:bg-amber-600 h-10 w-10 shrink-0"><ArrowRight className="h-5 w-5"/></Button>
                    </div>
                </div>

                <AnimatePresence>
                {appliedCoupon && (
                    <motion.div 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="flex items-center justify-between p-2 bg-green-500/10 border border-green-500/20 rounded-lg"
                    >
                        <div className="flex items-center gap-2">
                            <Tags className="w-5 h-5 text-green-400" />
                            <p className="font-semibold text-green-400">Cupom "{appliedCoupon.code}" aplicado!</p>
                        </div>
                        <Button onClick={removeCoupon} variant="ghost" size="icon" className="h-7 w-7 text-slate-400 hover:text-white">
                            <X className="h-4 w-4" />
                        </Button>
                    </motion.div>
                )}
                </AnimatePresence>

                <div className="flex justify-between font-bold text-xl pt-2 border-t border-slate-700">
                  <span className="text-slate-300">Total</span>
                  <span className="text-amber-400">{formatCurrency(finalTotal)}</span>
                </div>
                <Button onClick={handleCheckout} className="w-full bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold py-4 text-lg">
                  Finalizar Compra ({itemCount} {itemCount > 1 ? 'itens' : 'item'})
                </Button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default CartSidebar;