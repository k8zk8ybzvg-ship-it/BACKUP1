import React from 'react';
import { motion } from 'framer-motion';
import { Award } from 'lucide-react';

const athletesData = [
  { 
    name: 'RODRIGO GIOVANINI', 
    category: 'MENS PHYSIQUE', 
    image: 'https://horizons-cdn.hostinger.com/bd65d46f-0371-43a2-87ec-eef2d484e476/4451f486c6b1b3e9dfe95f30d7c33195.png' 
  },
  { 
    name: 'DON FERREIRA', 
    category: 'MENS PHYSIQUE', 
    image: 'https://horizons-cdn.hostinger.com/bd65d46f-0371-43a2-87ec-eef2d484e476/481294e48235b7d86d2103a436893d97.png' 
  },
  { 
    name: 'JULIANA PUPEES', 
    category: 'WELLNESS', 
    image: 'https://horizons-cdn.hostinger.com/bd65d46f-0371-43a2-87ec-eef2d484e476/2746099ab650435abf9b3c64be66c7e1.png' 
  },
  { 
    name: 'KAKA', 
    category: 'WELLNESS', 
    image: 'https://horizons-cdn.hostinger.com/bd65d46f-0371-43a2-87ec-eef2d484e476/35d085715498d2bfc2034c86e58c2308.png' 
  },
  { 
    name: 'JULIA BARROS', 
    category: 'INFLUENCER', 
    image: 'https://horizons-cdn.hostinger.com/bd65d46f-0371-43a2-87ec-eef2d484e476/a3bab026bd0c6043b11a7b978ab39b95.png' 
  }
];

const Athletes = () => {
  return (
    <section className="py-20 md:py-24 px-4 bg-slate-950">
      <div className="container mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center space-y-4 md:space-y-6 mb-12 md:mb-16"
        >
          <div className="inline-flex items-center gap-3 bg-amber-500/10 border border-amber-500/30 rounded-full px-4 py-2 md:px-6 md:py-3">
            <Award className="w-4 h-4 md:w-5 md:h-5 text-amber-400" />
            <span className="text-amber-400 font-semibold text-sm md:text-base">TIME ALPHA GOLD</span>
          </div>
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-black">
            <span className="text-white">Atletas que Confiam</span>
            <span className="block text-gradient glow-text mt-1 md:mt-2">na Nossa Qualidade</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-6 lg:gap-8">
          {athletesData.map((athlete, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              className="group text-center"
            >
              <div className="relative bg-slate-800/50 rounded-2xl md:rounded-3xl p-3 md:p-4 overflow-hidden border border-slate-700 group-hover:border-amber-500/50 transition-all duration-300">
                <div className="aspect-[3/4] rounded-xl md:rounded-2xl overflow-hidden transform group-hover:scale-105 transition-transform duration-500">
                  <img
                    src={athlete.image}
                    alt={`Foto do atleta ${athlete.name}`}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              </div>
              <div className="mt-3 md:mt-4">
                <h3 className="text-sm md:text-base lg:text-xl font-bold text-white leading-tight">{athlete.name}</h3>
                <p className="text-amber-400 font-semibold text-xs md:text-sm lg:text-base">{athlete.category}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Athletes;