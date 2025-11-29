import React from 'react';
import { MessageCircle, Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Footer = () => {
  const handleSupportClick = () => {
    window.open('https://wa.me/351963070291', '_blank');
  };

  return (
    <footer className="bg-slate-950 border-t border-slate-800 py-8 md:py-12 px-4 relative z-10">
      <div className="container mx-auto max-w-7xl flex flex-col items-center gap-6">
        
        <div className="text-center space-y-4">
          <img
            src="https://horizons-cdn.hostinger.com/bd65d46f-0371-43a2-87ec-eef2d484e476/d55f5f490fa80815f6b2960ede496738.png"
            alt="Alpha Gold Logo"
            className="h-10 md:h-12 mx-auto opacity-80"
          />
          <p className="text-slate-400 text-sm md:text-base max-w-md mx-auto">
            A excelência em performance física, diretamente para você. Qualidade garantida e suporte especializado.
          </p>
        </div>

        <div className="w-full max-w-xs">
            <Button 
                onClick={handleSupportClick}
                className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-6 rounded-xl shadow-lg hover:shadow-green-500/20 transition-all group"
            >
                <MessageCircle className="w-5 h-5 mr-2 group-hover:scale-110 transition-transform" />
                SUPORTE - DARTH VADER
            </Button>
        </div>

        <div className="flex items-center gap-2 text-slate-500 text-xs md:text-sm mt-4">
          <span>Feito com</span>
          <Heart className="w-3 h-3 text-red-500 fill-red-500" />
          <span>para atletas de elite</span>
        </div>
        
        <div className="text-slate-600 text-xs text-center">
            &copy; {new Date().getFullYear()} Alpha Gold. Todos os direitos reservados.
        </div>
      </div>
    </footer>
  );
};

export default Footer;