import React from 'react';
import Header from './Header';
import Footer from './Footer';
import RfqModal from '../modals/RfqModal';
import AuthModal from '../modals/AuthModal';
import CartDrawer from '../cart/CartDrawer';
import Toast from '../ui/Toast';
import { useUI } from '../../context/UIContext';

export default function Layout({ children }: { children: React.ReactNode }) {
  const { rfqOpen, closeRFQ, authOpen, closeAuth, cartOpen, closeCart, toast } = useUI();

  return (
    <>
      <Header />
      <main style={{ minHeight: '100vh' }}>{children}</main>
      <Footer />
      <RfqModal open={rfqOpen} onClose={closeRFQ} />
      <AuthModal open={authOpen} onClose={closeAuth} />
      <CartDrawer open={cartOpen} onClose={closeCart} />
      <Toast toast={toast} />
    </>
  );
}
