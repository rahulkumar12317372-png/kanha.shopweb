import React from 'react';
import { Star, ShoppingCart } from 'lucide-react';
import type { Product } from '../types';

interface ProductCardProps {
  product: Product;
  onProductClick: (id: string) => void;
  onAddToCartQuick: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onProductClick,
  onAddToCartQuick,
}) => {
  const discountPercent = product.originalPrice 
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100) 
    : 0;

  return (
    <div 
      className="animate-fade-in"
      style={{
        backgroundColor: 'var(--bg-secondary)',
        borderRadius: 'var(--radius-lg)',
        overflow: 'hidden',
        boxShadow: 'var(--shadow-sm)',
        border: '1px solid var(--border-color)',
        transition: 'var(--transition-smooth)',
        cursor: 'pointer',
        display: 'flex',
        flexDirection: 'column',
        position: 'relative'
      }}
      onClick={() => onProductClick(product.id)}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'translateY(-6px)';
        e.currentTarget.style.boxShadow = 'var(--shadow-lg)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'translateY(0)';
        e.currentTarget.style.boxShadow = 'var(--shadow-sm)';
      }}
    >
      {/* Badges */}
      <div style={{
        position: 'absolute',
        top: '12px',
        left: '12px',
        display: 'flex',
        flexDirection: 'column',
        gap: '4px',
        zIndex: 10
      }}>
        {product.isNew && (
          <span className="badge badge-new" style={{ alignSelf: 'flex-start' }}>New</span>
        )}
        {product.isBestSeller && (
          <span className="badge badge-bestseller" style={{ alignSelf: 'flex-start' }}>Bestseller</span>
        )}
        {discountPercent > 0 && (
          <span className="badge" style={{ 
            backgroundColor: '#fee2e2', 
            color: 'var(--error)', 
            alignSelf: 'flex-start',
            fontWeight: 700 
          }}>
            {discountPercent}% OFF
          </span>
        )}
      </div>

      {/* Main Image Container */}
      <div style={{
        height: '280px',
        overflow: 'hidden',
        position: 'relative',
        backgroundColor: '#f1f5f9'
      }}>
        <img 
          src={product.images[0]} 
          alt={product.name} 
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transition: 'var(--transition-smooth)'
          }}
          className="product-card-img"
        />
        {/* Quick View Overlay Button */}
        <div style={{
          position: 'absolute',
          inset: 0,
          background: 'rgba(15, 23, 42, 0.2)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          opacity: 0,
          transition: 'var(--transition-fast)'
        }}
        className="quick-view-overlay"
        onClick={(e) => {
          e.stopPropagation();
          onProductClick(product.id);
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.opacity = '1';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.opacity = '0';
        }}
        >
          <span className="btn btn-sm btn-primary glass" style={{ color: 'var(--primary)', fontWeight: 600 }}>
            Quick View
          </span>
        </div>
      </div>

      {/* Card Body */}
      <div style={{
        padding: '16px',
        display: 'flex',
        flexDirection: 'column',
        gap: '8px',
        flex: 1
      }}>
        {/* Category & Rating */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <span style={{
            fontSize: '11px',
            textTransform: 'uppercase',
            color: 'var(--text-muted)',
            fontWeight: 600,
            letterSpacing: '0.05em'
          }}>
            {product.category}
          </span>
          <div className="stars-container" style={{ fontSize: '12px' }}>
            <Star size={12} fill="currentColor" />
            <span style={{ fontWeight: 600, color: 'var(--text-primary)', marginLeft: '2px' }}>
              {product.rating}
            </span>
            <span style={{ color: 'var(--text-muted)', fontSize: '11px' }}>
              ({product.reviews.length})
            </span>
          </div>
        </div>

        {/* Product Name */}
        <h3 style={{
          fontSize: '15px',
          fontWeight: 600,
          color: 'var(--text-primary)',
          lineHeight: '1.4',
          height: '42px',
          overflow: 'hidden',
          display: '-webkit-box',
          WebkitLineClamp: 2,
          WebkitBoxOrient: 'vertical'
        }}>
          {product.name}
        </h3>

        {/* Color Previews */}
        <div style={{ display: 'flex', gap: '4px', marginTop: '2px' }}>
          {product.colors.map((c, idx) => (
            <span 
              key={idx} 
              title={c.name}
              style={{
                width: '10px',
                height: '10px',
                borderRadius: '50%',
                backgroundColor: c.value,
                border: '1px solid var(--border-color)'
              }}
            />
          ))}
        </div>

        {/* Pricing and Action */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginTop: 'auto',
          paddingTop: '8px'
        }}>
          <div>
            <span style={{
              fontSize: '16px',
              fontWeight: 700,
              color: 'var(--primary)'
            }}>
              ₹{product.price.toLocaleString('en-IN')}
            </span>
            {product.originalPrice && (
              <span style={{
                fontSize: '12px',
                color: 'var(--text-muted)',
                textDecoration: 'line-through',
                marginLeft: '6px'
              }}>
                ₹{product.originalPrice.toLocaleString('en-IN')}
              </span>
            )}
          </div>

          {/* Quick Add Button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              onAddToCartQuick(product);
            }}
            title="Quick Add to Cart"
            className="btn-primary"
            style={{
              width: '32px',
              height: '32px',
              borderRadius: 'var(--radius-md)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: 0,
              border: 'none',
              cursor: 'pointer',
              transition: 'var(--transition-smooth)'
            }}
          >
            <ShoppingCart size={15} />
          </button>
        </div>
      </div>
    </div>
  );
};
