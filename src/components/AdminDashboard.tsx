import React, { useState } from 'react';
import { Plus, Trash2, Edit2, Package, IndianRupee, ShoppingCart, AlertTriangle, X, Check } from 'lucide-react';
import type { Product, Order } from '../types';

interface AdminDashboardProps {
  products: Product[];
  orders: Order[];
  onAddProduct: (product: Product) => void;
  onEditProduct: (product: Product) => void;
  onDeleteProduct: (id: string) => void;
  onUpdateOrderStatus: (orderId: string, status: 'Pending' | 'Shipped' | 'Delivered') => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  products,
  orders,
  onAddProduct,
  onEditProduct,
  onDeleteProduct,
  onUpdateOrderStatus,
}) => {
  const [activeTab, setActiveTab] = useState<'inventory' | 'orders'>('inventory');
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  // Form states
  const [name, setName] = useState('');
  const [price, setPrice] = useState(0);
  const [originalPrice, setOriginalPrice] = useState(0);
  const [description, setDescription] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [category, setCategory] = useState<'Men' | 'Women' | 'Kids' | 'Ethnic' | 'Western'>('Ethnic');
  const [sizesInput, setSizesInput] = useState('M, L, XL');
  const [colorsInput, setColorsInput] = useState('Classic Red:#990000, Ivory Cream:#FFFFF0');
  const [stock, setStock] = useState(10);

  // Statistics
  const totalRevenue = orders.reduce((sum, order) => sum + order.total, 0);
  const lowStockCount = products.filter(p => p.stock <= 5).length;
  const totalProducts = products.length;

  const handleOpenAddModal = () => {
    setName('');
    setPrice(0);
    setOriginalPrice(0);
    setDescription('');
    setImageUrl('https://images.unsplash.com/photo-1596783074918-c84cb06531ca?w=800&auto=format&fit=crop&q=80');
    setCategory('Ethnic');
    setSizesInput('M, L, XL');
    setColorsInput('Crimson Red:#990000, Royal Gold:#D4AF37');
    setStock(10);
    setEditingProduct(null);
    setShowAddModal(true);
  };

  const handleOpenEditModal = (p: Product) => {
    setEditingProduct(p);
    setName(p.name);
    setPrice(p.price);
    setOriginalPrice(p.originalPrice || 0);
    setDescription(p.description);
    setImageUrl(p.images[0] || '');
    setCategory(p.category);
    setSizesInput(p.sizes.join(', '));
    setColorsInput(p.colors.map(c => `${c.name}:${c.value}`).join(', '));
    setStock(p.stock);
    setShowAddModal(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const parsedSizes = sizesInput.split(',').map(s => s.trim()).filter(Boolean);
    const parsedColors = colorsInput.split(',').map(c => {
      const parts = c.split(':');
      return {
        name: parts[0]?.trim() || 'Color',
        value: parts[1]?.trim() || '#000000'
      };
    }).filter(Boolean);

    const productPayload: Product = {
      id: editingProduct ? editingProduct.id : `prod-${Date.now()}`,
      name,
      price: Number(price),
      originalPrice: originalPrice ? Number(originalPrice) : undefined,
      description,
      images: [imageUrl],
      category,
      sizes: parsedSizes,
      colors: parsedColors,
      rating: editingProduct ? editingProduct.rating : 5.0,
      reviews: editingProduct ? editingProduct.reviews : [],
      stock: Number(stock),
      isNew: editingProduct ? editingProduct.isNew : true,
    };

    if (editingProduct) {
      onEditProduct(productPayload);
    } else {
      onAddProduct(productPayload);
    }

    setShowAddModal(false);
  };

  return (
    <div className="container animate-fade-in" style={{ minHeight: '80vh', paddingBottom: '80px', paddingTop: '40px' }}>
      {/* Page Title */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
        <div>
          <h2 style={{ fontFamily: 'var(--font-title)', fontSize: '32px', fontWeight: 700, color: 'var(--primary)' }}>
            Merchant Dashboard
          </h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>Welcome back, Kanha Collection Admin</p>
        </div>
        <button onClick={handleOpenAddModal} className="btn btn-accent" style={{ gap: '6px' }}>
          <Plus size={18} /> Add New Product
        </button>
      </div>

      {/* Quick Statistics Panels */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
        gap: '20px',
        marginBottom: '40px'
      }}>
        {/* Stat 1 */}
        <div style={{
          backgroundColor: 'var(--bg-secondary)',
          borderRadius: 'var(--radius-lg)',
          padding: '24px',
          border: '1px solid var(--border-color)',
          display: 'flex',
          alignItems: 'center',
          gap: '16px',
          boxShadow: 'var(--shadow-sm)'
        }}>
          <div style={{ padding: '12px', borderRadius: 'var(--radius-md)', backgroundColor: 'var(--accent-light)', color: 'var(--accent)' }}>
            <IndianRupee size={24} />
          </div>
          <div>
            <span style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>Total Revenue</span>
            <h3 style={{ fontSize: '22px', fontWeight: 700, marginTop: '2px' }}>₹{totalRevenue.toLocaleString('en-IN')}</h3>
          </div>
        </div>

        {/* Stat 2 */}
        <div style={{
          backgroundColor: 'var(--bg-secondary)',
          borderRadius: 'var(--radius-lg)',
          padding: '24px',
          border: '1px solid var(--border-color)',
          display: 'flex',
          alignItems: 'center',
          gap: '16px',
          boxShadow: 'var(--shadow-sm)'
        }}>
          <div style={{ padding: '12px', borderRadius: 'var(--radius-md)', backgroundColor: '#e0f2fe', color: '#0284c7' }}>
            <ShoppingCart size={24} />
          </div>
          <div>
            <span style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>Total Orders</span>
            <h3 style={{ fontSize: '22px', fontWeight: 700, marginTop: '2px' }}>{orders.length}</h3>
          </div>
        </div>

        {/* Stat 3 */}
        <div style={{
          backgroundColor: 'var(--bg-secondary)',
          borderRadius: 'var(--radius-lg)',
          padding: '24px',
          border: '1px solid var(--border-color)',
          display: 'flex',
          alignItems: 'center',
          gap: '16px',
          boxShadow: 'var(--shadow-sm)'
        }}>
          <div style={{ padding: '12px', borderRadius: 'var(--radius-md)', backgroundColor: '#fef3c7', color: '#d97706' }}>
            <Package size={24} />
          </div>
          <div>
            <span style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>Active Items</span>
            <h3 style={{ fontSize: '22px', fontWeight: 700, marginTop: '2px' }}>{totalProducts}</h3>
          </div>
        </div>

        {/* Stat 4 */}
        <div style={{
          backgroundColor: 'var(--bg-secondary)',
          borderRadius: 'var(--radius-lg)',
          padding: '24px',
          border: '1px solid var(--border-color)',
          display: 'flex',
          alignItems: 'center',
          gap: '16px',
          boxShadow: 'var(--shadow-sm)'
        }}>
          <div style={{ 
            padding: '12px', 
            borderRadius: 'var(--radius-md)', 
            backgroundColor: lowStockCount > 0 ? 'var(--error-bg)' : '#dcfce7', 
            color: lowStockCount > 0 ? 'var(--error)' : 'var(--success)' 
          }}>
            <AlertTriangle size={24} />
          </div>
          <div>
            <span style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>Low Stock Alert</span>
            <h3 style={{ fontSize: '22px', fontWeight: 700, marginTop: '2px' }}>{lowStockCount}</h3>
          </div>
        </div>
      </div>

      {/* Tabs Menu */}
      <div style={{
        display: 'flex',
        borderBottom: '1px solid var(--border-color)',
        marginBottom: '28px',
        gap: '24px'
      }}>
        <button
          onClick={() => setActiveTab('inventory')}
          style={{
            padding: '12px 8px',
            fontSize: '15px',
            fontWeight: 600,
            color: activeTab === 'inventory' ? 'var(--accent)' : 'var(--text-secondary)',
            borderBottom: activeTab === 'inventory' ? '2.5px solid var(--accent)' : '2.5px solid transparent',
            marginBottom: '-1px'
          }}
        >
          Product Inventory ({products.length})
        </button>
        <button
          onClick={() => setActiveTab('orders')}
          style={{
            padding: '12px 8px',
            fontSize: '15px',
            fontWeight: 600,
            color: activeTab === 'orders' ? 'var(--accent)' : 'var(--text-secondary)',
            borderBottom: activeTab === 'orders' ? '2.5px solid var(--accent)' : '2.5px solid transparent',
            marginBottom: '-1px'
          }}
        >
          Customer Orders ({orders.length})
        </button>
      </div>

      {/* Tab 1: Product Inventory List */}
      {activeTab === 'inventory' && (
        <div style={{
          backgroundColor: 'var(--bg-secondary)',
          borderRadius: 'var(--radius-lg)',
          border: '1px solid var(--border-color)',
          overflow: 'hidden',
          boxShadow: 'var(--shadow-sm)'
        }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '14px' }}>
            <thead>
              <tr style={{ backgroundColor: 'var(--bg-primary)', borderBottom: '1px solid var(--border-color)', color: 'var(--text-secondary)' }}>
                <th style={{ padding: '16px 24px' }}>Product Details</th>
                <th style={{ padding: '16px 24px' }}>Category</th>
                <th style={{ padding: '16px 24px' }}>Price</th>
                <th style={{ padding: '16px 24px' }}>Stock Status</th>
                <th style={{ padding: '16px 24px', textAlign: 'right' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.map(p => (
                <tr key={p.id} style={{ borderBottom: '1px solid var(--border-color)', transition: 'var(--transition-fast)' }}>
                  {/* Name and Image */}
                  <td style={{ padding: '16px 24px', display: 'flex', alignItems: 'center', gap: '16px' }}>
                    <img 
                      src={p.images[0]} 
                      alt={p.name} 
                      style={{ width: '48px', height: '48px', objectFit: 'cover', borderRadius: 'var(--radius-md)', backgroundColor: '#f1f5f9' }} 
                    />
                    <div>
                      <span style={{ fontWeight: 600, display: 'block', color: 'var(--text-primary)' }}>{p.name}</span>
                      <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>ID: {p.id}</span>
                    </div>
                  </td>
                  {/* Category */}
                  <td style={{ padding: '16px 24px', color: 'var(--text-secondary)' }}>{p.category}</td>
                  {/* Price */}
                  <td style={{ padding: '16px 24px', fontWeight: 600 }}>₹{p.price.toLocaleString('en-IN')}</td>
                  {/* Stock Status */}
                  <td style={{ padding: '16px 24px' }}>
                    {p.stock <= 5 ? (
                      <span style={{ color: 'var(--error)', backgroundColor: 'var(--error-bg)', padding: '4px 8px', borderRadius: 'var(--radius-sm)', fontSize: '11px', fontWeight: 600 }}>
                        Low Stock ({p.stock})
                      </span>
                    ) : (
                      <span style={{ color: 'var(--success)', backgroundColor: '#dcfce7', padding: '4px 8px', borderRadius: 'var(--radius-sm)', fontSize: '11px', fontWeight: 600 }}>
                        In Stock ({p.stock})
                      </span>
                    )}
                  </td>
                  {/* Actions */}
                  <td style={{ padding: '16px 24px', textAlign: 'right' }}>
                    <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end' }}>
                      <button 
                        onClick={() => handleOpenEditModal(p)} 
                        title="Edit Details"
                        style={{ color: '#0284c7' }}
                      >
                        <Edit2 size={16} />
                      </button>
                      <button 
                        onClick={() => {
                          if (confirm(`Are you sure you want to delete ${p.name}?`)) {
                            onDeleteProduct(p.id);
                          }
                        }} 
                        title="Delete Product"
                        style={{ color: 'var(--error)' }}
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Tab 2: Customer Orders Log */}
      {activeTab === 'orders' && (
        <div style={{
          backgroundColor: 'var(--bg-secondary)',
          borderRadius: 'var(--radius-lg)',
          border: '1px solid var(--border-color)',
          overflow: 'hidden',
          boxShadow: 'var(--shadow-sm)'
        }}>
          {orders.length === 0 ? (
            <div style={{ padding: '40px', textAlign: 'center', color: 'var(--text-muted)' }}>
              No orders have been received yet. Place orders via checkout to see them here!
            </div>
          ) : (
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '14px' }}>
              <thead>
                <tr style={{ backgroundColor: 'var(--bg-primary)', borderBottom: '1px solid var(--border-color)', color: 'var(--text-secondary)' }}>
                  <th style={{ padding: '16px 24px' }}>Order ID & Date</th>
                  <th style={{ padding: '16px 24px' }}>Customer Info</th>
                  <th style={{ padding: '16px 24px' }}>Items Summary</th>
                  <th style={{ padding: '16px 24px' }}>Total Amount</th>
                  <th style={{ padding: '16px 24px' }}>Status</th>
                  <th style={{ padding: '16px 24px', textAlign: 'right' }}>Status Update</th>
                </tr>
              </thead>
              <tbody>
                {orders.map(order => (
                  <tr key={order.id} style={{ borderBottom: '1px solid var(--border-color)' }}>
                    {/* Order ID */}
                    <td style={{ padding: '16px 24px' }}>
                      <span style={{ fontWeight: 600, display: 'block', color: 'var(--text-primary)' }}>{order.id}</span>
                      <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>{order.orderDate}</span>
                    </td>
                    {/* Customer */}
                    <td style={{ padding: '16px 24px' }}>
                      <span style={{ display: 'block', fontWeight: 500 }}>{order.shippingAddress.fullName}</span>
                      <span style={{ fontSize: '11px', color: 'var(--text-secondary)', display: 'block' }}>
                        {order.shippingAddress.city}, {order.shippingAddress.state}
                      </span>
                    </td>
                    {/* Items Summary */}
                    <td style={{ padding: '16px 24px', color: 'var(--text-secondary)' }}>
                      {order.items.map((item, idx) => (
                        <div key={idx} style={{ fontSize: '12.5px' }}>
                          {item.product.name} (x{item.quantity}) - {item.selectedSize}/{item.selectedColor.name}
                        </div>
                      ))}
                    </td>
                    {/* Total Amount */}
                    <td style={{ padding: '16px 24px', fontWeight: 600 }}>₹{order.total.toLocaleString('en-IN')}</td>
                    {/* Status badge */}
                    <td style={{ padding: '16px 24px' }}>
                      <span style={{
                        padding: '4px 8px',
                        borderRadius: 'var(--radius-sm)',
                        fontSize: '11px',
                        fontWeight: 600,
                        backgroundColor: 
                          order.status === 'Delivered' ? '#dcfce7' : 
                          order.status === 'Shipped' ? '#e0f2fe' : '#fee2e2',
                        color: 
                          order.status === 'Delivered' ? 'var(--success)' : 
                          order.status === 'Shipped' ? '#0369a1' : 'var(--error)',
                      }}>
                        {order.status}
                      </span>
                    </td>
                    {/* Status updater */}
                    <td style={{ padding: '16px 24px', textAlign: 'right' }}>
                      <div style={{ display: 'flex', gap: '6px', justifyContent: 'flex-end' }}>
                        {order.status === 'Pending' && (
                          <button 
                            onClick={() => onUpdateOrderStatus(order.id, 'Shipped')}
                            className="btn btn-sm btn-outline"
                            style={{ padding: '4px 8px', fontSize: '11px', display: 'flex', gap: '3px', border: '1px solid #0369a1', color: '#0369a1' }}
                          >
                            Ship Order
                          </button>
                        )}
                        {order.status === 'Shipped' && (
                          <button 
                            onClick={() => onUpdateOrderStatus(order.id, 'Delivered')}
                            className="btn btn-sm btn-outline"
                            style={{ padding: '4px 8px', fontSize: '11px', display: 'flex', gap: '3px', border: '1px solid var(--success)', color: 'var(--success)' }}
                          >
                            Mark Delivered
                          </button>
                        )}
                        {order.status === 'Delivered' && (
                          <span style={{ fontSize: '11.5px', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '2px' }}>
                            <Check size={14} style={{ color: 'var(--success)' }} /> Completed
                          </span>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}

      {/* Add / Edit Product Modal */}
      {showAddModal && (
        <div style={{
          position: 'fixed',
          inset: 0,
          backgroundColor: 'rgba(0,0,0,0.5)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 999,
          padding: '24px'
        }}>
          <div className="glass animate-fade-in" style={{
            backgroundColor: '#fff',
            padding: '28px',
            borderRadius: 'var(--radius-lg)',
            width: '100%',
            maxWidth: '540px',
            maxHeight: '90vh',
            overflowY: 'auto',
            boxShadow: 'var(--shadow-xl)',
            border: '1px solid var(--border-color)'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <h3 style={{ fontFamily: 'var(--font-title)', fontSize: '22px', fontWeight: 600 }}>
                {editingProduct ? 'Modify Product Details' : 'Register New Inventory Item'}
              </h3>
              <button onClick={() => setShowAddModal(false)} style={{ color: 'var(--text-primary)' }}>
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {/* Product Title */}
              <div className="form-group" style={{ marginBottom: 0 }}>
                <label className="form-label">Product Name</label>
                <input 
                  type="text" 
                  value={name} 
                  onChange={(e) => setName(e.target.value)} 
                  className="form-input" 
                  placeholder="e.g. Royal Golden Silk Sherwani" 
                  required 
                />
              </div>

              {/* Pricing Grid */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                <div className="form-group" style={{ marginBottom: 0 }}>
                  <label className="form-label">Sale Price (INR)</label>
                  <input 
                    type="number" 
                    value={price} 
                    onChange={(e) => setPrice(Number(e.target.value))} 
                    className="form-input" 
                    required 
                  />
                </div>
                <div className="form-group" style={{ marginBottom: 0 }}>
                  <label className="form-label">Original Price (for discount tag)</label>
                  <input 
                    type="number" 
                    value={originalPrice} 
                    onChange={(e) => setOriginalPrice(Number(e.target.value))} 
                    className="form-input" 
                  />
                </div>
              </div>

              {/* Image URL & Stock */}
              <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '16px' }}>
                <div className="form-group" style={{ marginBottom: 0 }}>
                  <label className="form-label">Product Image URL</label>
                  <input 
                    type="text" 
                    value={imageUrl} 
                    onChange={(e) => setImageUrl(e.target.value)} 
                    className="form-input" 
                    placeholder="Unsplash / external image link" 
                    required 
                  />
                </div>
                <div className="form-group" style={{ marginBottom: 0 }}>
                  <label className="form-label">Stock Quantity</label>
                  <input 
                    type="number" 
                    value={stock} 
                    onChange={(e) => setStock(Number(e.target.value))} 
                    className="form-input" 
                    required 
                  />
                </div>
              </div>

              {/* Category */}
              <div className="form-group" style={{ marginBottom: 0 }}>
                <label className="form-label">Category</label>
                <select 
                  value={category} 
                  onChange={(e) => setCategory(e.target.value as any)} 
                  className="form-input"
                  style={{ cursor: 'pointer' }}
                >
                  <option value="Ethnic">Ethnic Wear</option>
                  <option value="Western">Western Wear</option>
                  <option value="Men">Men Casual/Formal</option>
                  <option value="Women">Women Casual/Formal</option>
                  <option value="Kids">Kids Wear</option>
                </select>
              </div>

              {/* Sizing inputs */}
              <div className="form-group" style={{ marginBottom: 0 }}>
                <label className="form-label">Available Sizes (Comma-separated)</label>
                <input 
                  type="text" 
                  value={sizesInput} 
                  onChange={(e) => setSizesInput(e.target.value)} 
                  className="form-input" 
                  placeholder="e.g. S, M, L, XL" 
                />
              </div>

              {/* Colors inputs */}
              <div className="form-group" style={{ marginBottom: 0 }}>
                <label className="form-label">Available Colors (Format: ColorName:HexValue, separate by commas)</label>
                <input 
                  type="text" 
                  value={colorsInput} 
                  onChange={(e) => setColorsInput(e.target.value)} 
                  className="form-input" 
                  placeholder="e.g. Amber:#B45309, Ivory:#FFFFF0" 
                />
              </div>

              {/* Description */}
              <div className="form-group" style={{ marginBottom: 0 }}>
                <label className="form-label">Description</label>
                <textarea 
                  value={description} 
                  onChange={(e) => setDescription(e.target.value)} 
                  className="form-input" 
                  style={{ minHeight: '80px', resize: 'vertical' }} 
                  placeholder="Tell customers about fabric, stitching style, washing instructions..." 
                  required 
                />
              </div>

              {/* Actions */}
              <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end', marginTop: '12px' }}>
                <button 
                  type="button" 
                  onClick={() => setShowAddModal(false)}
                  className="btn btn-outline"
                >
                  Cancel
                </button>
                <button 
                  type="submit" 
                  className="btn btn-accent"
                >
                  Save Product
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
