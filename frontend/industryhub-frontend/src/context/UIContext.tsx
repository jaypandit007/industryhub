import React, { createContext, useContext, useState, useCallback, ReactNode } from 'react';

interface ToastState { msg: string; icon?: string; }
interface UIContextType {
  rfqOpen: boolean; openRFQ: (productId?: string) => void; closeRFQ: () => void;
  rfqProductId: string | null;
  authOpen: boolean; openAuth: () => void; closeAuth: () => void;
  cartOpen: boolean; openCart: () => void; closeCart: () => void;
  toast: ToastState | null; showToast: (msg: string, icon?: string) => void;
}

const UIContext = createContext<UIContextType>({} as UIContextType);

export function UIProvider({ children }: { children: ReactNode }) {
  const [rfqOpen, setRfqOpen] = useState(false);
  const [rfqProductId, setRfqProductId] = useState<string | null>(null);
  const [authOpen, setAuthOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [toast, setToast] = useState<ToastState | null>(null);

  const openRFQ = useCallback((productId?: string) => {
    setRfqProductId(productId || null);
    setRfqOpen(true);
  }, []);
  const closeRFQ = useCallback(() => setRfqOpen(false), []);
  const openAuth = useCallback(() => setAuthOpen(true), []);
  const closeAuth = useCallback(() => setAuthOpen(false), []);
  const openCart = useCallback(() => setCartOpen(true), []);
  const closeCart = useCallback(() => setCartOpen(false), []);

  const showToast = useCallback((msg: string, icon = '✅') => {
    setToast({ msg, icon });
    setTimeout(() => setToast(null), 4000);
  }, []);

  return (
    <UIContext.Provider value={{ rfqOpen, openRFQ, closeRFQ, rfqProductId, authOpen, openAuth, closeAuth, cartOpen, openCart, closeCart, toast, showToast }}>
      {children}
    </UIContext.Provider>
  );
}

export const useUI = () => useContext(UIContext);
