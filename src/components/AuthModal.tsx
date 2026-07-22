import React, { useState } from 'react';
import { X, Lock, Mail, User, Phone, MapPin, Sparkles } from 'lucide-react';
import type { User as UserType } from '../types';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLoginSuccess: (user: UserType) => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  onClose,
  onLoginSuccess,
}) => {
  const [activeTab, setActiveTab] = useState<'signin' | 'signup'>('signin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [addressLine, setAddressLine] = useState('');
  const [city, setCity] = useState('');
  const [state, setState] = useState('');
  const [zipCode, setZipCode] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  if (!isOpen) return null;

  // Pre-loaded user details as requested
  const handleLoadDemoUser = () => {
    const demoUser: UserType = {
      id: 'usr-demo-777',
      name: 'Rahul Kumar',
      email: 'rahul@kanhacollection.com',
      phone: '8002960165',
      address: {
        addressLine: 'Mahadeva road , Nera bajaj agency',
        city: 'Siwan',
        state: 'Bihar',
        zipCode: '841226'
      },
      walletBalance: 15000 // Initial wallet balance of ₹15,000 as requested
    };
    onLoginSuccess(demoUser);
    onClose();
  };

  const handleSignIn = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (email === 'rahul@kanhacollection.com') {
      // Direct login to default requested user
      handleLoadDemoUser();
    } else if (email.trim() && password.trim()) {
      // Simulate standard login
      const registeredUser: UserType = {
        id: `usr-${Date.now()}`,
        name: email.split('@')[0],
        email: email,
        phone: '9876543210',
        address: {
          addressLine: 'Main Chowk Road',
          city: 'Patna',
          state: 'Bihar',
          zipCode: '800001'
        },
        walletBalance: 2500
      };
      onLoginSuccess(registeredUser);
      onClose();
    } else {
      setErrorMsg('Please enter valid email and password.');
    }
  };

  const handleSignUp = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!email.trim() || !name.trim() || !phone.trim() || !addressLine.trim() || !city.trim() || !state.trim() || !zipCode.trim()) {
      setErrorMsg('Please fill in all requested fields.');
      return;
    }

    const newUser: UserType = {
      id: `usr-${Date.now()}`,
      name: name,
      email: email,
      phone: phone,
      address: {
        addressLine: addressLine,
        city: city,
        state: state,
        zipCode: zipCode
      },
      walletBalance: 5000 // Welcome reward wallet balance
    };

    onLoginSuccess(newUser);
    onClose();
  };

  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      backgroundColor: 'rgba(15,23,42,0.5)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 999,
      padding: '16px'
    }}>
      <div 
        onClick={onClose}
        style={{ position: 'absolute', inset: 0 }}
      />

      <div className="glass animate-fade-in" style={{
        backgroundColor: '#fff',
        padding: '32px',
        borderRadius: 'var(--radius-lg)',
        width: '100%',
        maxWidth: '460px',
        maxHeight: '90vh',
        overflowY: 'auto',
        position: 'relative',
        zIndex: 10,
        boxShadow: 'var(--shadow-xl)',
        border: '1px solid var(--border-color)'
      }}>
        {/* Close Button */}
        <button 
          onClick={onClose} 
          style={{ position: 'absolute', top: '16px', right: '16px', color: 'var(--text-secondary)' }}
        >
          <X size={20} />
        </button>

        {/* Tab selection */}
        <div style={{
          display: 'flex',
          borderBottom: '1px solid var(--border-color)',
          marginBottom: '24px'
        }}>
          <button
            onClick={() => { setActiveTab('signin'); setErrorMsg(''); }}
            style={{
              flex: 1,
              padding: '12px',
              fontSize: '15px',
              fontWeight: 600,
              color: activeTab === 'signin' ? 'var(--accent)' : 'var(--text-secondary)',
              borderBottom: activeTab === 'signin' ? '2.5px solid var(--accent)' : '2.5px solid transparent',
              background: 'none'
            }}
          >
            Sign In
          </button>
          <button
            onClick={() => { setActiveTab('signup'); setErrorMsg(''); }}
            style={{
              flex: 1,
              padding: '12px',
              fontSize: '15px',
              fontWeight: 600,
              color: activeTab === 'signup' ? 'var(--accent)' : 'var(--text-secondary)',
              borderBottom: activeTab === 'signup' ? '2.5px solid var(--accent)' : '2.5px solid transparent',
              background: 'none'
            }}
          >
            Create Account
          </button>
        </div>

        {/* Error notification */}
        {errorMsg && (
          <p style={{
            color: 'var(--error)',
            backgroundColor: 'var(--error-bg)',
            padding: '10px 14px',
            borderRadius: 'var(--radius-md)',
            fontSize: '13px',
            marginBottom: '16px',
            fontWeight: 500
          }}>
            {errorMsg}
          </p>
        )}

        {/* Preset demo login button */}
        <div style={{ marginBottom: '24px' }}>
          <button
            type="button"
            onClick={handleLoadDemoUser}
            className="btn btn-accent"
            style={{ 
              width: '100%', 
              backgroundColor: 'var(--primary)', 
              color: '#fff', 
              fontSize: '13.5px',
              gap: '6px',
              boxShadow: 'var(--shadow-sm)'
            }}
          >
            <Sparkles size={15} style={{ color: 'var(--accent)' }} /> 
            Load Demo Account (Siwan Address)
          </button>
          <div style={{ display: 'flex', alignItems: 'center', margin: '20px 0 10px' }}>
            <span style={{ flex: 1, height: '1px', backgroundColor: 'var(--border-color)' }}></span>
            <span style={{ fontSize: '11px', color: 'var(--text-muted)', padding: '0 12px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Or Continue With</span>
            <span style={{ flex: 1, height: '1px', backgroundColor: 'var(--border-color)' }}></span>
          </div>
        </div>

        {/* TAB 1: SIGN IN FORM */}
        {activeTab === 'signin' && (
          <form onSubmit={handleSignIn} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div className="form-group" style={{ marginBottom: 0 }}>
              <label className="form-label" htmlFor="auth-email">Email Address</label>
              <div style={{ position: 'relative' }}>
                <Mail size={16} style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                <input
                  type="email"
                  id="auth-email"
                  placeholder="name@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="form-input"
                  style={{ paddingLeft: '40px' }}
                  required
                />
              </div>
            </div>

            <div className="form-group" style={{ marginBottom: 0 }}>
              <label className="form-label" htmlFor="auth-pass">Password</label>
              <div style={{ position: 'relative' }}>
                <Lock size={16} style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                <input
                  type="password"
                  id="auth-pass"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="form-input"
                  style={{ paddingLeft: '40px' }}
                  required
                />
              </div>
            </div>

            <button type="submit" className="btn btn-accent" style={{ marginTop: '8px' }}>
              Sign In Account
            </button>
          </form>
        )}

        {/* TAB 2: SIGN UP FORM */}
        {activeTab === 'signup' && (
          <form onSubmit={handleSignUp} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            
            <div className="form-group" style={{ marginBottom: 0 }}>
              <label className="form-label">Full Name</label>
              <div style={{ position: 'relative' }}>
                <User size={16} style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                <input
                  type="text"
                  placeholder="Rahul Verma"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="form-input"
                  style={{ paddingLeft: '40px' }}
                  required
                />
              </div>
            </div>

            <div className="form-group" style={{ marginBottom: 0 }}>
              <label className="form-label">Email Address</label>
              <div style={{ position: 'relative' }}>
                <Mail size={16} style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                <input
                  type="email"
                  placeholder="rahul@domain.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="form-input"
                  style={{ paddingLeft: '40px' }}
                  required
                />
              </div>
            </div>

            <div className="form-group" style={{ marginBottom: 0 }}>
              <label className="form-label">Mobile Number</label>
              <div style={{ position: 'relative' }}>
                <Phone size={16} style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                <input
                  type="tel"
                  placeholder="8002960165"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="form-input"
                  style={{ paddingLeft: '40px' }}
                  pattern="^[0-9]{10}$"
                  title="Enter 10-digit mobile number"
                  required
                />
              </div>
            </div>

            <div className="form-group" style={{ marginBottom: 0 }}>
              <label className="form-label">Address Line</label>
              <div style={{ position: 'relative' }}>
                <MapPin size={16} style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                <input
                  type="text"
                  placeholder="Mahadeva road, Nera bajaj agency"
                  value={addressLine}
                  onChange={(e) => setAddressLine(e.target.value)}
                  className="form-input"
                  style={{ paddingLeft: '40px' }}
                  required
                />
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
              <div className="form-group" style={{ marginBottom: 0 }}>
                <label className="form-label">City</label>
                <input
                  type="text"
                  placeholder="Siwan"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="form-input"
                  required
                />
              </div>
              <div className="form-group" style={{ marginBottom: 0 }}>
                <label className="form-label">State</label>
                <input
                  type="text"
                  placeholder="Bihar"
                  value={state}
                  onChange={(e) => setState(e.target.value)}
                  className="form-input"
                  required
                />
              </div>
            </div>

            <div className="form-group" style={{ marginBottom: 0 }}>
              <label className="form-label">PIN Code</label>
              <input
                type="text"
                placeholder="841226"
                value={zipCode}
                onChange={(e) => setZipCode(e.target.value)}
                className="form-input"
                pattern="^[0-9]{6}$"
                title="Enter 6-digit zip code"
                required
              />
            </div>

            <button type="submit" className="btn btn-accent" style={{ marginTop: '8px' }}>
              Register & Login
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
