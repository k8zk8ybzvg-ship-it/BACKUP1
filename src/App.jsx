import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Storefront from '@/components/Storefront';
import AdminPanel from '@/components/AdminPanel';
import AdminLink from '@/components/AdminLink';
import { CartProvider } from '@/context/CartContext.jsx';
import { Toaster } from '@/components/ui/toaster';
import CartSidebar from '@/components/CartSidebar';

function App() {
  return (
    <CartProvider>
      <Router>
        {import.meta.env.DEV && <AdminLink />}
        <CartSidebar />
        <Routes>
          <Route path="/" element={<Storefront />} />
          <Route path="/admin" element={<AdminPanel />} />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </Router>
      <Toaster />
    </CartProvider>
  );
}

export default App;