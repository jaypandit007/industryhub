import React from 'react';
import { useCart } from '../../context/CartContext';
import { useUI } from '../../context/UIContext';

interface Props { open: boolean; onClose: () => void; }

export default function CartDrawer({ open, onClose }: Props) {
  const { items, removeItem, updateQty, total } = useCart();
  const { showToast } = useUI();

  React.useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    if (open) document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, [open, onClose]);

  return (
    <>
      <div className={`drawer-overlay ${open ? 'open' : ''}`} onClick={onClose} />
      <div className={`cart-drawer ${open ? 'open' : ''}`}>
        <div className="cart-drawer-head">
          <div className="cart-drawer-title">Your Cart {items.length > 0 && <span className="badge badge-blue" style={{ marginLeft: 8, fontSize: 12 }}>{items.length}</span>}</div>
          <button className="modal-close" style={{ position: 'static' }} onClick={onClose}>✕</button>
        </div>
        <div className="cart-drawer-body">
          {items.length === 0 ? (
            <div className="cart-empty">
              <div className="cart-empty-icon">🛒</div>
              <div style={{ fontWeight: 600, color: 'var(--ink-3)', fontSize: 15 }}>Your cart is empty</div>
              <div style={{ fontSize: 13, color: 'var(--ink-4)' }}>Add products from the catalog to get started</div>
            </div>
          ) : (
            items.map(item => (
              <div key={item.id} className="cart-item">
                <div className="cart-item-img" style={{ background: 'var(--surface-3)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 24 }}>
                  {item.image_url ? <img src={item.image_url} alt={item.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : '📦'}
                </div>
                <div className="cart-item-info">
                  <div className="cart-item-brand">{item.brand}</div>
                  <div className="cart-item-name">{item.name}</div>
                  <div className="cart-item-qty">
                    <button className="qty-btn" onClick={() => updateQty(item.id, item.quantity - 1)}>−</button>
                    <span className="qty-num">{item.quantity}</span>
                    <button className="qty-btn" onClick={() => updateQty(item.id, item.quantity + 1)}>+</button>
                    <button onClick={() => removeItem(item.id)} style={{ marginLeft: 'auto', color: 'var(--ink-4)', fontSize: 12, cursor: 'pointer', background: 'none', border: 'none' }}>Remove</button>
                  </div>
                </div>
                <div className="cart-item-price">₹{(item.base_price * item.quantity).toLocaleString()}</div>
              </div>
            ))
          )}
        </div>
        {items.length > 0 && (
          <div className="cart-drawer-footer">
            <div className="cart-total">
              <span className="cart-total-label">Subtotal</span>
              <span className="cart-total-val">₹{total.toLocaleString()}</span>
            </div>
            <button className="btn-checkout" onClick={() => showToast('Checkout coming soon! Submit an RFQ for bulk orders.', 'ℹ️')}>
              Proceed to Checkout →
            </button>
          </div>
        )}
      </div>
    </>
  );
}
