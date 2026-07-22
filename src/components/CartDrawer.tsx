import React, { useState } from 'react';
import { X, Trash2, Plus, Minus, Tag, ArrowRight } from 'lucide-react';
import type { CartItem } from '../types';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  updateQuantity: (idx: number, amount: number) => void;
  removeFromCart: (idx: number) => void;
  onCheckout: () => void;
  discountCode: string;
  setDiscountCode: (code: string) => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  cartItems,
  updateQuantity,
  removeFromCart,
  onCheckout,
  discountCode,
  setDiscountCode,
}) => {
  const [promoInput, setPromoInput] = useState('');
  const [promoError, setPromoError] = useState('');
  const [promoSuccess, setPromoSuccess] = useState('');

  if (!isOpen) return null;

  const subtotal = cartItems.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
  
  // Calculate discount (15% off code: KANHA15 if subtotal >= 4999)
  let discount = 0;
  if (discountCode.toUpperCase() === 'KANHA15' && subtotal >= 4999) {
    discount = Math.round(subtotal * 0.15);
  }

  const shippingFee = subtotal > 3000 || subtotal === 0 ? 0 : 150;
  const total = subtotal - discount + shippingFee;

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    setPromoError('');
    setPromoSuccess('');

    if (promoInput.toUpperCase() === 'KANHA15') {
      if (subtotal >= 4999) {
        setDiscountCode('KANHA15');
        setPromoSuccess('Promo code KANHA15 applied successfully!');
      } else {
        setPromoError('Promo code KANHA15 requires a minimum purchase of ₹4,999.');
      }
    } else {
      setPromoError('Invalid promo code. Try "KANHA15"');
    }
  };

  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      zIndex: 200,
      display: 'flex',
      justifyContent: 'flex-end',
    }}>
      {/* Semi-transparent Overlay */}
      <div 
        onClick={onClose}
        style={{
          position: 'absolute',
          inset: 0,
          backgroundColor: 'rgba(15, 23, 42, 0.4)',
          backdropFilter: 'blur(4px)',
          transition: 'var(--transition-smooth)'
        }}
      />

      {/* Cart Container */}
      <div 
        className="animate-fade-in"
        style={{
          position: 'relative',
          width: '100%',
          maxWidth: '440px',
          height: '100%',
          backgroundColor: 'var(--bg-secondary)',
          boxShadow: 'var(--shadow-xl)',
          display: 'flex',
          flexDirection: 'column',
          zIndex: 10
        }}
      >
        {/* Header */}
        <div style={{
          padding: '20px 24px',
          borderBottom: '1px solid var(--border-color)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <div>
            <h2 style={{ fontFamily: 'var(--font-title)', fontSize: '20px', fontWeight: 600 }}>Your Shopping Bag</h2>
            <span style={{ fontSize: '13px', color: 'var(--text-muted)' }}>
              {cartItems.length} item{cartItems.length !== 1 ? 's' : ''}
            </span>
          </div>
          <button 
            onClick={onClose}
            style={{
              padding: '6px',
              borderRadius: '50%',
              backgroundColor: 'var(--bg-primary)',
              color: 'var(--text-primary)',
              display: 'flex'
            }}
          >
            <X size={20} />
          </button>
        </div>

        {/* Cart Item List */}
        <div style={{
          flex: 1,
          overflowY: 'auto',
          padding: '24px',
          display: 'flex',
          flexDirection: 'column',
          gap: '20px'
        }}>
          {cartItems.length === 0 ? (
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              height: '100%',
              gap: '12px',
              color: 'var(--text-muted)'
            }}>
              <ShoppingBagIconEmpty />
              <p style={{ fontWeight: 500, fontSize: '15px' }}>Your cart is empty.</p>
              <button 
                onClick={() => { onClose(); onCheckout(); /* go to shop */ }}
                className="btn btn-sm btn-primary"
                style={{ marginTop: '8px' }}
              >
                Start Shopping
              </button>
            </div>
          ) : (
            cartItems.map((item, idx) => (
              <div 
                key={idx}
                style={{
                  display: 'flex',
                  gap: '16px',
                  borderBottom: '1px solid var(--border-color)',
                  paddingBottom: '20px'
                }}
              >
                {/* Product Image */}
                <div style={{
                  width: '80px',
                  height: '100px',
                  borderRadius: 'var(--radius-md)',
                  overflow: 'hidden',
                  backgroundColor: '#f1f5f9',
                  flexShrink: 0
                }}>
                  <img src={item.product.images[0]} alt={item.product.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>

                {/* Details */}
                <div style={{ display: 'flex', flexDirection: 'column', flex: 1, gap: '4px' }}>
                  <h4 style={{ fontSize: '14px', fontWeight: 600, color: 'var(--text-primary)' }}>{item.product.name}</h4>
                  
                  <div style={{ display: 'flex', gap: '12px', fontSize: '12px', color: 'var(--text-secondary)' }}>
                    <span>Size: <strong>{item.selectedSize}</strong></span>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                      Color: 
                      <span style={{
                        width: '8px',
                        height: '8px',
                        borderRadius: '50%',
                        backgroundColor: item.selectedColor.value,
                        border: '1px solid var(--border-color)',
                        display: 'inline-block'
                      }} />
                      <strong>{item.selectedColor.name}</strong>
                    </span>
                  </div>

                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginTop: 'auto'
                  }}>
                    {/* Quantity Selector */}
                    <div style={{
                      display: 'flex',
                      alignItems: 'center',
                      border: '1px solid var(--border-color)',
                      borderRadius: 'var(--radius-md)',
                      padding: '2px'
                    }}>
                      <button 
                        onClick={() => updateQuantity(idx, -1)}
                        style={{ padding: '4px', display: 'flex', color: 'var(--text-secondary)' }}
                      >
                        <Minus size={12} />
                      </button>
                      <span style={{ fontSize: '13px', fontWeight: 600, width: '24px', textAlign: 'center' }}>
                        {item.quantity}
                      </span>
                      <button 
                        onClick={() => updateQuantity(idx, 1)}
                        style={{ padding: '4px', display: 'flex', color: 'var(--text-secondary)' }}
                      >
                        <Plus size={12} />
                      </button>
                    </div>

                    {/* Price and Delete */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <span style={{ fontSize: '14px', fontWeight: 700, color: 'var(--primary)' }}>
                        ₹{(item.product.price * item.quantity).toLocaleString('en-IN')}
                      </span>
                      <button 
                        onClick={() => removeFromCart(idx)}
                        style={{ color: 'var(--text-muted)', cursor: 'pointer' }}
                        title="Remove item"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Promo and Calculation Sticky Bottom */}
        {cartItems.length > 0 && (
          <div style={{
            padding: '24px',
            borderTop: '1px solid var(--border-color)',
            backgroundColor: 'var(--bg-primary)'
          }}>
            {/* Promo Code Input */}
            <form onSubmit={handleApplyPromo} style={{ display: 'flex', gap: '8px', marginBottom: '16px' }}>
              <div style={{ position: 'relative', flex: 1 }}>
                <Tag size={14} style={{
                  position: 'absolute',
                  left: '12px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  color: 'var(--text-muted)'
                }} />
                <input
                  type="text"
                  placeholder="Promo Code (KANHA15)"
                  value={promoInput}
                  onChange={(e) => setPromoInput(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '8px 12px 8px 34px',
                    fontSize: '13px',
                    border: '1px solid var(--border-color)',
                    borderRadius: 'var(--radius-md)'
                  }}
                />
              </div>
              <button type="submit" className="btn btn-sm btn-primary">Apply</button>
            </form>
            {promoError && (
              <p style={{ color: 'var(--error)', fontSize: '11.5px', marginBottom: '12px' }}>{promoError}</p>
            )}
            {promoSuccess && (
              <p style={{ color: 'var(--success)', fontSize: '11.5px', marginBottom: '12px' }}>{promoSuccess}</p>
            )}

            {/* Calculations */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '20px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '14px', color: 'var(--text-secondary)' }}>
                <span>Subtotal</span>
                <span>₹{subtotal.toLocaleString('en-IN')}</span>
              </div>
              {discount > 0 && (
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '14px', color: 'var(--success)', fontWeight: 500 }}>
                  <span>Discount (KANHA15)</span>
                  <span>-₹{discount.toLocaleString('en-IN')}</span>
                </div>
              )}
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '14px', color: 'var(--text-secondary)' }}>
                <span>Shipping</span>
                <span>{shippingFee === 0 ? 'FREE' : `₹${shippingFee}`}</span>
              </div>
              <div style={{
                display: 'flex', 
                justifyContent: 'space-between', 
                fontSize: '17px', 
                fontWeight: 700, 
                color: 'var(--primary)',
                borderTop: '1px solid var(--border-color)',
                paddingTop: '12px',
                marginTop: '4px'
              }}>
                <span>Total</span>
                <span>₹{total.toLocaleString('en-IN')}</span>
              </div>
            </div>

            {/* Checkout CTA */}
            <button 
              onClick={onCheckout}
              className="btn btn-accent" 
              style={{ width: '100%', gap: '8px' }}
            >
              Checkout Now <ArrowRight size={18} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

const ShoppingBagIconEmpty = () => (
  <div style={{
    width: '64px',
    height: '64px',
    borderRadius: '50%',
    backgroundColor: '#f1f5f9',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: '8px'
  }}>
    <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ color: 'var(--text-muted)' }}>
      <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
      <path d="M3 6h18" />
      <path d="M16 10a4 4 0 0 1-8 0" />
    </svg>
  </div>
);
