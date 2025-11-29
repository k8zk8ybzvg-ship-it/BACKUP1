import React from 'react';
import { motion } from 'framer-motion';
import ProductSector from '@/components/ProductSector';

const ProductCatalog = () => {

  const allProducts = [
    // GH E EMAGRECEDORES
    {
      id: 17,
      name: 'COOPER HGH',
      description: '• Promove hipertrofia muscular e definição corporal\n• Aumenta energia, vigor e recuperação celular\n• Estimula a produção natural de colágeno e GH\n• Melhora o metabolismo e o bem-estar geral',
      dosage: 'Gold Edition (Somatropin Injection) | 100ui',
      price: 2800.00,
      image: 'https://horizons-cdn.hostinger.com/bd65d46f-0371-43a2-87ec-eef2d484e476/813c94063fa5e7d01287eda8f821d15d.png',
      category: 'GH_EMAGRECEDORES'
    },
    {
      id: 18,
      name: 'LIPOLESS 15',
      description: '• Redução significativa de peso corporal e gordura abdominal\n• Supressão natural do apetite\n• Melhoria do controle glicêmico e da saciedade\n• Favorece o metabolismo e mantém massa magra',
      dosage: 'Tirzepatida 15 mg/0,5 mL',
      price: 1700.00,
      image: 'https://horizons-cdn.hostinger.com/bd65d46f-0371-43a2-87ec-eef2d484e476/15f50a17448b7215f73b307643f40138.png',
      category: 'GH_EMAGRECEDORES'
    },
    {
      id: 19,
      name: 'T.G. 15',
      description: '• Controle eficaz do apetite e da glicemia\n• Estímulo à perda de peso e redução de gordura corporal\n• Melhora da sensibilidade à insulina\n• Ajuda no equilíbrio metabólico e energético',
      dosage: 'Tirzepatida 15 mg/0,5 mL',
      price: 1650.00,
      image: 'https://horizons-cdn.hostinger.com/bd65d46f-0371-43a2-87ec-eef2d484e476/c2980b5f6fac708ac3b5a2a899c7bd62.png',
      category: 'GH_EMAGRECEDORES'
    },
    {
      id: 14,
      name: 'BIO MANGUINHOS',
      description: '• Estimula o crescimento muscular e a queima de gordura\n• Aumento da síntese proteica e melhora da recuperação pós-treino\n• Promove pele mais firme e melhora do sono\n• Auxilia na regeneração celular e na vitalidade geral',
      dosage: 'Somatropina (GH) | 4 UI',
      price: 65.00,
      image: 'https://horizons-cdn.hostinger.com/bd65d46f-0371-43a2-87ec-eef2d484e476/7402e7ec5ec5df2c31c139abd1cfa932.png',
      category: 'GH_EMAGRECEDORES'
    },
    {
      id: 15,
      name: 'BIO MANGUINHOS',
      description: '• Estimula o crescimento muscular e a queima de gordura\n• Aumento da síntese proteica e melhora da recuperação pós-treino\n• Promove pele mais firme e melhora do sono\n• Auxilia na regeneração celular e na vitalidade geral',
      dosage: 'Somatropina (GH) | 12 UI',
      price: 140.00,
      image: 'https://horizons-cdn.hostinger.com/bd65d46f-0371-43a2-87ec-eef2d484e476/849eac790c97ca0dcccb3d94a5abe94f.png',
      category: 'GH_EMAGRECEDORES'
    },
    {
      id: 16,
      name: 'KIGTROPIN',
      description: '• Aumenta o crescimento muscular e a regeneração tecidual\n• Reduz a gordura corporal e melhora a elasticidade da pele\n• Potencializa o sono profundo e a recuperação\n• Efeito anti-envelhecimento e melhora do desempenho físico',
      dosage: 'Human Growth Hormone (HGH) | 200ui',
      price: 2200.00,
      image: 'https://horizons-cdn.hostinger.com/bd65d46f-0371-43a2-87ec-eef2d484e476/83c11b77ed353e1a73d2328df2c7666d.png',
      category: 'GH_EMAGRECEDORES'
    },
    {
      id: 24, 
      name: 'RETRADUTIDE ZHPC',
      description: '• Potente emagrecedor com ação no controle do apetite\n• Melhora o metabolismo e a queima de gordura\n• Auxilia na regulação glicêmica\n• Contribui para a perda de peso saudável e sustentável',
      dosage: '40mg',
      price: 2500.00,
      image: 'https://horizons-cdn.hostinger.com/bd65d46f-0371-43a2-87ec-eef2d484e476/47f275234ff5df9db88deb9acfdb833e.png',
      category: 'GH_EMAGRECEDORES'
    },
    // ALPHA GOLD ORAL
    {
      id: 1,
      name: 'DIANABOL',
      description: '• Aumento expressivo de força e potência muscular\n• Estímulo rápido ao crescimento muscular (fase de bulking)\n• Melhora na recuperação pós-treino\n• Sensação de energia e desempenho elevado',
      dosage: '10mg/100 caps',
      price: 150.00,
      image: 'https://horizons-cdn.hostinger.com/bd65d46f-0371-43a2-87ec-eef2d484e476/07ad0f5b4ad7a48020ebf53198a9b771.png',
      category: 'ALPHA_ORAL'
    },
    {
      id: 2,
      name: 'OXAN',
      description: '• Ganho de massa magra com mínima retenção hídrica\n• Melhora da resistência e definição muscular\n• Estímulo à força e explosão sem aumento excessivo de peso\n• Excelente opção para fases de cutting e recomposição corporal',
      dosage: '20mg/100 caps',
      price: 215.00,
      image: 'https://horizons-cdn.hostinger.com/bd65d46f-0371-43a2-87ec-eef2d484e476/0ef8259008ddba0f67c80f7137cc14ed.png',
      category: 'ALPHA_ORAL'
    },
    {
      id: 21,
      name: 'OXANDROLONA',
      description: '• Promove ganhos de massa muscular magra de alta qualidade\n• Aumenta a força e resistência sem retenção hídrica excessiva\n• Ideal para ciclos de cutting e definição\n• Baixa incidência de efeitos colaterais androgênicos',
      dosage: '10mg/100 caps',
      price: 165.00,
      image: 'https://horizons-cdn.hostinger.com/bd65d46f-0371-43a2-87ec-eef2d484e476/5620115a6a331a5c2641165b25f06714.png',
      category: 'ALPHA_ORAL'
    },
    {
      id: 22,
      name: 'STANOZOLOL ORAL',
      description: '• Melhora a definição muscular e a vascularização\n• Aumenta a força e a densidade muscular\n• Ajuda na queima de gordura e na manutenção da massa magra\n• Indicado para fases de pré-contest e cutting',
      dosage: '10mg/100 caps',
      price: 170.00,
      image: 'https://horizons-cdn.hostinger.com/bd65d46f-0371-43a2-87ec-eef2d484e476/9f28287d8c35e84d74769349bc40343e.png',
      category: 'ALPHA_ORAL'
    },
    {
      id: 23,
      name: 'HEMOGENIM',
      description: '• Potente construtor de massa e força muscular\n• Estimula o aumento rápido de volume\n• Melhora a contagem de glóbulos vermelhos, otimizando o transporte de oxigênio\n• Ideal para ciclos de bulking intenso',
      dosage: '50mg/30 caps',
      price: 180.00,
      image: 'https://horizons-cdn.hostinger.com/bd65d46f-0371-43a2-87ec-eef2d484e476/c315417fb02f96543242db36b5d11f7f.png',
      category: 'ALPHA_ORAL'
    },
    // LINHA ALPHA GOLD INJETÁVEIS
    {
      id: 3,
      name: 'STANOZOLOL',
      description: '• Melhora na densidade e rigidez muscular\n• Redução de gordura corporal\n• Aumento da vascularização e definição\n• Mantém a força durante dietas restritivas',
      dosage: '100mg/10ml',
      price: 160.00,
      image: 'https://horizons-cdn.hostinger.com/bd65d46f-0371-43a2-87ec-eef2d484e476/6e880d2df9d3bd08c3740267ef3b4c8f.png',
      category: 'ALPHA_INJECT'
    },
    {
      id: 4,
      name: 'BOLDENONE',
      description: '• Ganho sólido e gradual de massa muscular\n• Aumento do apetite e da síntese proteica\n• Melhora na oxigenação e resistência muscular\n• Efeitos colaterais leves e sustentáveis',
      dosage: '250mg/10ml',
      price: 170.00,
      image: 'https://horizons-cdn.hostinger.com/bd65d46f-0371-43a2-87ec-eef2d484e476/7d80bbf2f96bec74e3f25c7cdc5e7bd1.png',
      category: 'ALPHA_INJECT'
    },
    {
      id: 5,
      name: 'TRENBOLONE Enanthate',
      description: '• Ganho expressivo de massa muscular seca\n• Aumento notável de força e densidade muscular\n• Melhoria no metabolismo e queima de gordura\n• Retenção mínima de líquidos',
      dosage: '200mg/10ml',
      price: 210.00,
      image: 'https://horizons-cdn.hostinger.com/bd65d46f-0371-43a2-87ec-eef2d484e476/a9ff286207532274ae0b41ac936cdf50.png',
      category: 'ALPHA_INJECT'
    },
    {
      id: 6,
      name: 'TRENBOLONE Acetate',
      description: '• Crescimento muscular rápido e de alta qualidade\n• Potente ação anabólica e lipolítica\n• Melhora acentuada na recuperação muscular\n• Efeitos perceptíveis em curto prazo',
      dosage: '100mg/10ml',
      price: 210.00,
      image: 'https://horizons-cdn.hostinger.com/bd65d46f-0371-43a2-87ec-eef2d484e476/cc72b50640a03df2b8c20501c3667bd3.png',
      category: 'ALPHA_INJECT'
    },
    {
      id: 7,
      name: 'NPP',
      description: '• Estímulo ao crescimento muscular com articulações mais lubrificadas\n• Ação anabólica com menor retenção hídrica que o decanoato\n• Melhora na recuperação e resistência\n• Indicada para ganhos limpos e sustentáveis',
      dosage: '100mg/10ml',
      price: 180.00,
      image: 'https://horizons-cdn.hostinger.com/bd65d46f-0371-43a2-87ec-eef2d484e476/362f5758b2bd4ab3986c43f0cb1504ab.png',
      category: 'ALPHA_INJECT'
    },
    {
      id: 20,
      name: 'MASTERON',
      description: '• Aumenta a definição muscular (efeito de “densidade”)\n• Zero retenção de líquidos\n• Melhora a vascularização\n• Efeito anti-estrogênico natural',
      dosage: '100mg/10ml',
      price: 200.00,
      image: 'https://horizons-cdn.hostinger.com/bd65d46f-0371-43a2-87ec-eef2d484e476/7517ddad910616b8a7b802ef9002165d.png',
      category: 'ALPHA_INJECT'
    },
    {
      id: 8,
      name: 'PRIMOBOLAN',
      description: '• Ganhos de massa magra de forma natural e estável\n• Ideal para cutting, com mínima retenção de água\n• Melhora da qualidade muscular e da definição\n• Efeitos colaterais suaves e bem tolerados',
      dosage: '100mg/10ml',
      price: 310.00,
      image: 'https://horizons-cdn.hostinger.com/bd65d46f-0371-43a2-87ec-eef2d484e476/4c9440cab9e0bb5683fd9ee99eedfd63.png',
      category: 'ALPHA_INJECT'
    },
    {
      id: 9,
      name: 'TESTOSTERONE Propionate',
      description: '• Aumento rápido de força e libido\n• Melhoria no humor e disposição\n• Estímulo à síntese proteica e crescimento muscular\n• Menor retenção de líquidos em comparação com outras versões',
      dosage: '100mg/10ml',
      price: 170.00,
      image: 'https://horizons-cdn.hostinger.com/bd65d46f-0371-43a2-87ec-eef2d484e476/cc52391f59cc3983dd86a2827248836a.png',
      category: 'ALPHA_INJECT'
    },
    {
      id: 10,
      name: 'TESTOSTERONE Enanthate',
      description: '• Aumento constante de massa muscular e força\n• Melhoria na recuperação e resistência física\n• Estímulo à libido e bem-estar geral\n• Perfil hormonal equilibrado e ação prolongada',
      dosage: '250mg/10ml',
      price: 160.00,
      image: 'https://horizons-cdn.hostinger.com/bd65d46f-0371-43a2-87ec-eef2d484e476/959ce03fb5f81a126820adb54938dbff.png',
      category: 'ALPHA_INJECT'
    },
    {
      id: 11,
      name: 'SUSTANON',
      description: '• Combinação equilibrada de quatro ésteres de testosterona para liberação contínua\n• Aumento significativo de força, libido e energia\n• Melhoria no humor, vitalidade e recuperação muscular\n• Ideal para ciclos de ganho de massa e manutenção hormonal',
      dosage: '250mg/10ml',
      price: 190.00,
      image: 'https://horizons-cdn.hostinger.com/bd65d46f-0371-43a2-87ec-eef2d484e476/b7a157101baccda923a66a627e606ba9.png',
      category: 'ALPHA_INJECT'
    },
    {
      id: 12,
      name: 'DECA',
      description: '• Ganho de massa muscular consistente e duradouro\n• Ação anabólica suave com baixa retenção hídrica\n• Alívio de dores articulares e melhora da lubrificação das articulações\n• Favorece a síntese de colágeno e recuperação de tecidos',
      dosage: '300mg/10ml',
      price: 190.00,
      image: 'https://horizons-cdn.hostinger.com/bd65d46f-0371-43a2-87ec-eef2d484e476/47f54fe8fe5823fcb0fe101b350291a1.png',
      category: 'ALPHA_INJECT'
    },
    {
      id: 13,
      name: 'TESTOSTERONE Cypionate',
      description: '• Promove aumento gradual e consistente de força e massa muscular\n• Estímulo ao crescimento e regeneração dos tecidos musculares\n• Elevação da libido, energia e bem-estar geral\n• Ideal para ciclos longos com liberação estável de testosterona\n• Melhora na recuperação e performance física de forma contínua',
      dosage: '200mg/10ml',
      price: 170.00,
      image: 'https://horizons-cdn.hostinger.com/bd65d46f-0371-43a2-87ec-eef2d484e476/937cafc3a31ae096ba5cf44591fe7e32.png',
      category: 'ALPHA_INJECT'
    },
  ];

  const ghProducts = allProducts.filter(p => p.category === 'GH_EMAGRECEDORES');
  const alphaOralProducts = allProducts.filter(p => p.category === 'ALPHA_ORAL');
  const alphaInjectProducts = allProducts.filter(p => p.category === 'ALPHA_INJECT');

  return (
    <section id="produtos" className="py-16 md:py-20 lg:py-24 px-4 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-amber-950/10 to-transparent" />
      
      <div className="container mx-auto max-w-7xl relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center space-y-3 md:space-y-4 lg:space-y-6 mb-8 md:mb-12 lg:mb-16"
        >
          <div className="inline-block">
            <span className="px-3 py-1.5 md:px-4 md:py-2 text-xs md:text-sm bg-amber-500/20 border border-amber-500/30 rounded-full text-amber-400 font-semibold tracking-wider">
              CATÁLOGO PREMIUM
            </span>
          </div>
          
          <h2 className="text-2xl md:text-4xl lg:text-5xl xl:text-6xl font-black">
            <span className="text-gradient glow-text">Escolha seu produto</span>
            <span className="block text-white mt-1 md:mt-2">Alpha Gold</span>
          </h2>
        </motion.div>

        <div className="space-y-6">
          <ProductSector title="GH E EMAGRECEDORES" products={ghProducts} />
          <ProductSector title="ALPHA GOLD - ORAL" products={alphaOralProducts} defaultOpen={true} />
          <ProductSector title="ALPHA GOLD - INJETÁVEIS" products={alphaInjectProducts} defaultOpen={true} />
        </div>
      </div>
    </section>
  );
};

export default ProductCatalog;