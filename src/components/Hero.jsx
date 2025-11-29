import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, Shield, Zap, Award, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Hero = () => {
  const handleCTA = () => {
    const productCatalogSection = document.getElementById('produtos');
    if (productCatalogSection) {
      productCatalogSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleResell = () => {
    const message = encodeURIComponent('Olá! Quero a tabela de atacado, pode me informar as condições especiais de revenda?');
    const whatsappUrl = `https://wa.me/5511942335548?text=${message}`;
    window.open(whatsappUrl, '_blank');
  };

  const proofItems = [
    { icon: Shield, text: 'Exclusivo no Brasil' },
    { icon: Zap, text: 'Tecnologia de Ponta' },
    { icon: Award, text: 'Pureza Premium' }
  ];

  return (
    <section className="relative min-h-[calc(100vh-80px)] flex items-center justify-center overflow-hidden px-4 py-20">
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url('https://horizons-cdn.hostinger.com/bd65d46f-0371-43a2-87ec-eef2d484e476/96a6812dc4ffa380d683076f8d468ead.png')` }}
      />
      <div className="absolute inset-0 bg-black/60 backdrop-blur-[2px]" />

      <div className="container mx-auto max-w-6xl relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center space-y-6 md:space-y-8"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="inline-block"
          >
            <span className="px-4 py-2 text-xs md:text-sm bg-amber-500/20 border border-amber-500/30 rounded-full text-amber-400 font-semibold tracking-wider">
              DIRETO DA ÍNDIA
            </span>
          </motion.div>

          <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-black leading-tight">
            <span className="block text-gradient glow-text">A Nova Era da</span>
            <span className="block text-white mt-1 md:mt-2">Performance Física</span>
            <span className="block text-gradient glow-text mt-1 md:mt-2">Começa Agora.</span>
          </h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="text-base md:text-xl lg:text-2xl text-slate-300 max-w-3xl mx-auto leading-relaxed"
          >
            Direto da Índia, com tecnologia de ponta, insumos premium e um padrão de pureza inédito no Brasil.
            <span className="block mt-2 text-amber-400 font-semibold">A Alpha Gold chegou para dominar.</span>
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            className="pt-4 md:pt-8 flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <motion.div
              animate={{
                scale: [1, 1.05, 1],
                boxShadow: [
                  '0 0 0px rgba(245, 158, 11, 0)',
                  '0 0 40px rgba(245, 158, 11, 0.8)',
                  '0 0 0px rgba(245, 158, 11, 0)'
                ],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                repeatType: 'loop',
                ease: 'easeInOut',
              }}
              className="rounded-full"
            >
              <Button
                onClick={handleCTA}
                size="lg"
                className="bg-gradient-to-r from-amber-500 to-yellow-600 hover:from-amber-600 hover:to-yellow-700 text-slate-950 font-extrabold text-base md:text-lg px-8 md:px-12 py-6 md:py-7 rounded-full shadow-2xl hover:shadow-amber-500/50 transition-all duration-300 group"
              >
                ACESSE A TABELA
                <ArrowDown className="ml-2 w-5 h-5 md:w-6 md:h-6 group-hover:translate-y-1 transition-transform" />
              </Button>
            </motion.div>
            
            <motion.div
              animate={{
                scale: [1, 1.03, 1],
              }}
              transition={{
                duration: 2.5,
                repeat: Infinity,
                repeatType: 'loop',
                ease: 'easeInOut',
                delay: 0.5
              }}
            >
              <Button
                onClick={handleResell}
                size="lg"
                className="bg-red-600 hover:bg-red-700 text-white font-extrabold text-base md:text-lg px-8 md:px-12 py-6 md:py-7 rounded-full shadow-2xl hover:shadow-red-500/50 transition-all duration-300 hover:scale-105 group"
              >
                QUERO REVENDER
                <Phone className="ml-2 w-5 h-5 md:w-6 md:h-6 group-hover:rotate-12 transition-transform" />
              </Button>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.6 }}
            className="flex flex-wrap justify-center items-center gap-4 pt-8 md:pt-12"
          >
            {proofItems.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.9 + index * 0.1, duration: 0.5 }}
                className="flex items-center gap-2 bg-slate-800/50 backdrop-blur-sm px-4 py-2 rounded-full border border-amber-500/20 hover:border-amber-500/40 transition-all duration-300 hover:scale-105"
              >
                <item.icon className="w-4 h-4 text-amber-400" />
                <span className="text-slate-200 font-medium text-xs md:text-base">{item.text}</span>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2, duration: 0.6 }}
            className="pt-4 md:pt-8"
          >
            <p className="text-slate-400 italic text-sm md:text-base">
              "Enquanto muitos prometem, poucos entregam. Nós somos a diferença."
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;