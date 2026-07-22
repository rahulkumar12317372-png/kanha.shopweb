import React, { useState } from 'react';
import { 
  Wallet, ClipboardList, PlusCircle, ArrowRight, 
  MapPin, LogOut, ChevronRight, Edit3, UserCheck
} from 'lucide-react';
import type { User as UserType, Order } from '../types';

interface ProfileViewProps {
  user: UserType;
  orders: Order[];
  onAddWalletFunds: (amount: number) => void;
  onLogout: () => void;
  onContinueShopping: () => void;
  onUpdateUser: (updatedUser: UserType) => void;
}

type TabType = 'profile-info' | 'addresses' | 'wallet' | 'orders';

export const ProfileView: React.FC<ProfileViewProps> = ({
  user,
  orders,
  onAddWalletFunds,
  onLogout,
  onContinueShopping,
  onUpdateUser,
}) => {
  const [activeTab, setActiveTab] = useState<TabType>('profile-info');
  
  // Profile Form States
  const [name, setName] = useState(user.name);
  const [email, setEmail] = useState(user.email);
  const [phone, setPhone] = useState(user.phone);
  const [gender, setGender] = useState<'Male' | 'Female' | 'Other'>('Male');
  const [isEditingProfile, setIsEditingProfile] = useState(false);

  // Address Form States
  const [addressLine, setAddressLine] = useState(user.address.addressLine);
  const [city, setCity] = useState(user.address.city);
  const [state, setState] = useState(user.address.state);
  const [zipCode, setZipCode] = useState(user.address.zipCode);
  const [isEditingAddress, setIsEditingAddress] = useState(false);

  // Wallet States
  const [addFundsInput, setAddFundsInput] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const handleProfileSave = (e: React.FormEvent) => {
    e.preventDefault();
    const updated = {
      ...user,
      name,
      email,
      phone,
    };
    onUpdateUser(updated);
    setIsEditingProfile(false);
    setSuccessMsg('Profile information updated successfully!');
    setTimeout(() => setSuccessMsg(''), 3000);
  };

  const handleAddressSave = (e: React.FormEvent) => {
    e.preventDefault();
    const updated = {
      ...user,
      address: {
        addressLine,
        city,
        state,
        zipCode
      }
    };
    onUpdateUser(updated);
    setIsEditingAddress(false);
    setSuccessMsg('Shipping address updated successfully!');
    setTimeout(() => setSuccessMsg(''), 3000);
  };

  const handleAddFundsSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSuccessMsg('');
    const amt = Number(addFundsInput);
    if (!isNaN(amt) && amt > 0) {
      onAddWalletFunds(amt);
      setSuccessMsg(`₹${amt.toLocaleString('en-IN')} added to your wallet successfully!`);
      setAddFundsInput('');
      setTimeout(() => setSuccessMsg(''), 4000);
    }
  };

  const userOrders = orders.filter(o => o.shippingAddress.phone === user.phone);

  return (
    <div className="container animate-fade-in" style={{ minHeight: '80vh', paddingBottom: '80px', paddingTop: '40px' }}>
      
      {/* Back button */}
      <button 
        onClick={onContinueShopping}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
          color: 'var(--text-secondary)',
          fontSize: '14.5px',
          fontWeight: 500,
          marginBottom: '24px',
          border: 'none',
          background: 'none',
          cursor: 'pointer'
        }}
      >
        <ArrowRight size={16} style={{ transform: 'rotate(180deg)' }} /> Continue Shopping
      </button>

      {/* Main Flipkart-Style Grid */}
      <div style={{
        display: 'flex',
        gap: '24px',
        alignItems: 'flex-start',
        flexWrap: 'wrap'
      }}>
        
        {/* LEFT COLUMN: SIDEBAR */}
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '16px',
          flexShrink: 0,
          width: '100%',
          maxWidth: '280px'
        }} className="profile-left-col">
          
          {/* Greeting Panel */}
          <div style={{
            backgroundColor: 'var(--bg-secondary)',
            border: '1px solid var(--border-color)',
            borderRadius: 'var(--radius-sm)',
            padding: '12px 20px',
            display: 'flex',
            alignItems: 'center',
            gap: '16px',
            boxShadow: 'var(--shadow-sm)'
          }}>
            <div style={{
              width: '48px',
              height: '48px',
              borderRadius: '50%',
              backgroundColor: 'var(--primary)',
              color: 'var(--accent)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: 'bold',
              fontSize: '18px'
            }}>
              {user.name.charAt(0).toUpperCase()}
            </div>
            <div>
              <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Hello,</span>
              <h3 style={{ fontSize: '15px', fontWeight: 700, color: 'var(--text-primary)', marginTop: '2px' }}>{user.name}</h3>
            </div>
          </div>

          {/* Navigation Links Box */}
          <div style={{
            backgroundColor: 'var(--bg-secondary)',
            border: '1px solid var(--border-color)',
            borderRadius: 'var(--radius-sm)',
            boxShadow: 'var(--shadow-sm)',
            overflow: 'hidden'
          }}>
            {/* Group 1: My Orders */}
            <div style={{ borderBottom: '1px solid var(--border-color)' }}>
              <button
                onClick={() => setActiveTab('orders')}
                style={{
                  width: '100%',
                  textAlign: 'left',
                  padding: '16px 20px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  background: activeTab === 'orders' ? '#f8fafc' : 'none',
                  color: activeTab === 'orders' ? 'var(--accent)' : 'var(--text-secondary)',
                  fontWeight: 600,
                  fontSize: '14.5px'
                }}
              >
                <span style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <ClipboardList size={18} style={{ color: activeTab === 'orders' ? 'var(--accent)' : 'var(--text-muted)' }} />
                  MY ORDERS
                </span>
                <ChevronRight size={16} />
              </button>
            </div>

            {/* Group 2: Account Settings */}
            <div style={{ borderBottom: '1px solid var(--border-color)' }}>
              <div style={{
                padding: '14px 20px 4px',
                fontSize: '12px',
                fontWeight: 700,
                color: 'var(--text-muted)',
                letterSpacing: '0.05em'
              }}>
                ACCOUNT SETTINGS
              </div>
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                <button
                  onClick={() => setActiveTab('profile-info')}
                  style={{
                    width: '100%',
                    textAlign: 'left',
                    padding: '12px 20px 12px 52px',
                    fontSize: '14px',
                    backgroundColor: activeTab === 'profile-info' ? '#f8fafc' : 'transparent',
                    color: activeTab === 'profile-info' ? 'var(--accent)' : 'var(--text-primary)',
                    fontWeight: activeTab === 'profile-info' ? 600 : 400
                  }}
                >
                  Profile Information
                </button>
                <button
                  onClick={() => setActiveTab('addresses')}
                  style={{
                    width: '100%',
                    textAlign: 'left',
                    padding: '12px 20px 12px 52px',
                    fontSize: '14px',
                    backgroundColor: activeTab === 'addresses' ? '#f8fafc' : 'transparent',
                    color: activeTab === 'addresses' ? 'var(--accent)' : 'var(--text-primary)',
                    fontWeight: activeTab === 'addresses' ? 600 : 400
                  }}
                >
                  Manage Addresses
                </button>
              </div>
            </div>

            {/* Group 3: Payments */}
            <div style={{ borderBottom: '1px solid var(--border-color)' }}>
              <div style={{
                padding: '14px 20px 4px',
                fontSize: '12px',
                fontWeight: 700,
                color: 'var(--text-muted)',
                letterSpacing: '0.05em'
              }}>
                PAYMENTS
              </div>
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                <button
                  onClick={() => setActiveTab('wallet')}
                  style={{
                    width: '100%',
                    textAlign: 'left',
                    padding: '12px 20px 16px 52px',
                    fontSize: '14px',
                    backgroundColor: activeTab === 'wallet' ? '#f8fafc' : 'transparent',
                    color: activeTab === 'wallet' ? 'var(--accent)' : 'var(--text-primary)',
                    fontWeight: activeTab === 'wallet' ? 600 : 400,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    paddingRight: '20px'
                  }}
                >
                  <span>UPI / Wallet</span>
                  <span style={{ fontSize: '11px', color: 'var(--success)', fontWeight: 700, backgroundColor: '#dcfce7', padding: '2px 6px', borderRadius: 'var(--radius-sm)' }}>
                    ₹{user.walletBalance.toLocaleString('en-IN')}
                  </span>
                </button>
              </div>
            </div>

            {/* Group 4: Logout */}
            <div>
              <button
                onClick={onLogout}
                style={{
                  width: '100%',
                  textAlign: 'left',
                  padding: '16px 20px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  color: 'var(--error)',
                  fontWeight: 600,
                  fontSize: '14.5px',
                  background: 'none'
                }}
              >
                <LogOut size={18} />
                Logout
              </button>
            </div>

          </div>

        </div>

        {/* RIGHT COLUMN: DETAIL PANEL */}
        <div style={{
          flex: 1,
          backgroundColor: 'var(--bg-secondary)',
          border: '1px solid var(--border-color)',
          borderRadius: 'var(--radius-sm)',
          padding: '32px',
          boxShadow: 'var(--shadow-sm)'
        }} className="profile-right-col">

          {successMsg && (
            <div style={{
              backgroundColor: 'var(--success-bg)',
              color: 'var(--success)',
              padding: '12px 16px',
              borderRadius: 'var(--radius-sm)',
              fontSize: '14px',
              fontWeight: 600,
              marginBottom: '24px'
            }}>
              ✓ {successMsg}
            </div>
          )}

          {/* ================= TAB: PROFILE INFORMATION ================= */}
          {activeTab === 'profile-info' && (
            <div className="animate-fade-in">
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '28px' }}>
                <h3 style={{ fontSize: '18px', fontWeight: 700, color: 'var(--primary)' }}>Personal Information</h3>
                <button
                  type="button"
                  onClick={() => setIsEditingProfile(!isEditingProfile)}
                  style={{
                    fontSize: '14px',
                    fontWeight: 600,
                    color: 'var(--accent)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px'
                  }}
                >
                  <Edit3 size={14} /> {isEditingProfile ? 'Cancel' : 'Edit'}
                </button>
              </div>

              <form onSubmit={handleProfileSave} style={{ display: 'flex', flexDirection: 'column', gap: '24px', maxWidth: '500px' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '20px' }}>
                  <div className="form-group" style={{ marginBottom: 0 }}>
                    <label className="form-label">Full Name</label>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      disabled={!isEditingProfile}
                      className="form-input"
                      style={{
                        backgroundColor: isEditingProfile ? '#fff' : '#f8fafc',
                        border: isEditingProfile ? '1px solid var(--accent)' : '1px solid var(--border-color)'
                      }}
                      required
                    />
                  </div>
                </div>

                {/* Gender Select (Flipkart Style) */}
                <div>
                  <span className="form-label" style={{ marginBottom: '10px' }}>Your Gender</span>
                  <div style={{ display: 'flex', gap: '16px' }}>
                    {['Male', 'Female', 'Other'].map(g => (
                      <button
                        key={g}
                        type="button"
                        disabled={!isEditingProfile}
                        onClick={() => setGender(g as any)}
                        style={{
                          padding: '10px 24px',
                          borderRadius: 'var(--radius-sm)',
                          border: `1px solid ${gender === g ? 'var(--accent)' : 'var(--border-color)'}`,
                          backgroundColor: gender === g ? 'var(--accent-light)' : '#fff',
                          color: gender === g ? 'var(--accent)' : 'var(--text-secondary)',
                          fontSize: '13.5px',
                          fontWeight: 600,
                          cursor: isEditingProfile ? 'pointer' : 'default',
                          opacity: !isEditingProfile && gender !== g ? 0.5 : 1
                        }}
                      >
                        {g}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Contact Email & Mobile */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '20px' }}>
                  <div className="form-group" style={{ marginBottom: 0 }}>
                    <label className="form-label">Email Address</label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      disabled={!isEditingProfile}
                      className="form-input"
                      style={{
                        backgroundColor: isEditingProfile ? '#fff' : '#f8fafc',
                        border: isEditingProfile ? '1px solid var(--accent)' : '1px solid var(--border-color)'
                      }}
                      required
                    />
                  </div>
                  <div className="form-group" style={{ marginBottom: 0 }}>
                    <label className="form-label">Mobile Number</label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      disabled={!isEditingProfile}
                      className="form-input"
                      style={{
                        backgroundColor: isEditingProfile ? '#fff' : '#f8fafc',
                        border: isEditingProfile ? '1px solid var(--accent)' : '1px solid var(--border-color)'
                      }}
                      pattern="^[0-9]{10}$"
                      title="Enter 10-digit mobile number"
                      required
                    />
                  </div>
                </div>

                {isEditingProfile && (
                  <button type="submit" className="btn btn-accent animate-fade-in" style={{ width: 'fit-content', padding: '12px 32px' }}>
                    Save Profile Changes
                  </button>
                )}
              </form>

              {/* FAQ Help block */}
              <div style={{ marginTop: '56px', borderTop: '1px solid var(--border-color)', paddingTop: '28px' }}>
                <h4 style={{ fontSize: '14px', fontWeight: 700, color: 'var(--text-muted)', marginBottom: '16px' }}>FAQs</h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', fontSize: '13.5px' }}>
                  <div>
                    <h5 style={{ fontWeight: 600, color: 'var(--text-primary)' }}>What happens when I update my email address?</h5>
                    <p style={{ color: 'var(--text-secondary)', marginTop: '4px' }}>Your login credential will update immediately to this email. A notification will be sent to confirm details.</p>
                  </div>
                  <div>
                    <h5 style={{ fontWeight: 600, color: 'var(--text-primary)' }}>Can I link multiple phone numbers?</h5>
                    <p style={{ color: 'var(--text-secondary)', marginTop: '4px' }}>Currently, we only link a single primary phone number to each account directory to process secure OTP validations.</p>
                  </div>
                </div>
              </div>

            </div>
          )}

          {/* ================= TAB: MANAGE ADDRESSES ================= */}
          {activeTab === 'addresses' && (
            <div className="animate-fade-in">
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '28px' }}>
                <h3 style={{ fontSize: '18px', fontWeight: 700, color: 'var(--primary)' }}>Manage Addresses</h3>
                <button
                  type="button"
                  onClick={() => setIsEditingAddress(!isEditingAddress)}
                  className="btn btn-sm btn-accent"
                  style={{ gap: '4px' }}
                >
                  <MapPin size={14} /> {isEditingAddress ? 'Cancel Edit' : 'Edit Shipping Address'}
                </button>
              </div>

              {!isEditingAddress ? (
                // Display Address Card
                <div style={{
                  border: '1px solid var(--border-color)',
                  borderRadius: 'var(--radius-sm)',
                  padding: '24px',
                  backgroundColor: '#f8fafc'
                }}>
                  <div style={{ display: 'flex', gap: '8px', alignItems: 'center', marginBottom: '12px' }}>
                    <span style={{ fontSize: '11px', fontWeight: 700, backgroundColor: 'var(--primary)', color: '#fff', padding: '2px 8px', borderRadius: '2px', textTransform: 'uppercase' }}>HOME</span>
                    <strong style={{ fontSize: '14.5px' }}>{user.name}</strong>
                    <span style={{ fontSize: '13px', color: 'var(--text-secondary)', marginLeft: '12px' }}>+91 {user.phone}</span>
                  </div>
                  <p style={{ fontSize: '14px', color: 'var(--text-primary)', lineHeight: '1.6' }}>
                    {user.address.addressLine}, <br />
                    {user.address.city}, {user.address.state} - <strong>{user.address.zipCode}</strong>
                  </p>
                </div>
              ) : (
                // Edit Address Form
                <form onSubmit={handleAddressSave} style={{ display: 'flex', flexDirection: 'column', gap: '16px', maxWidth: '500px' }}>
                  
                  <div className="form-group" style={{ marginBottom: 0 }}>
                    <label className="form-label">Address Line (Flat, Street Name)</label>
                    <input
                      type="text"
                      value={addressLine}
                      onChange={(e) => setAddressLine(e.target.value)}
                      className="form-input"
                      required
                    />
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                    <div className="form-group" style={{ marginBottom: 0 }}>
                      <label className="form-label">City</label>
                      <input
                        type="text"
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
                        value={state}
                        onChange={(e) => setState(e.target.value)}
                        className="form-input"
                        required
                      />
                    </div>
                  </div>

                  <div className="form-group" style={{ marginBottom: 0 }}>
                    <label className="form-label">ZIP / PIN Code</label>
                    <input
                      type="text"
                      value={zipCode}
                      onChange={(e) => setZipCode(e.target.value)}
                      className="form-input"
                      pattern="^[0-9]{6}$"
                      title="Enter a 6-digit pin code"
                      required
                    />
                  </div>

                  <div style={{ display: 'flex', gap: '12px', marginTop: '10px' }}>
                    <button type="submit" className="btn btn-accent">
                      Save New Address
                    </button>
                    <button type="button" onClick={() => setIsEditingAddress(false)} className="btn btn-outline">
                      Cancel
                    </button>
                  </div>

                </form>
              )}
            </div>
          )}

          {/* ================= TAB: UPI / WALLET ================= */}
          {activeTab === 'wallet' && (
            <div className="animate-fade-in">
              <h3 style={{ fontSize: '18px', fontWeight: 700, color: 'var(--primary)', marginBottom: '24px' }}>UPI Wallet Account</h3>
              
              <div style={{
                backgroundColor: 'var(--primary)',
                color: '#fff',
                borderRadius: 'var(--radius-sm)',
                padding: '28px',
                position: 'relative',
                overflow: 'hidden',
                marginBottom: '32px'
              }}>
                <div style={{
                  position: 'absolute',
                  top: '-30px',
                  right: '-30px',
                  width: '140px',
                  height: '140px',
                  borderRadius: '50%',
                  backgroundColor: 'rgba(255,255,255,0.04)'
                }} />
                
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', zIndex: 1, position: 'relative' }}>
                  <div>
                    <span style={{ color: 'var(--accent)', fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em' }}>AVAILABLE BALANCES</span>
                    <h3 style={{ fontSize: '36px', fontFamily: 'var(--font-title)', fontWeight: 600, marginTop: '4px' }}>
                      ₹{user.walletBalance.toLocaleString('en-IN')}
                    </h3>
                  </div>
                  <div style={{ padding: '8px', backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: 'var(--radius-sm)' }}>
                    <Wallet size={24} style={{ color: 'var(--accent)' }} />
                  </div>
                </div>

                <form onSubmit={handleAddFundsSubmit} style={{ display: 'flex', gap: '10px', marginTop: '28px', zIndex: 1, position: 'relative', alignItems: 'flex-end' }}>
                  <div style={{ flex: 1 }}>
                    <label className="form-label" style={{ color: 'rgba(255,255,255,0.8)', fontSize: '12px' }}>Enter Recharge Amount (INR)</label>
                    <input
                      type="number"
                      placeholder="e.g. 2000"
                      value={addFundsInput}
                      onChange={(e) => setAddFundsInput(e.target.value)}
                      style={{
                        width: '100%',
                        padding: '10px 14px',
                        borderRadius: 'var(--radius-sm)',
                        border: '1px solid rgba(255,255,255,0.2)',
                        backgroundColor: 'rgba(255,255,255,0.1)',
                        color: '#fff',
                        outline: 'none',
                        fontSize: '14.5px'
                      }}
                      required
                    />
                  </div>
                  <button type="submit" className="btn btn-accent" style={{ padding: '10px 20px', fontSize: '14px', display: 'flex', gap: '4px' }}>
                    <PlusCircle size={15} /> Add Money
                  </button>
                </form>
              </div>

              {/* Wallet Perks info */}
              <div style={{ border: '1px solid var(--border-color)', borderRadius: 'var(--radius-sm)', padding: '20px' }}>
                <h4 style={{ fontSize: '14.5px', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--primary)', marginBottom: '8px' }}>
                  <UserCheck size={16} style={{ color: 'var(--accent)' }} /> Why use Kanha Wallet?
                </h4>
                <ul style={{ paddingLeft: '20px', fontSize: '13px', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <li><strong>Instant Refund:</strong> Wallet purchases benefit from instant cancellations and returns refunds directly loaded back.</li>
                  <li><strong>Single-Click Payments:</strong> Bypass bank network latency or OTP wait times during festive sales.</li>
                  <li><strong>Gift Vouchers:</strong> Redeem loyalty coupons directly into wallet credits.</li>
                </ul>
              </div>

            </div>
          )}

          {/* ================= TAB: MY ORDERS ================= */}
          {activeTab === 'orders' && (
            <div className="animate-fade-in">
              <h3 style={{ fontSize: '18px', fontWeight: 700, color: 'var(--primary)', marginBottom: '24px' }}>My Placed Orders</h3>

              {userOrders.length === 0 ? (
                <div style={{
                  padding: '40px',
                  textAlign: 'center',
                  color: 'var(--text-muted)',
                  border: '1px dotted var(--border-color)',
                  borderRadius: 'var(--radius-sm)'
                }}>
                  You have not placed any orders yet. Add items to your bag and check out to see them here!
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                  {userOrders.map(order => (
                    <div
                      key={order.id}
                      style={{
                        border: '1px solid var(--border-color)',
                        borderRadius: 'var(--radius-sm)',
                        overflow: 'hidden',
                        backgroundColor: '#fff'
                      }}
                    >
                      {/* Flipkart Order Header */}
                      <div style={{
                        backgroundColor: '#f8fafc',
                        padding: '12px 20px',
                        borderBottom: '1px solid var(--border-color)',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        flexWrap: 'wrap',
                        gap: '8px',
                        fontSize: '13px'
                      }}>
                        <div>
                          <span style={{ color: 'var(--text-muted)', fontSize: '11px', display: 'block' }}>ORDER PLACED</span>
                          <strong style={{ color: 'var(--text-primary)' }}>{order.orderDate}</strong>
                        </div>
                        <div>
                          <span style={{ color: 'var(--text-muted)', fontSize: '11px', display: 'block' }}>TOTAL AMOUNT</span>
                          <strong style={{ color: 'var(--text-primary)' }}>₹{order.total.toLocaleString('en-IN')}</strong>
                        </div>
                        <div>
                          <span style={{ color: 'var(--text-muted)', fontSize: '11px', display: 'block' }}>ORDER ID</span>
                          <span style={{ fontFamily: 'monospace', fontWeight: 600 }}>{order.id}</span>
                        </div>
                        <div style={{
                          padding: '4px 8px',
                          borderRadius: '2px',
                          fontSize: '11px',
                          fontWeight: 700,
                          backgroundColor: 
                            order.status === 'Delivered' ? '#dcfce7' : 
                            order.status === 'Shipped' ? '#e0f2fe' : '#fee2e2',
                          color: 
                            order.status === 'Delivered' ? 'var(--success)' : 
                            order.status === 'Shipped' ? '#0369a1' : 'var(--error)',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '4px'
                        }}>
                          <span style={{
                            width: '6px',
                            height: '6px',
                            borderRadius: '50%',
                            backgroundColor: 
                              order.status === 'Delivered' ? 'var(--success)' : 
                              order.status === 'Shipped' ? '#0369a1' : 'var(--error)',
                            display: 'inline-block'
                          }} />
                          {order.status === 'Delivered' ? 'Delivered' : order.status === 'Shipped' ? 'Shipped' : 'Ordered / Pending'}
                        </div>
                      </div>

                      {/* Items loop */}
                      <div style={{ padding: '20px' }}>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                          {order.items.map((item, idx) => (
                            <div key={idx} style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
                              <img 
                                src={item.product.images[0]} 
                                alt="" 
                                style={{ width: '48px', height: '60px', objectFit: 'cover', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-color)', backgroundColor: '#f1f5f9' }} 
                              />
                              <div style={{ flex: 1 }}>
                                <span style={{ fontSize: '13.5px', fontWeight: 600, color: 'var(--text-primary)', display: 'block' }}>{item.product.name}</span>
                                <span style={{ fontSize: '11.5px', color: 'var(--text-secondary)' }}>
                                  Size: <strong>{item.selectedSize}</strong> &nbsp;•&nbsp; Color: <strong>{item.selectedColor.name}</strong> &nbsp;•&nbsp; Qty: <strong>{item.quantity}</strong>
                                </span>
                              </div>
                              <span style={{ fontSize: '14px', fontWeight: 700, color: 'var(--text-primary)' }}>
                                ₹{(item.product.price * item.quantity).toLocaleString('en-IN')}
                              </span>
                            </div>
                          ))}
                        </div>
                        
                        {/* Footer billing details */}
                        <div style={{
                          marginTop: '20px',
                          borderTop: '1px solid var(--border-color)',
                          paddingTop: '12px',
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          fontSize: '12.5px',
                          color: 'var(--text-secondary)'
                        }}>
                          <span>Payment Method: <strong>{order.paymentMethod}</strong></span>
                          <span>Ships to: <strong>{order.shippingAddress.fullName} ({order.shippingAddress.zipCode})</strong></span>
                        </div>
                      </div>

                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

        </div>

      </div>

    </div>
  );
};
