import React from 'react';
import { Helmet } from 'react-helmet';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Problem from '@/components/Problem';
import Athletes from '@/components/Athletes';
import Production from '@/components/Production';
import ProductCatalog from '@/components/ProductCatalog';
import OrderForm from '@/components/OrderForm';
import Footer from '@/components/Footer';

function Storefront() {
  return (
    <>
      <Helmet>
        <html lang="pt-BR" />
        <title>Alpha Gold - A Nova Era da Performance Física</title>
        <meta name="description" content="Direto da Índia, com tecnologia de ponta, insumos premium e um padrão de pureza inédito no Brasil. A Alpha Gold chegou para dominar." />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      </Helmet>
      <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 flex flex-col">
        <Header />
        <main className="pt-20 flex-grow">
          <Hero />
          <Problem />
          <Athletes />
          <Production />
          <ProductCatalog />
          <OrderForm />
        </main>
        <Footer />
      </div>
    </>
  );
}

export default Storefront;