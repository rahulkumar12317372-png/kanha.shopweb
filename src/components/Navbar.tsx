import React, { useState } from 'react';
import { ShoppingBag, Search, ShieldAlert, Store, Tag, User, Wallet } from 'lucide-react';
import type { User as UserType } from '../types';

interface NavbarProps {
  activeView: string;
  setActiveView: (view: string) => void;
  cartCount: number;
  onCartOpen: () => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  isAdminMode: boolean;
  setIsAdminMode: (admin: boolean) => void;
  setSelectedCategory: (category: string) => void;
  currentUser: UserType | null;
  onAuthTrigger: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeView,
  setActiveView,
  cartCount,
  onCartOpen,
  searchQuery,
  setSearchQuery,
  isAdminMode,
  setIsAdminMode,
  setSelectedCategory,
  currentUser,
  onAuthTrigger,
}) => {
  const [showSearch, setShowSearch] = useState(false);
  const [adminPassword, setAdminPassword] = useState('');
  const [showAdminLogin, setShowAdminLogin] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
    if (activeView !== 'shop') {
      setActiveView('shop');
    }
  };

  const handleAdminToggle = () => {
    if (isAdminMode) {
      setIsAdminMode(false);
      setActiveView('home');
    } else {
      setShowAdminLogin(true);
      setErrorMsg('');
    }
  };

  const handleAdminSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (adminPassword === 'kanha123' || adminPassword === 'admin') {
      setIsAdminMode(true);
      setShowAdminLogin(false);
      setAdminPassword('');
      setActiveView('admin');
    } else {
      setErrorMsg('Invalid credentials. Hint: use "admin"');
    }
  };

  return (
    <header className="glass" style={{
      position: 'sticky',
      top: 0,
      zIndex: 100,
      borderBottom: '1px solid var(--border-color)',
      transition: 'var(--transition-smooth)'
    }}>
      {/* Top Banner promo */}
      <div style={{
        backgroundColor: 'var(--primary)',
        color: '#fff',
        padding: '6px 12px',
        fontSize: '12px',
        textAlign: 'center',
        fontWeight: 500,
        letterSpacing: '0.05em',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        gap: '8px'
      }}>
        <Tag size={13} style={{ color: 'var(--accent)' }} />
        <span>Festive Sale: Get Extra 15% OFF with code <strong>KANHA15</strong> on orders above ₹4999!</span>
      </div>

      <div className="container" style={{
        height: '70px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '20px'
      }}>
        {/* Brand Logo */}
        <div 
          onClick={() => {
            setActiveView('home');
            setSelectedCategory('All');
            setSearchQuery('');
          }} 
          style={{ cursor: 'pointer', display: 'flex', flexDirection: 'column' }}
        >
          <h1 style={{
            fontFamily: 'var(--font-title)',
            fontSize: '26px',
            fontWeight: 700,
            letterSpacing: '0.03em',
            color: 'var(--primary)',
            lineHeight: 1
          }}>
            Kanha
          </h1>
          <span style={{
            fontSize: '10px',
            textTransform: 'uppercase',
            letterSpacing: '0.2em',
            color: 'var(--accent)',
            fontWeight: 600,
            marginTop: '2px'
          }}>
            Collection
          </span>
        </div>

        {/* Desktop Navigation Links */}
        <nav className="hide-mobile" style={{
          display: 'flex',
          gap: '28px',
          alignItems: 'center'
        }}>
          <button 
            onClick={() => { setActiveView('home'); setSelectedCategory('All'); }}
            style={{
              fontSize: '14px',
              fontWeight: activeView === 'home' ? 600 : 400,
              color: activeView === 'home' ? 'var(--accent)' : 'var(--text-secondary)',
              borderBottom: activeView === 'home' ? '2px solid var(--accent)' : '2px solid transparent',
              padding: '6px 0',
              transition: 'var(--transition-fast)'
            }}
          >
            Home
          </button>
          <button 
            onClick={() => { setActiveView('shop'); setSelectedCategory('All'); }}
            style={{
              fontSize: '14px',
              fontWeight: activeView === 'shop' ? 600 : 400,
              color: activeView === 'shop' ? 'var(--accent)' : 'var(--text-secondary)',
              borderBottom: activeView === 'shop' ? '2px solid var(--accent)' : '2px solid transparent',
              padding: '6px 0',
              transition: 'var(--transition-fast)'
            }}
          >
            Shop All
          </button>
          {['Ethnic', 'Western', 'Men', 'Women', 'Kids'].map((cat) => (
            <button 
              key={cat}
              onClick={() => {
                setSelectedCategory(cat);
                setActiveView('shop');
              }}
              style={{
                fontSize: '14px',
                fontWeight: 400,
                color: 'var(--text-secondary)',
                padding: '6px 0',
                transition: 'var(--transition-fast)'
              }}
              className="navbar-category-link"
            >
              {cat}
            </button>
          ))}
        </nav>

        {/* Right side controls */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '16px'
        }}>
          {/* Search trigger */}
          <div style={{
            position: 'relative',
            display: 'flex',
            alignItems: 'center'
          }}>
            <button 
              onClick={() => setShowSearch(!showSearch)} 
              aria-label="Toggle Search"
              style={{
                color: 'var(--text-secondary)',
                padding: '6px',
                display: 'flex',
                alignItems: 'center'
              }}
            >
              <Search size={20} />
            </button>

            {(showSearch || activeView === 'shop') && (
              <input
                type="text"
                placeholder="Search collection..."
                value={searchQuery}
                onChange={handleSearchChange}
                className="animate-fade-in"
                style={{
                  width: '180px',
                  padding: '8px 12px',
                  fontSize: '14px',
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--border-color)',
                  marginLeft: '8px',
                  outline: 'none'
                }}
              />
            )}
          </div>

          {/* Cart Icon Button */}
          <button 
            onClick={onCartOpen}
            style={{
              position: 'relative',
              padding: '6px',
              color: 'var(--text-secondary)',
              display: 'flex',
              alignItems: 'center'
            }}
          >
            <ShoppingBag size={20} />
            {cartCount > 0 && (
              <span className="badge-new animate-fade-in" style={{
                position: 'absolute',
                top: '-4px',
                right: '-4px',
                backgroundColor: 'var(--accent)',
                color: '#fff',
                fontSize: '9px',
                fontWeight: 'bold',
                width: '16px',
                height: '16px',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: 'var(--shadow-sm)'
              }}>
                {cartCount}
              </span>
            )}
          </button>

          {/* Wallet Balance (if logged in) */}
          {currentUser && (
            <div 
              className="hide-mobile animate-fade-in" 
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                fontSize: '13.5px',
                fontWeight: 600,
                backgroundColor: 'var(--accent-light)',
                color: 'var(--accent)',
                padding: '6px 12px',
                borderRadius: 'var(--radius-md)',
                cursor: 'pointer'
              }}
              onClick={() => setActiveView('profile')}
              title="Your Wallet Balance"
            >
              <Wallet size={14} />
              <span>₹{currentUser.walletBalance.toLocaleString('en-IN')}</span>
            </div>
          )}

          {/* User Profile trigger */}
          <button 
            onClick={() => {
              if (currentUser) {
                setActiveView('profile');
              } else {
                onAuthTrigger();
              }
            }}
            title={currentUser ? `Profile: ${currentUser.name}` : 'Login / Register'}
            style={{
              color: activeView === 'profile' ? 'var(--accent)' : 'var(--text-secondary)',
              padding: '6px',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              cursor: 'pointer',
              backgroundColor: activeView === 'profile' ? 'var(--accent-light)' : 'transparent',
              borderRadius: 'var(--radius-md)',
              transition: 'var(--transition-smooth)'
            }}
          >
            <User size={20} />
            {currentUser && (
              <span className="hide-mobile" style={{ fontSize: '13.5px', fontWeight: 600 }}>
                {currentUser.name.split(' ')[0]}
              </span>
            )}
          </button>

          {/* Admin Mode Trigger */}
          <button 
            onClick={handleAdminToggle}
            title={isAdminMode ? 'Exit Admin Dashboard' : 'Admin Login'}
            style={{
              color: isAdminMode ? 'var(--accent)' : 'var(--text-secondary)',
              padding: '6px',
              display: 'flex',
              alignItems: 'center',
              backgroundColor: isAdminMode ? 'var(--accent-light)' : 'transparent',
              borderRadius: 'var(--radius-md)',
              transition: 'var(--transition-smooth)'
            }}
          >
            {isAdminMode ? <Store size={20} /> : <ShieldAlert size={20} />}
          </button>
        </div>
      </div>

      {/* Admin Login Dialog */}
      {showAdminLogin && (
        <div style={{
          position: 'fixed',
          inset: 0,
          backgroundColor: 'rgba(0,0,0,0.5)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 999
        }}>
          <div className="animate-fade-in" style={{
            backgroundColor: '#fff',
            padding: '28px',
            borderRadius: 'var(--radius-lg)',
            width: '100%',
            maxWidth: '360px',
            boxShadow: 'var(--shadow-xl)',
            border: '1px solid var(--border-color)'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
              <ShieldAlert style={{ color: 'var(--accent)' }} />
              <h3 style={{ fontFamily: 'var(--font-title)', fontSize: '20px', fontWeight: 600 }}>Admin Authentication</h3>
            </div>
            <form onSubmit={handleAdminSubmit}>
              <div className="form-group">
                <label className="form-label" htmlFor="admin-pass">Password</label>
                <input
                  type="password"
                  id="admin-pass"
                  placeholder="Enter admin password (hint: admin)"
                  value={adminPassword}
                  onChange={(e) => setAdminPassword(e.target.value)}
                  className="form-input"
                  required
                  autoFocus
                />
                {errorMsg && (
                  <p style={{ color: 'var(--error)', fontSize: '12px', marginTop: '6px' }}>{errorMsg}</p>
                )}
              </div>
              <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end', marginTop: '24px' }}>
                <button 
                  type="button" 
                  onClick={() => setShowAdminLogin(false)}
                  className="btn btn-sm btn-outline"
                  style={{ border: 'none' }}
                >
                  Cancel
                </button>
                <button 
                  type="submit" 
                  className="btn btn-sm btn-primary"
                >
                  Unlock
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </header>
  );
};
