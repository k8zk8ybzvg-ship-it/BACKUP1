import React, { createContext, useState, useEffect, useMemo, useContext } from 'react';
import { useToast } from '@/components/ui/use-toast';

const VALID_COUPONS = {
  BLACKALPHA: { discount: 0.05, type: 'percentage' },
  FERAALPHA: { discount: 0.10, type: 'percentage' },
  FREESHIP: { discount: 0, type: 'shipping' },
  EDU5: { discount: 0.05, type: 'percentage' },
  BRITO5: { discount: 0.05, type: 'percentage' },
  RODRIGO5: { discount: 0.05, type: 'percentage' },
  JULIO5: { discount: 0.05, type: 'percentage' },
  ALPHA5: { discount: 0.05, type: 'percentage' },
  DAVI5: { discount: 0.05, type: 'percentage' },
  JOÃO5: { discount: 0.05, type: 'percentage' },
  TROVÃO5: { discount: 0.05, type_pt: 'percentage' },
  JÚLIA5: { discount: 0.05, type: 'percentage' },
  HUGO5: { discount: 0.05, type: 'percentage' },
  SPENCER5: { discount: 0.05, type: 'percentage' },
  FELIX5: { discount: 0.05, type: 'percentage' },
  DUQUE5: { discount: 0.05, type: 'percentage' },
  ÂNGELO5: { discount: 0.05, type: 'percentage' },
  TRICTA5: { discount: 0.05, type: 'percentage' },
  GREGORIO5: { discount: 0.05, type: 'percentage' },
  PUPEE5: { discount: 0.05, type: 'percentage' },
  MATHEUS5: { discount: 0.05, type: 'percentage' },
  GILBERTO5: { discount: 0.05, type: 'percentage' },
  DYDAX5: { discount: 0.05, type: 'percentage' },
  GABRIEL5: { discount: 0.05, type: 'percentage' },
  MOTA5: { discount: 0.05, type: 'percentage' },
  KAIQUE5: { discount: 0.05, type: 'percentage' },
  DON5: { discount: 0.05, type: 'percentage' },
  DIAS5: { discount: 0.05, type: 'percentage' },
  VALQUIRIA5: { discount: 0.05, type: 'percentage' },
  LAERTE5: { discount: 0.05, type: 'percentage' },
  UELITON5: { discount: 0.05, type: 'percentage' },
  KAKA5: { discount: 0.05, type: 'percentage' },
  RAFA5: { discount: 0.05, type: 'percentage' },
  FLÁVIA5: { discount: 0.05, type: 'percentage' },
  MELQUIADES5: { discount: 0.05, type: 'percentage' },
  RESENDE5: { discount: 0.05, type: 'percentage' },
  PALACINI5: { discount: 0.05, type: 'percentage' },
  ARIGO5: { discount: 0.05, type: 'percentage' },
  ITALO5: { discount: 0.05, type: 'percentage' },
  RYAN5: { discount: 0.05, type: 'percentage' },
  TANK5: { discount: 0.05, type: 'percentage' },
  DONADI5: { discount: 0.05, type: 'percentage' },
  EDUARDO5: { discount: 0.05, type: 'percentage' },
  CASTRO5: { discount: 0.05, type: 'percentage' },
  WILLIAM: { discount: 0.05, type: 'percentage' },
  "GERSON GOMES": { discount: 0.05, type: 'percentage' },
  CRUZ5: { discount: 0.05, type: 'percentage' },
  BELÉM5: { discount: 0.05, type: 'percentage' },
  LUÍZ5: { discount: 0.05, type: 'percentage' },
  WALLACE5: { discount: 0.05, type: 'percentage' },
  VERÔNICA5: { discount: 0.05, type: 'percentage' },
  KEYSON5: { discount: 0.05, type: 'percentage' },
  THAIS5: { discount: 0.05, type: 'percentage' },
  SUELLEN5: { discount: 0.05, type: 'percentage' },
  MANDS5: { discount: 0.05, type: 'percentage' },
  G5: { discount: 0.05, type: 'percentage' },
  HIGO5: { discount: 0.05, type: 'percentage' },
  FLAVIA5: { discount: 0.05, type: 'percentage' },
};

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const { toast } = useToast();
  const [cart, setCart] = useState(() => {
    try {
      const localCart = localStorage.getItem('alpha_cart');
      return localCart ? JSON.parse(localCart) : [];
    } catch (error) { return []; }
  });
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [coupon, setCoupon] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState(null);

  useEffect(() => {
    localStorage.setItem('alpha_cart', JSON.stringify(cart));
  }, [cart]);

  const cartTotal = useMemo(() => {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  }, [cart]);

  const couponDiscount = useMemo(() => {
    if (!appliedCoupon) return 0;
    if (appliedCoupon.type === 'percentage') { return cartTotal * appliedCoupon.discount; }
    return 0;
  }, [appliedCoupon, cartTotal]);

  const finalTotal = useMemo(() => {
    return cartTotal - couponDiscount;
  }, [cartTotal, couponDiscount]);

  const applyCoupon = (couponCode) => {
    const upperCaseCoupon = couponCode.toUpperCase().trim();
    const couponData = VALID_COUPONS[upperCaseCoupon];

    if (couponData) {
      setAppliedCoupon({ code: upperCaseCoupon, ...couponData });
      setCoupon(upperCaseCoupon);
      toast({ title: "Cupom Aplicado!", description: `Cupom ${upperCaseCoupon} ativado com sucesso.` });
      return true;
    } else {
      toast({ title: "Erro", description: "Cupom inválido ou expirado.", variant: "destructive" });
      return false;
    }
  };

  const removeCoupon = () => {
    setAppliedCoupon(null);
    setCoupon('');
    toast({ title: "Cupom Removido", description: "O cupom de desconto foi removido.", variant: "destructive" });
  };

  const addToCart = (product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (productId) => {
    setCart(prev => prev.filter(item => item.id !== productId));
  };

  const updateQuantity = (productId, quantity) => {
    setCart(prev => {
      if (quantity <= 0) {
        return prev.filter(item => item.id !== productId);
      }
      return prev.map(item => item.id === productId ? { ...item, quantity } : item);
    });
  };

  const clearCart = () => setCart([]);
  
  const getItemCount = () => cart.reduce((count, item) => count + item.quantity, 0);

  const openCart = () => setIsCartOpen(true);
  const closeCart = () => setIsCartOpen(false);
  const toggleCart = () => setIsCartOpen(prev => !prev);

  return (
    <CartContext.Provider value={{
      cart, addToCart, removeFromCart, updateQuantity, clearCart,
      isCartOpen, openCart, closeCart, toggleCart,
      itemCount: getItemCount(),
      cartTotal,
      coupon, setCoupon, applyCoupon, removeCoupon, appliedCoupon, couponDiscount,
      finalTotal,
      VALID_COUPONS,
    }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};