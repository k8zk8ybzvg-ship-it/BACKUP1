
import React, { useState, useMemo, useEffect } from 'react';
import { useCart } from '@/context/CartContext';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/components/ui/use-toast';
import OrderPreview from '@/components/OrderPreview';
import { Switch } from '@/components/ui/switch';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { validateEmail, validatePhone, validateCEP, validateCPF, formatCPF } from '@/lib/validators';
import { getShippingInfo } from '@/lib/shipping';
import { ShoppingCart, X, Loader2, Tags, ShieldCheck, Truck, CreditCard, Send, Bike as Motorcycle, UserCheck } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { supabase } from '@/lib/customSupabaseClient';

const CONSULTANTS = [
  { name: 'JADE', phone: '5511941555999' },
  { name: 'PÂMELA', phone: '5511942335548' },
];

const OrderForm = () => {
  const { cart, cartTotal, clearCart, coupon, setCoupon, applyCoupon, removeCoupon, appliedCoupon, couponDiscount, VALID_COUPONS } = useCart();
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: '', email: '', phone: '', cpf: '', cep: '', address: '',
    number: '', complement: '', neighborhood: '', city: '', state: '',
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [shippingOptions, setShippingOptions] = useState(null);
  const [selectedShipping, setSelectedShipping] = useState(null);
  const [isFetchingCEP, setIsFetchingCEP] = useState(false);
  const [couponError, setCouponError] = useState('');
  const [addInsurance, setAddInsurance] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('PIX');
  const [isConsultantModalOpen, setIsConsultantModalOpen] = useState(false);

  useEffect(() => {
    const upperCaseCoupon = coupon.toUpperCase().trim();
    if(coupon.length > 0 && !VALID_COUPONS[upperCaseCoupon]) {
        setCouponError('Cupom inválido ou expirado.');
    } else {
        setCouponError('');
    }
  }, [coupon, VALID_COUPONS]);

  const shippingCost = useMemo(() => {
    if (!selectedShipping) return 0;
    if (selectedShipping.method === 'motoboy') return 0;
    return selectedShipping.price;
  }, [selectedShipping]);

  const insuranceCost = useMemo(() => addInsurance ? cartTotal * 0.20 : 0, [addInsurance, cartTotal]);
  
  const finalShippingCost = useMemo(() => (appliedCoupon?.type === 'shipping') ? 0 : shippingCost, [appliedCoupon, shippingCost]);

  const totalAmount = cartTotal - couponDiscount + finalShippingCost + insuranceCost;
  const formatCurrency = (value) => value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });


  const handleInputChange = (e) => {
    const { id, value } = e.target;
    setFormData((prev) => ({ ...prev, [id]: value }));
  };

  const handleCpfChange = (e) => {
    const { value } = e.target;
    setFormData((prev) => ({ ...prev, cpf: formatCPF(value) }));
  };

  const fetchShipping = async (cep) => {
    if (validateCEP(cep)) {
      setIsFetchingCEP(true);
      setErrors((prev) => ({ ...prev, cep: null }));
      const info = await getShippingInfo(cep);
      setIsFetchingCEP(false);

      if (info.error) {
        setErrors((prev) => ({ ...prev, cep: info.error }));
        setShippingOptions(null); setSelectedShipping(null);
      } else {
        setFormData((prev) => ({
          ...prev, address: info.address, neighborhood: info.neighborhood,
          city: info.city, state: info.state,
        }));
        setShippingOptions(info.options);
        const cheapest = Object.entries(info.options).reduce((prev, [key, current]) => (prev && prev[1].price < current.price ? prev : [key, current]), null);
        if (cheapest) { setSelectedShipping({ method: cheapest[0], ...cheapest[1] }); }
      }
    } else {
      setErrors((prev) => ({ ...prev, cep: 'CEP inválido.' }));
    }
  }

  const handleCEPChange = async (e) => {
    const cep = e.target.value.replace(/\D/g, '');
    setFormData((prev) => ({ ...prev, cep }));
    if (cep.length !== 8) {
      setShippingOptions(null); setSelectedShipping(null);
      setErrors((prev) => ({ ...prev, cep: null, shipping: null }));
      return;
    }
    fetchShipping(cep);
  };
  
  const handleMotoboyClick = () => {
    const rjCep = '20010000'; // Sample CEP from RJ
    setFormData(prev => ({...prev, cep: rjCep}));
    fetchShipping(rjCep).then(() => {
        setShippingOptions(prev => {
            if(prev?.motoboy) {
                setSelectedShipping({ method: 'motoboy', ...prev.motoboy });
                toast({ title: "Entrega via Motoboy", description: "Opção de frete MOTOBOY selecionada." });
            }
            return prev;
        })
    });
  }

  const handleCouponChange = (e) => {
      const newCoupon = e.target.value;
      setCoupon(newCoupon);
      if(VALID_COUPONS[newCoupon.toUpperCase().trim()]){
          applyCoupon(newCoupon);
      }
  }

  const validateForm = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Nome completo é obrigatório.';
    if (!validateEmail(formData.email)) newErrors.email = 'Email inválido.';
    if (!validatePhone(formData.phone)) newErrors.phone = 'Telefone inválido (use DDD + 9 dígitos).';
    if (!validateCPF(formData.cpf)) newErrors.cpf = 'CPF inválido.';
    if (!validateCEP(formData.cep)) newErrors.cep = 'CEP inválido.';
    if (!shippingOptions) newErrors.cep = 'Calcule o frete para continuar.';
    if (!selectedShipping) newErrors.shipping = 'Selecione um método de envio.';
    if (!formData.address.trim()) newErrors.address = 'Endereço é obrigatório.';
    if (!formData.number.trim()) newErrors.number = 'Número é obrigatório.';
    if (cart.length === 0) newErrors.cart = 'Seu carrinho está vazio.';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };
  
  const generateWhatsAppMessage = () => {
    const itemsText = cart.map(item => `- ${item.quantity}x ${item.name}`).join('\n');
    const shippingText = selectedShipping.method === 'motoboy' ? `Motoboy (A combinar)` : `${selectedShipping.method.toUpperCase()} (${formatCurrency(finalShippingCost)})`;
    
    return encodeURIComponent(
`*🔥 NOVO PEDIDO ALPHA GOLD 🔥*

Olá! Gostaria de finalizar meu pedido.

*📝 RESUMO DO PEDIDO:*
${itemsText}

*VALORES:*
Subtotal: ${formatCurrency(cartTotal)}
${couponDiscount > 0 ? `Desconto (${appliedCoupon.code}): -${formatCurrency(couponDiscount)}` : ''}
${addInsurance ? `Seguro (20%): +${formatCurrency(insuranceCost)}` : ''}
Frete: ${shippingText}
-----------------------------------
*TOTAL: ${formatCurrency(totalAmount)}*

*💳 FORMA DE PAGAMENTO:*
${paymentMethod}

*👤 DADOS PARA ENTREGA:*
Nome: ${formData.name}
Email: ${formData.email}
Telefone: ${formData.phone}
CPF: ${formData.cpf}
CEP: ${formData.cep}
Endereço: ${formData.address}, ${formData.number} ${formData.complement ? `(${formData.complement})` : ''}
Bairro: ${formData.neighborhood}
Cidade/UF: ${formData.city}/${formData.state}

Aguardo as instruções para pagamento. Obrigado!
`
    );
  };
  
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) {
      toast({
        title: "Erro de Validação",
        description: "Por favor, corrija todos os campos obrigatórios antes de continuar.",
        variant: "destructive",
      });
      const firstError = Object.keys(errors)[0];
      if (firstError) {
          const errorElement = document.getElementById(firstError);
          if (errorElement) {
              errorElement.focus();
              errorElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
          }
      }
      return;
    }
    setIsConsultantModalOpen(true);
  };

  const handleConsultantSelect = (consultant) => {
    setIsConsultantModalOpen(false);
    setIsSubmitting(true);

    // Generate message and URL immediately
    const finalMessage = generateWhatsAppMessage();
    const whatsappUrl = `https://api.whatsapp.com/send?phone=${consultant.phone}&text=${finalMessage}`;
    
    // Open WhatsApp window immediately on user click
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    
    toast({ title: "Redirecionando para o WhatsApp!", description: "Conclua seu pedido com um de nossos consultores." });

    // Save order to DB in the background
    const saveOrder = async () => {
      try {
        const orderData = {
            customer_name: formData.name,
            customer_email: formData.email,
            customer_phone: formData.phone,
            customer_cpf: formData.cpf,
            customer_address: `${formData.address}, ${formData.number}${formData.complement ? ` - ${formData.complement}` : ''}, ${formData.neighborhood}, ${formData.city} - ${formData.state}`,
            customer_cep: formData.cep,
            items: cart.map(item => ({ id: item.id, name: item.name, quantity: item.quantity, price: item.price })),
            subtotal: cartTotal,
            shipping_cost: finalShippingCost,
            insurance_cost: insuranceCost,
            coupon_code: appliedCoupon?.code || null,
            discount_amount: couponDiscount,
            total: totalAmount,
            payment_method: paymentMethod,
            consultant_name: consultant.name,
        };
        
        const { error: supabaseError } = await supabase.from('orders').insert([orderData]);

        if (supabaseError) {
            console.error('Error saving order to Supabase:', supabaseError);
            // Optionally notify the admin/dev team, but don't bother the user if they've been redirected
            toast({
                title: "Aviso do Sistema",
                description: "Não foi possível registrar seu pedido no banco de dados, mas você foi redirecionado para o WhatsApp.",
                variant: "destructive",
            });
        }
      } catch (error) {
          console.error('An unexpected error occurred during order save:', error);
          toast({
              title: "Erro Inesperado no Servidor",
              description: "Ocorreu um erro ao salvar seu pedido. Por favor, confirme seu pedido com o consultor.",
              variant: "destructive",
          });
      } finally {
        setIsSubmitting(false);
        // Clear cart after a delay to allow redirection
        setTimeout(() => {
            clearCart();
        }, 3000);
      }
    };
    
    saveOrder();
  };


  if (cart.length === 0) {
    return (
      <section id="comprar" className="py-20 bg-slate-950 text-white">
        <div className="container mx-auto text-center px-4"><ShoppingCart className="mx-auto h-12 w-12 text-amber-400 mb-4" /><h2 className="text-3xl font-bold mb-2">Seu Carrinho está Vazio</h2><p className="text-slate-400">Adicione produtos ao seu carrinho para poder finalizar a compra.</p></div>
      </section>
    );
  }

  return (
    <section id="comprar" className="py-20 bg-slate-900">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-white mb-12">Finalize seu Pedido</h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          
          <div className="bg-slate-950 p-6 md:p-8 rounded-xl shadow-2xl shadow-amber-500/10 flex flex-col">
            <h3 className="text-2xl font-bold text-white mb-6">Resumo do Pedido</h3>
            <div className="flex-grow">
              <OrderPreview cart={cart} cartTotal={cartTotal} shippingInfo={selectedShipping} couponDiscount={couponDiscount} insuranceCost={insuranceCost} totalAmount={totalAmount} isFreeShipping={appliedCoupon?.type === 'shipping'} />
            </div>
             
            <div className="mt-8 space-y-6">
              <div className="space-y-3 p-4 bg-slate-800/50 rounded-lg border border-slate-800">
                <Label htmlFor="cep-summary" className="text-slate-300 font-semibold flex items-center gap-2"><Truck className="w-5 h-5 text-amber-400"/>Calcular Frete</Label>
                <div className="relative"><Input id="cep-summary" value={formData.cep} onChange={handleCEPChange} placeholder="Digite seu CEP" className="bg-slate-800 border-slate-700 pr-10" maxLength={9} />{isFetchingCEP && <Loader2 className="animate-spin absolute right-3 top-3.5 h-5 w-5 text-amber-400" />}</div>
                {errors.cep && <p className="text-red-400 text-sm">{errors.cep}</p>}
                <Button onClick={handleMotoboyClick} variant="outline" size="sm" className="w-full border-amber-500/50 bg-amber-500/10 hover:bg-amber-500/20 text-amber-300"><Motorcycle className="w-4 h-4 mr-2"/> MOTOBOY - SOU DO RJ</Button>
              </div>

              <AnimatePresence>
                {shippingOptions && (
                  <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}>
                    <h4 className="text-lg font-semibold text-white mb-3 flex items-center gap-2"><Truck className="w-5 h-5 text-amber-400"/>Opções de Frete</h4>
                    <RadioGroup value={selectedShipping?.method} onValueChange={(val) => setSelectedShipping({ method: val, ...shippingOptions[val] })} className="flex flex-wrap gap-3 p-4 bg-slate-800/50 rounded-lg border border-slate-800">
                      {Object.entries(shippingOptions).map(([key, option]) => (
                        <Label key={key} className="flex-1 min-w-[120px] items-center justify-between cursor-pointer p-3 rounded-md hover:bg-slate-700/50 transition-colors border border-slate-700 has-[:checked]:bg-slate-700/80 has-[:checked]:border-amber-500">
                          <div className="flex items-center gap-3"><RadioGroupItem value={key} id={`shipping-summary-${key}`} /><div className='text-left'><span className="font-semibold text-white capitalize">{key}</span><p className="text-xs text-slate-400">{option.time}</p></div></div>
                        </Label>
                      ))}
                    </RadioGroup>
                     {errors.shipping && <p className="text-red-400 text-sm mt-2">{errors.shipping}</p>}
                  </motion.div>
                )}
              </AnimatePresence>
              
               <div>
                  <h4 className="text-lg font-semibold text-white mb-3 flex items-center gap-2"><CreditCard className="w-5 h-5 text-amber-400"/>Forma de Pagamento</h4>
                  <div className="flex flex-col sm:flex-row gap-3">
                      <Button onClick={() => setPaymentMethod('PIX')} type="button" variant="outline" className={cn("flex-1 h-auto py-3 border-2", paymentMethod === 'PIX' ? 'bg-amber-500/10 border-amber-500 text-white' : 'text-slate-300 border-slate-700 bg-slate-800 hover:bg-slate-700')}>PIX</Button>
                      <Button onClick={() => setPaymentMethod('Cartão de Crédito')} type="button" variant="outline" className={cn("flex-1 h-auto py-3 border-2", paymentMethod === 'Cartão de Crédito' ? 'bg-amber-500/10 border-amber-500 text-white' : 'text-slate-300 border-slate-700 bg-slate-800 hover:bg-slate-700')}>Cartão de Crédito</Button>
                  </div>
              </div>

              <div className="flex items-center justify-between p-4 bg-slate-800/50 rounded-lg border border-slate-800">
                <Label htmlFor="insurance" className="flex items-center gap-3 cursor-pointer"><ShieldCheck className="w-6 h-6 text-amber-400 flex-shrink-0"/><div><span className="font-semibold text-white">Seguro de Envio (20%)</span><p className="text-xs text-slate-400">Proteja seu pedido contra perdas e danos.</p></div></Label>
                <Switch id="insurance" checked={addInsurance} onCheckedChange={setAddInsurance} />
              </div>

              <div>
                <Label htmlFor="coupon" className="text-slate-300 font-semibold mb-2 flex items-center gap-2"><Tags className="w-5 h-5 text-amber-400"/> Cupom de Desconto</Label>
                <div className="flex gap-2"><Input type="text" id="coupon" placeholder="Ex: ALPHA5" value={coupon} onChange={handleCouponChange} className="bg-slate-800 border-slate-700 text-white"/>{appliedCoupon && (<Button onClick={removeCoupon} variant="destructive" type="button" className="shrink-0"><X className="w-5 h-5"/></Button>)}</div>
                {couponError && <p className="text-red-400 text-sm mt-2">{couponError}</p>}
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} noValidate className="space-y-6">
            <div>
              <h3 className="text-2xl font-bold text-white mb-4">Informações de Contato e Entrega</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2 md:col-span-2"><Label htmlFor="name" className="text-slate-300">Nome Completo</Label><Input id="name" value={formData.name} onChange={handleInputChange} className={`bg-slate-800 border-slate-700 ${errors.name ? 'border-red-500' : ''}`} required/>{errors.name && <p className="text-red-400 text-sm">{errors.name}</p>}</div>
                <div className="space-y-2"><Label htmlFor="email" className="text-slate-300">Email</Label><Input id="email" type="email" value={formData.email} onChange={handleInputChange} className={`bg-slate-800 border-slate-700 ${errors.email ? 'border-red-500' : ''}`} required/>{errors.email && <p className="text-red-400 text-sm">{errors.email}</p>}</div>
                <div className="space-y-2"><Label htmlFor="phone" className="text-slate-300">Telefone (WhatsApp)</Label><Input id="phone" type="tel" value={formData.phone} onChange={handleInputChange} placeholder="(XX) 9XXXX-XXXX" className={`bg-slate-800 border-slate-700 ${errors.phone ? 'border-red-500' : ''}`} required/>{errors.phone && <p className="text-red-400 text-sm">{errors.phone}</p>}</div>
                <div className="space-y-2"><Label htmlFor="cpf" className="text-slate-300">CPF</Label><Input id="cpf" type="text" value={formData.cpf} onChange={handleCpfChange} placeholder="XXX.XXX.XXX-XX" className={`bg-slate-800 border-slate-700 ${errors.cpf ? 'border-red-500' : ''}`} maxLength={14} required/>{errors.cpf && <p className="text-red-400 text-sm">{errors.cpf}</p>}</div>
                <div className="space-y-2 md:col-span-2"><Label htmlFor="cep" className="text-slate-300">CEP</Label><div className="relative"><Input id="cep" value={formData.cep} onChange={handleCEPChange} className={`bg-slate-800 border-slate-700 ${errors.cep ? 'border-red-500' : ''}`} maxLength={9} required/>{isFetchingCEP && <Loader2 className="animate-spin absolute right-2 top-2.5 h-5 w-5 text-amber-400" />}</div>{errors.cep && <p className="text-red-400 text-sm">{errors.cep}</p>}</div>
                <div className="space-y-2 md:col-span-2"><Label htmlFor="address" className="text-slate-300">Endereço</Label><Input id="address" value={formData.address} onChange={handleInputChange} className={`bg-slate-800 border-slate-700 ${errors.address ? 'border-red-500' : ''}`} required/>{errors.address && <p className="text-red-400 text-sm">{errors.address}</p>}</div>
                <div className="space-y-2"><Label htmlFor="number" className="text-slate-300">Número</Label><Input id="number" value={formData.number} onChange={handleInputChange} className={`bg-slate-800 border-slate-700 ${errors.number ? 'border-red-500' : ''}`} required/>{errors.number && <p className="text-red-400 text-sm">{errors.number}</p>}</div>
                <div className="space-y-2"><Label htmlFor="complement" className="text-slate-300">Complemento (Opcional)</Label><Input id="complement" value={formData.complement} onChange={handleInputChange} className="bg-slate-800 border-slate-700"/></div>
                <div className="space-y-2"><Label htmlFor="neighborhood" className="text-slate-300">Bairro</Label><Input id="neighborhood" value={formData.neighborhood} onChange={handleInputChange} className={`bg-slate-800 border-slate-700 ${errors.neighborhood ? 'border-red-500' : ''}`} required/>{errors.neighborhood && <p className="text-red-400 text-sm">{errors.neighborhood}</p>}</div>
                <div className="space-y-2"><Label htmlFor="city" className="text-slate-300">Cidade</Label><Input id="city" value={formData.city} onChange={handleInputChange} className={`bg-slate-800 border-slate-700 ${errors.city ? 'border-red-500' : ''}`} required/>{errors.city && <p className="text-red-400 text-sm">{errors.city}</p>}</div>
                <div className="space-y-2"><Label htmlFor="state" className="text-slate-300">Estado</Label><Input id="state" value={formData.state} onChange={handleInputChange} className={`bg-slate-800 border-slate-700 ${errors.state ? 'border-red-500' : ''}`} required/>{errors.state && <p className="text-red-400 text-sm">{errors.state}</p>}</div>
              </div>
            </div>
            {errors.cart && <p className="text-red-400 text-center font-bold">{errors.cart}</p>}
            <Button type="submit" disabled={isSubmitting || !selectedShipping} className="w-full bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold py-4 text-lg disabled:opacity-50 disabled:cursor-not-allowed">
              {isSubmitting ? <Loader2 className="animate-spin" /> : <>Finalizar Compra via WhatsApp <Send className="ml-2 h-5 w-5"/></>}
            </Button>
          </form>
        </div>
      </div>
      <Dialog open={isConsultantModalOpen} onOpenChange={setIsConsultantModalOpen}>
        <DialogContent className="bg-slate-950 border-slate-800 text-white">
          <DialogHeader>
            <DialogTitle className="text-2xl text-amber-400 flex items-center gap-2"><UserCheck /> Escolha um Consultor</DialogTitle>
            <DialogDescription className="text-slate-400">Selecione com quem você gostaria de falar para finalizar seu pedido.</DialogDescription>
          </DialogHeader>
          <div className="grid grid-cols-1 gap-4 py-4">
            {CONSULTANTS.map((consultant) => (
              <Button key={consultant.name} onClick={() => handleConsultantSelect(consultant)} variant="outline" className="justify-start h-auto py-4 text-lg border-slate-700 hover:bg-slate-800 hover:border-amber-500">
                {consultant.name}
              </Button>
            ))}
          </div>
        </DialogContent>
      </Dialog>
    </section>
  );
};

export default OrderForm;
