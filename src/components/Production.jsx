import React from 'react';
import { motion } from 'framer-motion';
import { Factory } from 'lucide-react';

const images = [
  "https://horizons-cdn.hostinger.com/bd65d46f-0371-43a2-87ec-eef2d484e476/e26ce0418bf448a14ac995ef91418250.jpg",
  "https://horizons-cdn.hostinger.com/bd65d46f-0371-43a2-87ec-eef2d484e476/99d18c88756428ad6de841676c746d41.jpg",
  "https://horizons-cdn.hostinger.com/bd65d46f-0371-43a2-87ec-eef2d484e476/d1055288ea0eda57fbef82f138e5c07d.jpg"
];

const Production = () => {
  return (
    <section className="py-20 md:py-24 px-4 relative overflow-hidden bg-gradient-to-b from-slate-900 to-slate-950">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center space-y-4 md:space-y-6 mb-12 md:mb-16"
        >
          <div className="inline-flex items-center gap-3 bg-amber-500/10 border border-amber-500/30 rounded-full px-4 py-2 md:px-6 md:py-3">
            <Factory className="w-4 h-4 md:w-5 md:h-5 text-amber-400" />
            <span className="text-amber-400 font-semibold text-sm md:text-base">PADRÃO INTERNACIONAL</span>
          </div>
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-black">
            <span className="text-white">PRODUÇÃO PROFISSIONAL E COM</span>
            <span className="block text-gradient glow-text mt-1 md:mt-2">CONTROLE RIGOROSO DE QUALIDADE</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {images.map((src, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15, duration: 0.6 }}
              className="group"
            >
              <div className="aspect-video rounded-xl md:rounded-2xl overflow-hidden border-2 border-slate-700 group-hover:border-amber-500/50 transition-all duration-300 shadow-2xl">
                <img
                  src={src}
                  alt={`Imagem da fabricação ${index + 1}`}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Production;