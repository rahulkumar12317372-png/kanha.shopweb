import React from 'react';
import { Home, ShoppingBag, ShieldAlert, Store } from 'lucide-react';

interface BottomNavProps {
  activeView: string;
  setActiveView: (view: string) => void;
  isAdminMode: boolean;
  setSelectedCategory: (category: string) => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({
  activeView,
  setActiveView,
  isAdminMode,
  setSelectedCategory,
}) => {
  return (
    <div 
      className="glass hide-desktop" 
      style={{
        position: 'fixed',
        bottom: 0,
        left: 0,
        right: 0,
        height: '64px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-around',
        borderTop: '1px solid var(--border-color)',
        zIndex: 90,
        paddingBottom: 'env(safe-area-inset-bottom)'
      }}
    >
      <button 
        onClick={() => {
          setActiveView('home');
          setSelectedCategory('All');
        }}
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '4px',
          color: activeView === 'home' ? 'var(--accent)' : 'var(--text-secondary)',
          fontSize: '11px',
          fontWeight: activeView === 'home' ? 600 : 400,
          flex: 1,
          height: '100%',
          justifyContent: 'center',
          background: 'none',
          border: 'none'
        }}
      >
        <Home size={20} />
        <span>Home</span>
      </button>

      <button 
        onClick={() => {
          setActiveView('shop');
          setSelectedCategory('All');
        }}
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '4px',
          color: activeView === 'shop' ? 'var(--accent)' : 'var(--text-secondary)',
          fontSize: '11px',
          fontWeight: activeView === 'shop' ? 600 : 400,
          flex: 1,
          height: '100%',
          justifyContent: 'center',
          background: 'none',
          border: 'none'
        }}
      >
        <ShoppingBag size={20} />
        <span>Shop</span>
      </button>

      <button 
        onClick={() => {
          if (isAdminMode) {
            setActiveView('admin');
          } else {
            // Trigger the normal top nav admin auth
            const topNavAdminBtn = document.querySelector('[title="Admin Login"]') as HTMLButtonElement;
            if (topNavAdminBtn) {
              topNavAdminBtn.click();
            } else {
              alert('Please use the admin button at the top header.');
            }
          }
        }}
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '4px',
          color: activeView === 'admin' ? 'var(--accent)' : 'var(--text-secondary)',
          fontSize: '11px',
          fontWeight: activeView === 'admin' ? 600 : 400,
          flex: 1,
          height: '100%',
          justifyContent: 'center',
          background: 'none',
          border: 'none'
        }}
      >
        {isAdminMode ? <Store size={20} /> : <ShieldAlert size={20} />}
        <span>{isAdminMode ? 'Admin' : 'Secured'}</span>
      </button>
    </div>
  );
};
