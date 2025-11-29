import React from 'react';
import { motion } from 'framer-motion';
import { XCircle, Activity, Box, ShieldOff } from 'lucide-react';
const problemItems = [{
  icon: ShieldOff,
  text: 'Fórmulas diluídas'
}, {
  icon: Activity,
  text: 'Resultados inconsistentes'
}, {
  icon: Box,
  text: 'Matérias-primas duvidosas'
}, {
  icon: XCircle,
  text: 'Promessas vazias'
}];
const Problem = () => {
  return <section className="py-20 md:py-24 bg-gradient-to-b from-slate-900 to-slate-950 px-4">
      <div className="container mx-auto max-w-6xl">
        <motion.div initial={{
        opacity: 0,
        y: 30
      }} whileInView={{
        opacity: 1,
        y: 0
      }} viewport={{
        once: true
      }} transition={{
        duration: 0.8
      }} className="text-center">
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-black mb-6">
            <span className="block text-white">Cansado de produtos que prometem</span>
            <span className="block text-gradient glow-text mt-1 md:mt-2">muito e entregam pouco?</span>
          </h2>
          <p className="text-lg md:text-xl text-slate-400 max-w-3xl mx-auto leading-relaxed mb-12">A maioria das marcas foca em volume, não em qualidade. O que está em jogo não é só o seu desempenho é a sua confiança no processo.</p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
          {problemItems.map((item, index) => <motion.div key={index} initial={{
          opacity: 0,
          y: 30
        }} whileInView={{
          opacity: 1,
          y: 0
        }} viewport={{
          once: true
        }} transition={{
          delay: 0.2 + index * 0.1,
          duration: 0.6
        }} className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/80 p-4 md:p-6 rounded-2xl flex flex-col items-center text-center space-y-3">
              <div className="bg-red-500/10 p-3 rounded-full">
                <item.icon className="w-6 h-6 md:w-8 md:h-8 text-red-400" />
              </div>
              <p className="text-sm md:text-lg font-semibold text-slate-200">{item.text}</p>
            </motion.div>)}
        </div>
      </div>
    </section>;
};
export default Problem;