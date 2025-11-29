import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const OrderPreview = ({ cart, cartTotal, shippingInfo, couponDiscount, insuranceCost, totalAmount, isFreeShipping }) => {

  const formatCurrency = (value) => {
    return value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  };
  
  const getShippingDisplay = () => {
      if (!shippingInfo) {
          return <span>A calcular</span>;
      }
      if (isFreeShipping) {
          return <span className="text-green-400">Grátis</span>;
      }
      if (shippingInfo.method === 'motoboy') {
          return <span className="text-sm text-amber-300">Valor a combinar</span>;
      }
      return <span>{formatCurrency(shippingInfo.price)}</span>;
  };

  return (
    <div className="text-white space-y-4">
      <div className="max-h-[300px] overflow-y-auto pr-2 space-y-3">
        <AnimatePresence>
          {cart.map(item => (
            <motion.div 
              key={item.id} 
              layout
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="flex justify-between items-center border-b border-slate-800 pb-3"
            >
              <div>
                <p className="font-semibold text-sm leading-tight">{item.name}</p>
                <p className="text-xs text-slate-400">
                  {item.quantity} x {formatCurrency(item.price)}
                </p>
              </div>
              <p className="font-bold text-base">{formatCurrency(item.price * item.quantity)}</p>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      <div className="border-t border-slate-700 pt-4 space-y-2 text-sm">
        <div className="flex justify-between text-slate-300">
          <span>Subtotal</span>
          <span>{formatCurrency(cartTotal)}</span>
        </div>
        
        <AnimatePresence>
        {couponDiscount > 0 && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex justify-between text-green-400"
            >
                <span>Desconto do Cupom</span>
                <span>- {formatCurrency(couponDiscount)}</span>
            </motion.div>
        )}
        </AnimatePresence>
        
        <div className="flex justify-between text-slate-300 items-center">
          <span className='capitalize'>{shippingInfo?.method || 'Frete'}</span>
          {getShippingDisplay()}
        </div>

        <AnimatePresence>
        {insuranceCost > 0 && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex justify-between text-slate-300"
          >
              <span>Seguro (20%)</span>
              <span>+ {formatCurrency(insuranceCost)}</span>
          </motion.div>
        )}
        </AnimatePresence>
        
        <div className="flex justify-between text-xl md:text-2xl font-bold text-amber-400 pt-4 border-t border-slate-700 mt-4">
          <span>Total</span>
          <span>{formatCurrency(totalAmount)}</span>
        </div>
      </div>
    </div>
  );
};

export default OrderPreview;