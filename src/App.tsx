import { useState, useEffect } from 'react';
import { mockProducts } from './data/productsData';
import type { Product, CartItem, Order, User as UserType } from './types';
import { Navbar } from './components/Navbar';
import { BottomNav } from './components/BottomNav';
import { ChatWidget } from './components/ChatWidget';
import { ProductCard } from './components/ProductCard';
import { CartDrawer } from './components/CartDrawer';
import { AdminDashboard } from './components/AdminDashboard';
import { AuthModal } from './components/AuthModal';
import { ProfileView } from './components/ProfileView';
import { 
  Star, Truck, ShieldCheck, RefreshCw, ChevronRight, 
  ArrowLeft, ShoppingBag, CreditCard, CheckCircle 
} from 'lucide-react';

function App() {
  // Core Store State
  const [products, setProducts] = useState<Product[]>(() => {
    const saved = localStorage.getItem('kanha_products');
    return saved ? JSON.parse(saved) : mockProducts;
  });

  const [orders, setOrders] = useState<Order[]>(() => {
    const saved = localStorage.getItem('kanha_orders');
    return saved ? JSON.parse(saved) : [];
  });

  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('kanha_cart');
    return saved ? JSON.parse(saved) : [];
  });

  // User Accounts State
  const [currentUser, setCurrentUser] = useState<UserType | null>(() => {
    const saved = localStorage.getItem('kanha_user');
    return saved ? JSON.parse(saved) : null;
  });
  const [isAuthOpen, setIsAuthOpen] = useState(false);

  // Navigation State
  const [activeView, setActiveView] = useState<string>('home'); // home, shop, product-detail, checkout, admin, success, profile
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);
  const [justOrdered, setJustOrdered] = useState<Order | null>(null);

  // Cart Drawer State
  const [cartOpen, setCartOpen] = useState(false);
  const [discountCode, setDiscountCode] = useState('');

  // Filtering & Search State
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [priceRange, setPriceRange] = useState<number>(20000);
  const [selectedSizes, setSelectedSizes] = useState<string[]>([]);
  const [selectedColors, setSelectedColors] = useState<string[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<string>('featured');

  // Product Detail UI State
  const [activeDetailImage, setActiveDetailImage] = useState<string>('');
  const [selectedDetailSize, setSelectedDetailSize] = useState<string>('');
  const [selectedDetailColor, setSelectedDetailColor] = useState<{ name: string; value: string } | null>(null);
  const [detailQuantity, setDetailQuantity] = useState(1);
  const [reviewName, setReviewName] = useState('');
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState('');

  // Admin Login State
  const [isAdminMode, setIsAdminMode] = useState(false);

  // Checkout Form State
  const [shippingName, setShippingName] = useState('');
  const [shippingAddress, setShippingAddress] = useState('');
  const [shippingCity, setShippingCity] = useState('');
  const [shippingState, setShippingState] = useState('');
  const [shippingZip, setShippingZip] = useState('');
  const [shippingPhone, setShippingPhone] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('UPI');
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');

  // Sync user context
  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('kanha_user', JSON.stringify(currentUser));
    } else {
      localStorage.removeItem('kanha_user');
    }
  }, [currentUser]);

  // Autofill user shipping inputs when user context loads
  useEffect(() => {
    if (currentUser) {
      setShippingName(currentUser.name);
      setShippingAddress(currentUser.address.addressLine);
      setShippingCity(currentUser.address.city);
      setShippingState(currentUser.address.state);
      setShippingZip(currentUser.address.zipCode);
      setShippingPhone(currentUser.phone);
    } else {
      setShippingName('');
      setShippingAddress('');
      setShippingCity('');
      setShippingState('');
      setShippingZip('');
      setShippingPhone('');
    }
  }, [currentUser]);

  // Synchronize localStorage
  useEffect(() => {
    localStorage.setItem('kanha_products', JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem('kanha_orders', JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem('kanha_cart', JSON.stringify(cartItems));
  }, [cartItems]);

  // Sync main image for detail page
  useEffect(() => {
    if (selectedProductId) {
      const prod = products.find(p => p.id === selectedProductId);
      if (prod) {
        setActiveDetailImage(prod.images[0]);
        setSelectedDetailSize(prod.sizes[0] || 'Free Size');
        setSelectedDetailColor(prod.colors[0] || null);
        setDetailQuantity(1);
      }
    }
  }, [selectedProductId, products]);

  // Total quantity in cart
  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  // Cart operations
  const handleAddToCartQuick = (product: Product) => {
    const item: CartItem = {
      product,
      selectedSize: product.sizes[0] || 'Free Size',
      selectedColor: product.colors[0] || { name: 'Default', value: '#000' },
      quantity: 1
    };

    setCartItems(prev => {
      const existingIdx = prev.findIndex(i => 
        i.product.id === product.id && 
        i.selectedSize === item.selectedSize && 
        i.selectedColor.value === item.selectedColor.value
      );

      if (existingIdx > -1) {
        const copy = [...prev];
        copy[existingIdx].quantity += 1;
        return copy;
      }
      return [...prev, item];
    });

    setCartOpen(true);
  };

  const handleAddToCartDetail = () => {
    if (!selectedProductId) return;
    const prod = products.find(p => p.id === selectedProductId);
    if (!prod) return;

    const item: CartItem = {
      product: prod,
      selectedSize: selectedDetailSize,
      selectedColor: selectedDetailColor || { name: 'Default', value: '#000' },
      quantity: detailQuantity
    };

    setCartItems(prev => {
      const existingIdx = prev.findIndex(i => 
        i.product.id === prod.id && 
        i.selectedSize === item.selectedSize && 
        i.selectedColor.value === item.selectedColor.value
      );

      if (existingIdx > -1) {
        const copy = [...prev];
        copy[existingIdx].quantity += detailQuantity;
        return copy;
      }
      return [...prev, item];
    });

    setCartOpen(true);
  };

  const handleBuyNow = () => {
    handleAddToCartDetail();
    setCartOpen(false);
    setActiveView('checkout');
  };

  const updateCartQuantity = (idx: number, delta: number) => {
    setCartItems(prev => {
      const copy = [...prev];
      const newQty = copy[idx].quantity + delta;
      if (newQty <= 0) return prev;
      copy[idx].quantity = newQty;
      return copy;
    });
  };

  const removeFromCart = (idx: number) => {
    setCartItems(prev => prev.filter((_, i) => i !== idx));
  };

  // Filter Logic
  const filteredProducts = products.filter(p => {
    // Category filter
    if (selectedCategory !== 'All') {
      if (selectedCategory === 'Men' && p.category !== 'Men' && !p.tags?.includes('Men')) return false;
      if (selectedCategory === 'Women' && p.category !== 'Women' && !p.tags?.includes('Women')) return false;
      if (selectedCategory === 'Ethnic' && p.category !== 'Ethnic') return false;
      if (selectedCategory === 'Western' && p.category !== 'Western') return false;
      if (selectedCategory === 'Kids' && p.category !== 'Kids') return false;
    }

    // Price Filter
    if (p.price > priceRange) return false;

    // Size Filter
    if (selectedSizes.length > 0) {
      const hasSize = p.sizes.some(s => selectedSizes.includes(s));
      if (!hasSize) return false;
    }

    // Color Filter
    if (selectedColors.length > 0) {
      const hasColor = p.colors.some(c => selectedColors.includes(c.name));
      if (!hasColor) return false;
    }

    // Search query
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchName = p.name.toLowerCase().includes(q);
      const matchDesc = p.description.toLowerCase().includes(q);
      const matchTag = p.tags?.some(t => t.toLowerCase().includes(q));
      if (!matchName && !matchDesc && !matchTag) return false;
    }

    return true;
  }).sort((a, b) => {
    if (sortBy === 'price-low-high') return a.price - b.price;
    if (sortBy === 'price-high-low') return b.price - a.price;
    if (sortBy === 'rating') return b.rating - a.rating;
    return 0; // Default Featured
  });

  // Admin operations
  const handleAddProduct = (newProd: Product) => {
    setProducts(prev => [newProd, ...prev]);
  };

  const handleEditProduct = (editedProd: Product) => {
    setProducts(prev => prev.map(p => p.id === editedProd.id ? editedProd : p));
  };

  const handleDeleteProduct = (id: string) => {
    setProducts(prev => prev.filter(p => p.id !== id));
  };

  const handleUpdateOrderStatus = (orderId: string, status: 'Pending' | 'Shipped' | 'Delivered') => {
    setOrders(prev => prev.map(o => o.id === orderId ? { ...o, status } : o));
  };

  // Review submission
  const handleAddReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedProductId || !reviewName.trim() || !reviewComment.trim()) return;

    const newRev = {
      id: `rev-${Date.now()}`,
      userName: reviewName,
      rating: reviewRating,
      comment: reviewComment,
      date: new Date().toISOString().split('T')[0]
    };

    setProducts(prev => prev.map(p => {
      if (p.id === selectedProductId) {
        const updatedReviews = [newRev, ...p.reviews];
        const avgRating = Number((updatedReviews.reduce((sum, r) => sum + r.rating, 0) / updatedReviews.length).toFixed(1));
        return {
          ...p,
          reviews: updatedReviews,
          rating: avgRating
        };
      }
      return p;
    }));

    setReviewName('');
    setReviewComment('');
    setReviewRating(5);
  };

  const handleLoginSuccess = (user: UserType) => {
    setCurrentUser(user);
    setIsAuthOpen(false);
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setActiveView('home');
  };

  const handleAddWalletFunds = (amount: number) => {
    if (!currentUser) return;
    const updatedUser = {
      ...currentUser,
      walletBalance: currentUser.walletBalance + amount
    };
    setCurrentUser(updatedUser);
  };

  // Checkout submission
  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    const subtotal = cartItems.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
    let discount = 0;
    if (discountCode.toUpperCase() === 'KANHA15' && subtotal >= 4999) {
      discount = Math.round(subtotal * 0.15);
    }
    const shippingFee = subtotal > 3000 ? 0 : 150;
    const total = subtotal - discount + shippingFee;

    if (paymentMethod === 'Wallet') {
      if (!currentUser) {
        alert('Please login to checkout with wallet balance.');
        return;
      }
      if (currentUser.walletBalance < total) {
        alert('Insufficient wallet funds. Please add money via your profile dashboard.');
        return;
      }
      // Deduct wallet balance
      const updatedUser = {
        ...currentUser,
        walletBalance: currentUser.walletBalance - total
      };
      setCurrentUser(updatedUser);
    }

    const orderPayload: Order = {
      id: `KANHA-ORD-${Math.floor(100000 + Math.random() * 900000)}`,
      items: [...cartItems],
      shippingAddress: {
        fullName: shippingName,
        addressLine: shippingAddress,
        city: shippingCity,
        state: shippingState,
        zipCode: shippingZip,
        phone: shippingPhone
      },
      paymentMethod,
      subtotal,
      discount,
      shippingFee,
      total,
      status: 'Pending',
      orderDate: new Date().toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' })
    };

    // Deduct stock levels
    setProducts(prev => prev.map(p => {
      const cartItem = cartItems.find(item => item.product.id === p.id);
      if (cartItem) {
        return {
          ...p,
          stock: Math.max(0, p.stock - cartItem.quantity)
        };
      }
      return p;
    }));

    setOrders(prev => [orderPayload, ...prev]);
    setJustOrdered(orderPayload);
    setCartItems([]); // Clear bag
    setActiveView('success');

    // Reset checkout form if not logged in, otherwise keep user info
    if (!currentUser) {
      setShippingName('');
      setShippingAddress('');
      setShippingCity('');
      setShippingState('');
      setShippingZip('');
      setShippingPhone('');
    }
    setCardNumber('');
    setCardExpiry('');
    setCardCvv('');
  };

  // Color selection toggles for store filtering
  const handleColorToggle = (colorName: string) => {
    setSelectedColors(prev => 
      prev.includes(colorName) ? prev.filter(c => c !== colorName) : [...prev, colorName]
    );
  };

  // Size selection toggles for store filtering
  const handleSizeToggle = (size: string) => {
    setSelectedSizes(prev => 
      prev.includes(size) ? prev.filter(s => s !== size) : [...prev, size]
    );
  };

  const selectedProduct = products.find(p => p.id === selectedProductId);
  const relatedProducts = selectedProduct 
    ? products.filter(p => p.category === selectedProduct.category && p.id !== selectedProduct.id).slice(0, 4) 
    : [];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', backgroundColor: 'var(--bg-primary)' }}>
      {/* Top Navbar */}
      <Navbar
        activeView={activeView}
        setActiveView={setActiveView}
        cartCount={cartCount}
        onCartOpen={() => setCartOpen(true)}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        isAdminMode={isAdminMode}
        setIsAdminMode={setIsAdminMode}
        setSelectedCategory={setSelectedCategory}
        currentUser={currentUser}
        onAuthTrigger={() => setIsAuthOpen(true)}
      />

      {/* Main Container */}
      <main style={{ flex: 1, paddingBottom: '90px' }}>
        
        {/* ==================== VIEW: HOME ==================== */}
        {activeView === 'home' && (
          <div className="animate-fade-in">
            {/* Elegant Hero Banner */}
            <section style={{
              position: 'relative',
              height: '520px',
              backgroundColor: 'var(--primary)',
              backgroundImage: 'linear-gradient(to right, rgba(15, 23, 42, 0.9) 30%, rgba(15, 23, 42, 0.4)), url("https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1600&auto=format&fit=crop&q=80")',
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              display: 'flex',
              alignItems: 'center',
              color: '#fff'
            }}>
              <div className="container" style={{ width: '100%' }}>
                <div style={{ maxWidth: '600px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
                  <span style={{ 
                    color: 'var(--accent)', 
                    textTransform: 'uppercase', 
                    fontSize: '13px', 
                    fontWeight: 700, 
                    letterSpacing: '0.15em' 
                  }}>
                    Premium Heritage Couture
                  </span>
                  <h2 style={{
                    fontFamily: 'var(--font-title)',
                    fontSize: '52px',
                    lineHeight: '1.15',
                    fontWeight: 600
                  }}>
                    Timeless Elegance <br />
                    For Every Occasion.
                  </h2>
                  <p style={{ color: '#cbd5e1', fontSize: '16px', lineHeight: '1.6' }}>
                    Explore our exclusive luxury clothing collection featuring royal ethnic sarees, silk sherwanis, precision-tailored blazers, and custom kidswear.
                  </p>
                  <div style={{ display: 'flex', gap: '16px', marginTop: '10px' }}>
                    <button 
                      onClick={() => { setActiveView('shop'); setSelectedCategory('All'); }} 
                      className="btn btn-accent"
                    >
                      Shop Collection
                    </button>
                    <button 
                      onClick={() => { setActiveView('shop'); setSelectedCategory('Ethnic'); }} 
                      className="btn btn-outline"
                      style={{ color: '#fff', borderColor: '#fff' }}
                    >
                      View Ethnic Wear
                    </button>
                  </div>
                </div>
              </div>
            </section>

            {/* Trust Badges */}
            <section style={{ padding: '40px 0', borderBottom: '1px solid var(--border-color)', backgroundColor: 'var(--bg-secondary)' }}>
              <div className="container" style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                gap: '24px'
              }}>
                <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
                  <div style={{ padding: '12px', borderRadius: '50%', backgroundColor: 'var(--bg-primary)', color: 'var(--accent)' }}>
                    <Truck size={24} />
                  </div>
                  <div>
                    <h4 style={{ fontWeight: 600, fontSize: '15px' }}>Free Express Shipping</h4>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '13px' }}>On all orders exceeding ₹3,000</p>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
                  <div style={{ padding: '12px', borderRadius: '50%', backgroundColor: 'var(--bg-primary)', color: 'var(--accent)' }}>
                    <RefreshCw size={24} />
                  </div>
                  <div>
                    <h4 style={{ fontWeight: 600, fontSize: '15px' }}>7-Day Returns Policy</h4>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '13px' }}>Hassle-free sizing exchanges</p>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
                  <div style={{ padding: '12px', borderRadius: '50%', backgroundColor: 'var(--bg-primary)', color: 'var(--accent)' }}>
                    <ShieldCheck size={24} />
                  </div>
                  <div>
                    <h4 style={{ fontWeight: 600, fontSize: '15px' }}>Secure Transacting</h4>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '13px' }}>Encrypted payments via UPI & Cards</p>
                  </div>
                </div>
              </div>
            </section>

            {/* Category Directory Grid */}
            <section style={{ padding: '64px 0' }}>
              <div className="container">
                <div style={{ textAlign: 'center', marginBottom: '40px' }}>
                  <h3 style={{ fontFamily: 'var(--font-title)', fontSize: '32px', fontWeight: 600 }}>Browse Collections</h3>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '14px', marginTop: '6px' }}>Curated segments tailored for your fashion statements</p>
                </div>

                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
                  gap: '24px'
                }}>
                  {/* Card 1 */}
                  <div className="category-card" onClick={() => { setSelectedCategory('Ethnic'); setActiveView('shop'); }}>
                    <img src="https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=600&auto=format&fit=crop" className="category-card-img" alt="Ethnic wear" />
                    <div className="category-card-overlay">
                      <h4 className="category-card-title">Ethnic Couture</h4>
                      <span className="category-card-subtitle font-body">Sarees & Sherwanis</span>
                    </div>
                  </div>
                  {/* Card 2 */}
                  <div className="category-card" onClick={() => { setSelectedCategory('Women'); setActiveView('shop'); }}>
                    <img src="https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600&auto=format&fit=crop" className="category-card-img" alt="Women wear" />
                    <div className="category-card-overlay">
                      <h4 className="category-card-title">Women Collection</h4>
                      <span className="category-card-subtitle font-body">Dresses & Kurtis</span>
                    </div>
                  </div>
                  {/* Card 3 */}
                  <div className="category-card" onClick={() => { setSelectedCategory('Men'); setActiveView('shop'); }}>
                    <img src="https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?w=600&auto=format&fit=crop" className="category-card-img" alt="Men Wear" />
                    <div className="category-card-overlay">
                      <h4 className="category-card-title">Men Style</h4>
                      <span className="category-card-subtitle font-body">Blazers & Casuals</span>
                    </div>
                  </div>
                  {/* Card 4 */}
                  <div className="category-card" onClick={() => { setSelectedCategory('Kids'); setActiveView('shop'); }}>
                    <img src="https://images.unsplash.com/photo-1519457431-44ccd64a579b?w=600&auto=format&fit=crop" className="category-card-img" alt="Kids Wear" />
                    <div className="category-card-overlay">
                      <h4 className="category-card-title">Kids Boutique</h4>
                      <span className="category-card-subtitle font-body">Dungarees & Playsuits</span>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Featured Best Sellers */}
            <section style={{ padding: '64px 0', backgroundColor: 'var(--bg-secondary)', borderTop: '1px solid var(--border-color)' }}>
              <div className="container">
                <div style={{ 
                  display: 'flex', 
                  justifyContent: 'space-between', 
                  alignItems: 'flex-end',
                  marginBottom: '40px' 
                }}>
                  <div>
                    <h3 style={{ fontFamily: 'var(--font-title)', fontSize: '32px', fontWeight: 600 }}>Best Sellers</h3>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '14px', marginTop: '6px' }}>Top trending designer garments of the season</p>
                  </div>
                  <button 
                    onClick={() => { setActiveView('shop'); setSelectedCategory('All'); }} 
                    className="btn btn-text"
                    style={{ display: 'flex', alignItems: 'center', gap: '4px' }}
                  >
                    View All Products <ChevronRight size={16} />
                  </button>
                </div>

                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                  gap: '30px'
                }}>
                  {products.slice(0, 4).map(product => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      onProductClick={(id) => {
                        setSelectedProductId(id);
                        setActiveView('product-detail');
                      }}
                      onAddToCartQuick={handleAddToCartQuick}
                    />
                  ))}
                </div>
              </div>
            </section>

            {/* Review Testimonials slider */}
            <section style={{ padding: '64px 0', backgroundColor: 'var(--bg-primary)' }}>
              <div className="container" style={{ textAlign: 'center', maxWidth: '800px' }}>
                <h3 style={{ fontFamily: 'var(--font-title)', fontSize: '28px', marginBottom: '24px' }}>What Our Patrons Say</h3>
                <div className="glass" style={{ padding: '40px', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-md)', backgroundColor: '#fff' }}>
                  <div className="stars-container" style={{ justifyContent: 'center', marginBottom: '16px' }}>
                    <Star size={18} fill="currentColor" />
                    <Star size={18} fill="currentColor" />
                    <Star size={18} fill="currentColor" />
                    <Star size={18} fill="currentColor" />
                    <Star size={18} fill="currentColor" />
                  </div>
                  <p style={{
                    fontFamily: 'var(--font-title)',
                    fontSize: '18px',
                    fontStyle: 'italic',
                    lineHeight: '1.6',
                    color: 'var(--text-primary)',
                    marginBottom: '20px'
                  }}>
                    "I ordered the Banarasi Silk Saree for my mother for a housewarming function. The fabric drape was exceptionally graceful, and the gold zari shimmered perfectly under light. Kanha Collection sets the gold standard for ethnic wear."
                  </p>
                  <h5 style={{ fontSize: '14px', fontWeight: 600, color: 'var(--text-secondary)' }}>— Priyanjali S. (Kolkata)</h5>
                </div>
              </div>
            </section>
          </div>
        )}

        {/* ==================== VIEW: CATALOG SHOP ==================== */}
        {activeView === 'shop' && (
          <div className="container animate-fade-in" style={{ paddingTop: '40px' }}>
            <div style={{ display: 'flex', gap: '32px', position: 'relative' }}>
              
              {/* Sidebar Filters */}
              <aside className="hide-mobile" style={{
                width: '260px',
                flexShrink: 0,
                display: 'flex',
                flexDirection: 'column',
                gap: '28px',
                position: 'sticky',
                top: '100px',
                height: 'fit-content'
              }}>
                <div>
                  <h3 style={{ fontSize: '18px', fontWeight: 600, marginBottom: '16px', fontFamily: 'var(--font-title)' }}>Filter Products</h3>
                  
                  {/* Category Selection */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', borderBottom: '1px solid var(--border-color)', paddingBottom: '20px' }}>
                    <span style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-secondary)', textTransform: 'uppercase', marginBottom: '4px' }}>Category</span>
                    {['All', 'Ethnic', 'Western', 'Men', 'Women', 'Kids'].map(cat => (
                      <button
                        key={cat}
                        onClick={() => setSelectedCategory(cat)}
                        style={{
                          textAlign: 'left',
                          fontSize: '14px',
                          color: selectedCategory === cat ? 'var(--accent)' : 'var(--text-secondary)',
                          fontWeight: selectedCategory === cat ? 600 : 400,
                          padding: '4px 0',
                          border: 'none',
                          background: 'none'
                        }}
                      >
                        {cat === 'All' ? 'All Collections' : `${cat} Wear`}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Price Filter */}
                <div style={{ borderBottom: '1px solid var(--border-color)', paddingBottom: '20px' }}>
                  <span style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-secondary)', textTransform: 'uppercase', display: 'block', marginBottom: '12px' }}>
                    Max Price: ₹{priceRange.toLocaleString('en-IN')}
                  </span>
                  <input 
                    type="range" 
                    min="1000" 
                    max="20000" 
                    step="500" 
                    value={priceRange} 
                    onChange={(e) => setPriceRange(Number(e.target.value))} 
                    style={{ width: '100%', accentColor: 'var(--accent)' }} 
                  />
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', color: 'var(--text-muted)', marginTop: '6px' }}>
                    <span>₹1,000</span>
                    <span>₹20,000+</span>
                  </div>
                </div>

                {/* Sizes Filter */}
                <div style={{ borderBottom: '1px solid var(--border-color)', paddingBottom: '20px' }}>
                  <span style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-secondary)', textTransform: 'uppercase', display: 'block', marginBottom: '12px' }}>Sizes</span>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                    {['XS', 'S', 'M', 'L', 'XL', 'XXL', 'Free Size'].map(size => {
                      const isSelected = selectedSizes.includes(size);
                      return (
                        <button
                          key={size}
                          onClick={() => handleSizeToggle(size)}
                          style={{
                            padding: '6px 10px',
                            borderRadius: 'var(--radius-sm)',
                            border: `1.5px solid ${isSelected ? 'var(--accent)' : 'var(--border-color)'}`,
                            backgroundColor: isSelected ? 'var(--accent-light)' : 'transparent',
                            color: isSelected ? 'var(--accent)' : 'var(--text-secondary)',
                            fontSize: '12px',
                            fontWeight: 600
                          }}
                        >
                          {size}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Colors Filter */}
                <div style={{ borderBottom: '1px solid var(--border-color)', paddingBottom: '20px' }}>
                  <span style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-secondary)', textTransform: 'uppercase', display: 'block', marginBottom: '12px' }}>Colors</span>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                    {['Crimson Red', 'Royal Gold', 'Navy Blue', 'Ivory Cream', 'Stealth Black', 'Emerald Green', 'Indigo Denim', 'Blush Pink', 'Tan Brown'].map(color => {
                      const isSelected = selectedColors.includes(color);
                      return (
                        <button
                          key={color}
                          onClick={() => handleColorToggle(color)}
                          style={{
                            padding: '6px 12px',
                            borderRadius: 'var(--radius-full)',
                            border: `1.5px solid ${isSelected ? 'var(--accent)' : 'var(--border-color)'}`,
                            backgroundColor: isSelected ? 'var(--accent-light)' : '#fff',
                            color: isSelected ? 'var(--accent)' : 'var(--text-secondary)',
                            fontSize: '12px',
                            fontWeight: 500
                          }}
                        >
                          {color}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Reset Filters CTA */}
                <button 
                  onClick={() => {
                    setSelectedCategory('All');
                    setPriceRange(20000);
                    setSelectedSizes([]);
                    setSelectedColors([]);
                    setSearchQuery('');
                  }}
                  className="btn btn-sm btn-outline"
                  style={{ width: '100%' }}
                >
                  Reset All Filters
                </button>
              </aside>

              {/* Main catalog side */}
              <div style={{ flex: 1 }}>
                
                {/* Catalog Controls */}
                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: '24px',
                  backgroundColor: 'var(--bg-secondary)',
                  padding: '16px 20px',
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--border-color)',
                  gap: '12px',
                  flexWrap: 'wrap'
                }}>
                  <div style={{ fontSize: '14.5px', color: 'var(--text-secondary)' }}>
                    Showing <strong>{filteredProducts.length}</strong> products {selectedCategory !== 'All' && <span>in <strong>{selectedCategory}</strong></span>}
                  </div>

                  {/* Sorting dropdown */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span style={{ fontSize: '13px', color: 'var(--text-secondary)', fontWeight: 500 }}>Sort By</span>
                    <select 
                      value={sortBy} 
                      onChange={(e) => setSortBy(e.target.value)}
                      style={{
                        padding: '8px 12px',
                        border: '1px solid var(--border-color)',
                        borderRadius: 'var(--radius-md)',
                        fontSize: '13.5px',
                        backgroundColor: '#fff',
                        cursor: 'pointer'
                      }}
                    >
                      <option value="featured">Featured / Default</option>
                      <option value="price-low-high">Price: Low to High</option>
                      <option value="price-high-low">Price: High to Low</option>
                      <option value="rating">Patron Rating</option>
                    </select>
                  </div>
                </div>

                {/* Mobile Filter Badges */}
                <div className="hide-desktop" style={{ display: 'flex', gap: '8px', overflowX: 'auto', paddingBottom: '16px', marginBottom: '16px' }}>
                  <select 
                    value={selectedCategory} 
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    style={{ padding: '6px 12px', borderRadius: 'var(--radius-full)', border: '1px solid var(--border-color)', fontSize: '12px' }}
                  >
                    {['All', 'Ethnic', 'Western', 'Men', 'Women', 'Kids'].map(c => <option key={c} value={c}>{c} Wear</option>)}
                  </select>
                  <button 
                    onClick={() => {
                      const newPrice = priceRange === 20000 ? 5000 : 20000;
                      setPriceRange(newPrice);
                    }}
                    style={{ padding: '6px 12px', borderRadius: 'var(--radius-full)', border: '1px solid var(--border-color)', fontSize: '12px', backgroundColor: priceRange < 20000 ? 'var(--accent-light)' : '#fff' }}
                  >
                    Max ₹{priceRange.toLocaleString('en-IN')}
                  </button>
                  <button 
                    onClick={() => {
                      setSelectedCategory('All');
                      setPriceRange(20000);
                      setSelectedSizes([]);
                      setSelectedColors([]);
                    }}
                    style={{ padding: '6px 12px', borderRadius: 'var(--radius-full)', border: '1px solid var(--border-color)', fontSize: '12px' }}
                  >
                    Reset
                  </button>
                </div>

                {/* Products Grid */}
                {filteredProducts.length === 0 ? (
                  <div style={{
                    padding: '80px 24px',
                    textAlign: 'center',
                    backgroundColor: 'var(--bg-secondary)',
                    borderRadius: 'var(--radius-lg)',
                    border: '1px solid var(--border-color)'
                  }}>
                    <h3 style={{ fontFamily: 'var(--font-title)', fontSize: '22px', marginBottom: '8px' }}>No items match your query</h3>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '14px', marginBottom: '24px' }}>Try resetting size configurations or searching for different keywords.</p>
                    <button 
                      onClick={() => {
                        setSelectedCategory('All');
                        setPriceRange(20000);
                        setSelectedSizes([]);
                        setSelectedColors([]);
                        setSearchQuery('');
                      }} 
                      className="btn btn-primary"
                    >
                      Clear All Filters
                    </button>
                  </div>
                ) : (
                  <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fill, minmax(230px, 1fr))',
                    gap: '24px'
                  }}>
                    {filteredProducts.map(p => (
                      <ProductCard
                        key={p.id}
                        product={p}
                        onProductClick={(id) => {
                          setSelectedProductId(id);
                          setActiveView('product-detail');
                        }}
                        onAddToCartQuick={handleAddToCartQuick}
                      />
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* ==================== VIEW: PRODUCT DETAILS ==================== */}
        {activeView === 'product-detail' && selectedProduct && (
          <div className="container animate-fade-in" style={{ paddingTop: '40px' }}>
            {/* Back to shop link */}
            <button 
              onClick={() => setActiveView('shop')}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                color: 'var(--text-secondary)',
                fontSize: '14px',
                fontWeight: 500,
                marginBottom: '32px',
                background: 'none',
                border: 'none',
                cursor: 'pointer'
              }}
            >
              <ArrowLeft size={16} /> Back to Catalog
            </button>

            {/* Product presentation */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
              gap: '48px',
              marginBottom: '64px'
            }}>
              
              {/* Product Gallery Columns */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                {/* Main Large Display Image */}
                <div style={{
                  height: '460px',
                  borderRadius: 'var(--radius-lg)',
                  overflow: 'hidden',
                  backgroundColor: '#f1f5f9',
                  border: '1px solid var(--border-color)'
                }}>
                  <img 
                    src={activeDetailImage || selectedProduct.images[0]} 
                    alt={selectedProduct.name} 
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
                  />
                </div>
                {/* Thumbnail Selectors */}
                {selectedProduct.images.length > 1 && (
                  <div style={{ display: 'flex', gap: '12px' }}>
                    {selectedProduct.images.map((img, idx) => (
                      <button
                        key={idx}
                        onClick={() => setActiveDetailImage(img)}
                        style={{
                          width: '70px',
                          height: '80px',
                          borderRadius: 'var(--radius-md)',
                          overflow: 'hidden',
                          border: `2px solid ${activeDetailImage === img ? 'var(--accent)' : 'transparent'}`,
                          backgroundColor: '#f1f5f9'
                        }}
                      >
                        <img src={img} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Product Info Column */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                <div>
                  <span style={{ color: 'var(--accent)', fontSize: '12px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                    {selectedProduct.category} COLLECTION
                  </span>
                  <h2 style={{ fontFamily: 'var(--font-title)', fontSize: '32px', fontWeight: 600, color: 'var(--primary)', marginTop: '4px', lineHeight: '1.25' }}>
                    {selectedProduct.name}
                  </h2>
                </div>

                {/* Rating summary */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <div className="stars-container">
                    <Star size={16} fill="currentColor" />
                    <span style={{ fontWeight: 600, fontSize: '15px', color: 'var(--text-primary)', marginLeft: '2px' }}>
                      {selectedProduct.rating}
                    </span>
                  </div>
                  <span style={{ color: 'var(--text-muted)', fontSize: '13.5px' }}>
                    | &nbsp;&nbsp;{selectedProduct.reviews.length} customer review{selectedProduct.reviews.length !== 1 ? 's' : ''}
                  </span>
                </div>

                {/* Pricing tags */}
                <div style={{ display: 'flex', alignItems: 'baseline', gap: '12px' }}>
                  <span style={{ fontSize: '26px', fontWeight: 700, color: 'var(--primary)' }}>
                    ₹{selectedProduct.price.toLocaleString('en-IN')}
                  </span>
                  {selectedProduct.originalPrice && (
                    <>
                      <span style={{ fontSize: '18px', color: 'var(--text-muted)', textDecoration: 'line-through' }}>
                        ₹{selectedProduct.originalPrice.toLocaleString('en-IN')}
                      </span>
                      <span style={{ fontSize: '14px', color: 'var(--error)', fontWeight: 700, backgroundColor: 'var(--error-bg)', padding: '2px 8px', borderRadius: 'var(--radius-sm)' }}>
                        Save ₹{(selectedProduct.originalPrice - selectedProduct.price).toLocaleString('en-IN')}
                      </span>
                    </>
                  )}
                </div>

                {/* Description snippet */}
                <p style={{ color: 'var(--text-secondary)', fontSize: '15px', lineHeight: '1.6' }}>
                  {selectedProduct.description}
                </p>

                {/* Colors Select */}
                <div>
                  <span style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-secondary)', display: 'block', marginBottom: '8px' }}>
                    Select Color: <strong>{selectedDetailColor?.name}</strong>
                  </span>
                  <div style={{ display: 'flex', gap: '10px' }}>
                    {selectedProduct.colors.map((color, idx) => (
                      <button
                        key={idx}
                        onClick={() => setSelectedDetailColor(color)}
                        title={color.name}
                        style={{
                          width: '24px',
                          height: '24px',
                          borderRadius: '50%',
                          backgroundColor: color.value,
                          border: `2px solid ${selectedDetailColor?.value === color.value ? 'var(--primary)' : 'var(--border-color)'}`,
                          boxShadow: selectedDetailColor?.value === color.value ? '0 0 0 2px #fff inset' : 'none',
                          cursor: 'pointer'
                        }}
                      />
                    ))}
                  </div>
                </div>

                {/* Sizes Select */}
                <div>
                  <span style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-secondary)', display: 'block', marginBottom: '8px' }}>
                    Select Size: <strong>{selectedDetailSize}</strong>
                  </span>
                  <div style={{ display: 'flex', gap: '8px' }}>
                    {selectedProduct.sizes.map((sz, idx) => (
                      <button
                        key={idx}
                        onClick={() => setSelectedDetailSize(sz)}
                        style={{
                          padding: '8px 16px',
                          fontSize: '13px',
                          fontWeight: 600,
                          borderRadius: 'var(--radius-md)',
                          border: `1.5px solid ${selectedDetailSize === sz ? 'var(--accent)' : 'var(--border-color)'}`,
                          backgroundColor: selectedDetailSize === sz ? 'var(--accent-light)' : 'transparent',
                          color: selectedDetailSize === sz ? 'var(--accent)' : 'var(--text-secondary)',
                          cursor: 'pointer',
                          transition: 'var(--transition-fast)'
                        }}
                      >
                        {sz}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Quantity and Actions */}
                <div style={{ display: 'flex', gap: '16px', alignItems: 'center', marginTop: '12px' }}>
                  {/* Quantity Counter */}
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    border: '1.5px solid var(--border-color)',
                    borderRadius: 'var(--radius-md)',
                    padding: '4px'
                  }}>
                    <button 
                      onClick={() => setDetailQuantity(q => Math.max(1, q - 1))}
                      style={{ padding: '6px 12px', fontWeight: 'bold' }}
                    >
                      -
                    </button>
                    <span style={{ width: '32px', textAlign: 'center', fontWeight: 600 }}>{detailQuantity}</span>
                    <button 
                      onClick={() => setDetailQuantity(q => q + 1)}
                      style={{ padding: '6px 12px', fontWeight: 'bold' }}
                    >
                      +
                    </button>
                  </div>

                  {/* Add to Cart */}
                  <button 
                    onClick={handleAddToCartDetail} 
                    className="btn btn-primary"
                    style={{ flex: 1, gap: '8px' }}
                  >
                    Add to Bag <ShoppingBag size={18} />
                  </button>

                  {/* Buy Now */}
                  <button 
                    onClick={handleBuyNow} 
                    className="btn btn-accent"
                    style={{ flex: 1 }}
                  >
                    Buy It Now
                  </button>
                </div>

                {/* Stock alert */}
                <p style={{
                  fontSize: '12.5px',
                  color: selectedProduct.stock <= 5 ? 'var(--error)' : 'var(--success)',
                  fontWeight: 600,
                  marginTop: '4px'
                }}>
                  {selectedProduct.stock === 0 ? 'Out of stock' : selectedProduct.stock <= 5 ? `Hurry! Only ${selectedProduct.stock} items remaining in stock` : 'In stock (ships within 24 hours)'}
                </p>

                {/* Info accordions */}
                <div style={{ marginTop: '20px', borderTop: '1px solid var(--border-color)' }}>
                  <div className="accordion">
                    <div className="accordion-header">
                      <span>Fabric Details & Washing Instructions</span>
                    </div>
                    <div className="accordion-content">
                      Premium blend fabrics, handwoven in Varanasi / craft centers. Dry clean only is highly recommended for silk designs and sherwanis to retain shine and embellishment integrity.
                    </div>
                  </div>
                  <div className="accordion">
                    <div className="accordion-header">
                      <span>Express Shipping & Return Rules</span>
                    </div>
                    <div className="accordion-content">
                      Free shipping across India for cart totals exceeding ₹3000. 7-day hassle free exchange window if size doesn't fit correctly. Tags must remain attached.
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Related products recommendations */}
            {relatedProducts.length > 0 && (
              <section style={{ borderTop: '1px solid var(--border-color)', paddingTop: '56px', marginBottom: '64px' }}>
                <h3 style={{ fontFamily: 'var(--font-title)', fontSize: '26px', fontWeight: 600, marginBottom: '32px' }}>You May Also Like</h3>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))', gap: '28px' }}>
                  {relatedProducts.map(p => (
                    <ProductCard
                      key={p.id}
                      product={p}
                      onProductClick={(id) => {
                        setSelectedProductId(id);
                        setActiveView('product-detail');
                      }}
                      onAddToCartQuick={handleAddToCartQuick}
                    />
                  ))}
                </div>
              </section>
            )}

            {/* Reviews list and builder form */}
            <section style={{ borderTop: '1px solid var(--border-color)', paddingTop: '56px' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '48px' }}>
                
                {/* Reviews List */}
                <div>
                  <h3 style={{ fontFamily: 'var(--font-title)', fontSize: '24px', fontWeight: 600, marginBottom: '24px' }}>
                    Customer Reviews ({selectedProduct.reviews.length})
                  </h3>
                  
                  {selectedProduct.reviews.length === 0 ? (
                    <p style={{ color: 'var(--text-muted)', fontStyle: 'italic' }}>No reviews have been written for this product yet. Be the first to review!</p>
                  ) : (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                      {selectedProduct.reviews.map(rev => (
                        <div key={rev.id} style={{
                          backgroundColor: 'var(--bg-secondary)',
                          padding: '20px',
                          borderRadius: 'var(--radius-md)',
                          border: '1px solid var(--border-color)',
                          boxShadow: 'var(--shadow-sm)'
                        }}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                            <strong style={{ fontSize: '14.5px', color: 'var(--text-primary)' }}>{rev.userName}</strong>
                            <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>{rev.date}</span>
                          </div>
                          <div className="stars-container" style={{ fontSize: '11px', marginBottom: '8px' }}>
                            {Array.from({ length: 5 }).map((_, i) => (
                              <Star key={i} size={11} fill={i < rev.rating ? 'currentColor' : 'none'} />
                            ))}
                          </div>
                          <p style={{ fontSize: '13.5px', color: 'var(--text-secondary)', lineHeight: '1.5' }}>
                            {rev.comment}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Add Review Form */}
                <div className="glass" style={{ padding: '28px', borderRadius: 'var(--radius-lg)', backgroundColor: '#fff', border: '1px solid var(--border-color)', height: 'fit-content' }}>
                  <h4 style={{ fontFamily: 'var(--font-title)', fontSize: '18px', fontWeight: 600, marginBottom: '16px' }}>Submit Your Rating</h4>
                  <form onSubmit={handleAddReview} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                    
                    <div className="form-group" style={{ marginBottom: 0 }}>
                      <label className="form-label">Full Name</label>
                      <input 
                        type="text" 
                        value={reviewName} 
                        onChange={(e) => setReviewName(e.target.value)} 
                        className="form-input" 
                        placeholder="e.g. Rahul Verma" 
                        required 
                      />
                    </div>

                    <div className="form-group" style={{ marginBottom: 0 }}>
                      <label className="form-label">Rating Score</label>
                      <select 
                        value={reviewRating} 
                        onChange={(e) => setReviewRating(Number(e.target.value))} 
                        className="form-input"
                        style={{ cursor: 'pointer' }}
                      >
                        <option value="5">5 Stars - Exceptional Quality</option>
                        <option value="4">4 Stars - Very Good</option>
                        <option value="3">3 Stars - Average Fit</option>
                        <option value="2">2 Stars - Below Expectation</option>
                        <option value="1">1 Star - Disappointed</option>
                      </select>
                    </div>

                    <div className="form-group" style={{ marginBottom: 0 }}>
                      <label className="form-label">Comments / Feedback</label>
                      <textarea 
                        value={reviewComment} 
                        onChange={(e) => setReviewComment(e.target.value)} 
                        className="form-input" 
                        style={{ minHeight: '80px', resize: 'vertical' }} 
                        placeholder="Share details about size, material feel, delivery speeds..." 
                        required 
                      />
                    </div>

                    <button type="submit" className="btn btn-accent" style={{ marginTop: '4px' }}>
                      Publish Review
                    </button>
                  </form>
                </div>
              </div>
            </section>
          </div>
        )}

        {/* ==================== VIEW: CHECKOUT ==================== */}
        {activeView === 'checkout' && (
          <div className="container animate-fade-in" style={{ paddingTop: '40px' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '48px' }}>
              
              {/* Checkout Form */}
              <div>
                <h3 style={{ fontFamily: 'var(--font-title)', fontSize: '26px', fontWeight: 600, marginBottom: '24px' }}>
                  Shipping Information
                </h3>
                <form onSubmit={handlePlaceOrder} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  
                  <div className="form-group" style={{ marginBottom: 0 }}>
                    <label className="form-label">Customer Full Name</label>
                    <input 
                      type="text" 
                      value={shippingName} 
                      onChange={(e) => setShippingName(e.target.value)} 
                      className="form-input" 
                      placeholder="e.g. Rahul Kumar" 
                      required 
                    />
                  </div>

                  <div className="form-group" style={{ marginBottom: 0 }}>
                    <label className="form-label">Complete Shipping Address</label>
                    <input 
                      type="text" 
                      value={shippingAddress} 
                      onChange={(e) => setShippingAddress(e.target.value)} 
                      className="form-input" 
                      placeholder="Flat No, Building, Street Address" 
                      required 
                    />
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                    <div className="form-group" style={{ marginBottom: 0 }}>
                      <label className="form-label">City</label>
                      <input 
                        type="text" 
                        value={shippingCity} 
                        onChange={(e) => setShippingCity(e.target.value)} 
                        className="form-input" 
                        placeholder="e.g. Mumbai" 
                        required 
                      />
                    </div>
                    <div className="form-group" style={{ marginBottom: 0 }}>
                      <label className="form-label">State</label>
                      <input 
                        type="text" 
                        value={shippingState} 
                        onChange={(e) => setShippingState(e.target.value)} 
                        className="form-input" 
                        placeholder="e.g. Maharashtra" 
                        required 
                      />
                    </div>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                    <div className="form-group" style={{ marginBottom: 0 }}>
                      <label className="form-label">Postal PIN Code</label>
                      <input 
                        type="text" 
                        value={shippingZip} 
                        onChange={(e) => setShippingZip(e.target.value)} 
                        className="form-input" 
                        placeholder="e.g. 400001" 
                        pattern="^[0-9]{6}$"
                        title="Please enter a valid 6 digit zip code"
                        required 
                      />
                    </div>
                    <div className="form-group" style={{ marginBottom: 0 }}>
                      <label className="form-label">Phone Number</label>
                      <input 
                        type="tel" 
                        value={shippingPhone} 
                        onChange={(e) => setShippingPhone(e.target.value)} 
                        className="form-input" 
                        placeholder="e.g. 9876543210" 
                        pattern="^[0-9]{10}$"
                        title="Please enter a valid 10 digit phone number"
                        required 
                      />
                    </div>
                  </div>

                  {/* Payment Methods */}
                  <div style={{ marginTop: '16px', borderTop: '1px solid var(--border-color)', paddingTop: '20px' }}>
                    <h4 style={{ fontSize: '16px', fontWeight: 600, marginBottom: '12px' }}>Payment Mode</h4>
                    
                    <div style={{ display: 'flex', gap: '12px', marginBottom: '20px', flexWrap: 'wrap' }}>
                      {['UPI', 'Card', 'COD', ...(currentUser ? ['Wallet'] : [])].map(method => (
                        <button
                          key={method}
                          type="button"
                          onClick={() => setPaymentMethod(method)}
                          style={{
                            flex: 1,
                            minWidth: '90px',
                            padding: '12px',
                            borderRadius: 'var(--radius-md)',
                            border: `1.5px solid ${paymentMethod === method ? 'var(--accent)' : 'var(--border-color)'}`,
                            backgroundColor: paymentMethod === method ? 'var(--accent-light)' : 'transparent',
                            color: paymentMethod === method ? 'var(--accent)' : 'var(--text-secondary)',
                            fontWeight: 600,
                            fontSize: '13.5px',
                            cursor: 'pointer'
                          }}
                        >
                          {method === 'COD' ? 'Cash on Delivery' : method === 'Card' ? 'Credit/Debit Card' : method === 'Wallet' ? 'Kanha Wallet Balance' : 'UPI / GPay'}
                        </button>
                      ))}
                    </div>

                    {/* Conditional Payment fields */}
                    {paymentMethod === 'Wallet' && currentUser && (
                      <div className="animate-fade-in" style={{ padding: '16px', backgroundColor: 'var(--bg-primary)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)', fontSize: '13.5px', marginBottom: '16px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                          <span>Wallet Balance:</span>
                          <strong style={{ color: currentUser.walletBalance >= (cartItems.reduce((sum, item) => sum + (item.product.price * item.quantity), 0) - (discountCode.toUpperCase() === 'KANHA15' && cartItems.reduce((sum, item) => sum + (item.product.price * item.quantity), 0) >= 4999 ? Math.round(cartItems.reduce((sum, item) => sum + (item.product.price * item.quantity), 0) * 0.15) : 0) + (cartItems.reduce((sum, item) => sum + (item.product.price * item.quantity), 0) > 3000 ? 0 : 150)) ? 'var(--success)' : 'var(--error)' }}>
                            ₹{currentUser.walletBalance.toLocaleString('en-IN')}
                          </strong>
                        </div>
                        {currentUser.walletBalance < (cartItems.reduce((sum, item) => sum + (item.product.price * item.quantity), 0) - (discountCode.toUpperCase() === 'KANHA15' && cartItems.reduce((sum, item) => sum + (item.product.price * item.quantity), 0) >= 4999 ? Math.round(cartItems.reduce((sum, item) => sum + (item.product.price * item.quantity), 0) * 0.15) : 0) + (cartItems.reduce((sum, item) => sum + (item.product.price * item.quantity), 0) > 3000 ? 0 : 150)) ? (
                          <p style={{ color: 'var(--error)', fontSize: '11px', marginTop: '6px', fontWeight: 600 }}>
                            ⚠️ Insufficient wallet funds. Please add money via your profile dashboard.
                          </p>
                        ) : (
                          <p style={{ color: 'var(--success)', fontSize: '11.5px', marginTop: '6px', fontWeight: 600 }}>
                            ✓ Sufficient credits available. Funds will be deducted from your wallet balance.
                          </p>
                        )}
                      </div>
                    )}

                    {paymentMethod === 'Card' && (
                      <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '12px', padding: '16px', backgroundColor: 'var(--bg-primary)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)' }}>
                        <div className="form-group" style={{ marginBottom: 0 }}>
                          <label className="form-label" style={{ fontSize: '12px' }}>Card Number</label>
                          <input 
                            type="text" 
                            value={cardNumber} 
                            onChange={(e) => setCardNumber(e.target.value)} 
                            className="form-input" 
                            placeholder="1234 5678 9012 3456" 
                            required 
                          />
                        </div>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                          <div className="form-group" style={{ marginBottom: 0 }}>
                            <label className="form-label" style={{ fontSize: '12px' }}>Expiration Date</label>
                            <input 
                              type="text" 
                              value={cardExpiry} 
                              onChange={(e) => setCardExpiry(e.target.value)} 
                              className="form-input" 
                              placeholder="MM/YY" 
                              required 
                            />
                          </div>
                          <div className="form-group" style={{ marginBottom: 0 }}>
                            <label className="form-label" style={{ fontSize: '12px' }}>CVV Security Code</label>
                            <input 
                              type="password" 
                              value={cardCvv} 
                              onChange={(e) => setCardCvv(e.target.value)} 
                              className="form-input" 
                              placeholder="123" 
                              maxLength={3}
                              required 
                            />
                          </div>
                        </div>
                      </div>
                    )}

                    {paymentMethod === 'UPI' && (
                      <div className="animate-fade-in" style={{ padding: '16px', backgroundColor: 'var(--bg-primary)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)', fontSize: '13px', color: 'var(--text-secondary)' }}>
                        <p style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                          <CreditCard size={16} /> Scan QR or pay via UPI ID at the next step. Order ships instantly!
                        </p>
                      </div>
                    )}

                    {paymentMethod === 'COD' && (
                      <div className="animate-fade-in" style={{ padding: '16px', backgroundColor: 'var(--bg-primary)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)', fontSize: '13px', color: 'var(--text-secondary)' }}>
                        <p>Pay cash to the courier agent upon arrival of your package. Additional handling fees apply.</p>
                      </div>
                    )}
                  </div>

                  <button 
                    type="submit" 
                    className="btn btn-accent" 
                    disabled={paymentMethod === 'Wallet' && currentUser !== null && currentUser.walletBalance < (cartItems.reduce((sum, item) => sum + (item.product.price * item.quantity), 0) - (discountCode.toUpperCase() === 'KANHA15' && cartItems.reduce((sum, item) => sum + (item.product.price * item.quantity), 0) >= 4999 ? Math.round(cartItems.reduce((sum, item) => sum + (item.product.price * item.quantity), 0) * 0.15) : 0) + (cartItems.reduce((sum, item) => sum + (item.product.price * item.quantity), 0) > 3000 ? 0 : 150))}
                    style={{ 
                      width: '100%', 
                      padding: '14px', 
                      fontSize: '16px', 
                      fontWeight: 700, 
                      marginTop: '16px',
                      opacity: (paymentMethod === 'Wallet' && currentUser !== null && currentUser.walletBalance < (cartItems.reduce((sum, item) => sum + (item.product.price * item.quantity), 0) - (discountCode.toUpperCase() === 'KANHA15' && cartItems.reduce((sum, item) => sum + (item.product.price * item.quantity), 0) >= 4999 ? Math.round(cartItems.reduce((sum, item) => sum + (item.product.price * item.quantity), 0) * 0.15) : 0) + (cartItems.reduce((sum, item) => sum + (item.product.price * item.quantity), 0) > 3000 ? 0 : 150))) ? 0.5 : 1,
                      cursor: (paymentMethod === 'Wallet' && currentUser !== null && currentUser.walletBalance < (cartItems.reduce((sum, item) => sum + (item.product.price * item.quantity), 0) - (discountCode.toUpperCase() === 'KANHA15' && cartItems.reduce((sum, item) => sum + (item.product.price * item.quantity), 0) >= 4999 ? Math.round(cartItems.reduce((sum, item) => sum + (item.product.price * item.quantity), 0) * 0.15) : 0) + (cartItems.reduce((sum, item) => sum + (item.product.price * item.quantity), 0) > 3000 ? 0 : 150))) ? 'not-allowed' : 'pointer'
                    }}
                  >
                    Confirm & Place Order (₹{(cartItems.reduce((sum, item) => sum + (item.product.price * item.quantity), 0) - (discountCode.toUpperCase() === 'KANHA15' && cartItems.reduce((sum, item) => sum + (item.product.price * item.quantity), 0) >= 4999 ? Math.round(cartItems.reduce((sum, item) => sum + (item.product.price * item.quantity), 0) * 0.15) : 0) + (cartItems.reduce((sum, item) => sum + (item.product.price * item.quantity), 0) > 3000 ? 0 : 150)).toLocaleString('en-IN')})
                  </button>
                </form>
              </div>

              {/* Order summary card */}
              <div style={{ height: 'fit-content', position: 'sticky', top: '100px' }}>
                <h3 style={{ fontFamily: 'var(--font-title)', fontSize: '26px', fontWeight: 600, marginBottom: '24px' }}>
                  Order Summary
                </h3>
                <div style={{ backgroundColor: 'var(--bg-secondary)', padding: '24px', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-color)', boxShadow: 'var(--shadow-sm)' }}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', maxHeight: '280px', overflowY: 'auto', marginBottom: '20px', paddingRight: '8px' }}>
                    {cartItems.map((item, idx) => (
                      <div key={idx} style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                        <img 
                          src={item.product.images[0]} 
                          alt="" 
                          style={{ width: '48px', height: '60px', objectFit: 'cover', borderRadius: 'var(--radius-sm)', backgroundColor: '#f1f5f9' }} 
                        />
                        <div style={{ flex: 1 }}>
                          <span style={{ fontSize: '13.5px', fontWeight: 600, display: 'block', color: 'var(--text-primary)' }}>{item.product.name}</span>
                          <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>
                            Qty {item.quantity} • {item.selectedSize} / {item.selectedColor.name}
                          </span>
                        </div>
                        <span style={{ fontSize: '14px', fontWeight: 600 }}>
                          ₹{(item.product.price * item.quantity).toLocaleString('en-IN')}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Calculations */}
                  {(() => {
                    const subtotal = cartItems.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
                    let discount = 0;
                    if (discountCode.toUpperCase() === 'KANHA15' && subtotal >= 4999) {
                      discount = Math.round(subtotal * 0.15);
                    }
                    const shippingFee = subtotal > 3000 ? 0 : 150;
                    const total = subtotal - discount + shippingFee;

                    return (
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', borderTop: '1px solid var(--border-color)', paddingTop: '16px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13.5px', color: 'var(--text-secondary)' }}>
                          <span>Subtotal</span>
                          <span>₹{subtotal.toLocaleString('en-IN')}</span>
                        </div>
                        {discount > 0 && (
                          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13.5px', color: 'var(--success)', fontWeight: 500 }}>
                            <span>Discount (KANHA15)</span>
                            <span>-₹{discount.toLocaleString('en-IN')}</span>
                          </div>
                        )}
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13.5px', color: 'var(--text-secondary)' }}>
                          <span>Shipping Fee</span>
                          <span>{shippingFee === 0 ? 'FREE' : `₹${shippingFee}`}</span>
                        </div>
                        <div style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          fontSize: '16px',
                          fontWeight: 700,
                          color: 'var(--primary)',
                          borderTop: '1px solid var(--border-color)',
                          paddingTop: '12px',
                          marginTop: '4px'
                        }}>
                          <span>Total to Pay</span>
                          <span>₹{total.toLocaleString('en-IN')}</span>
                        </div>
                      </div>
                    );
                  })()}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ==================== VIEW: CHECKOUT SUCCESS ==================== */}
        {activeView === 'success' && justOrdered && (
          <div className="container animate-fade-in" style={{ paddingTop: '80px', paddingBottom: '80px', textAlign: 'center', maxWidth: '580px' }}>
            <div style={{
              backgroundColor: 'var(--bg-secondary)',
              padding: '48px',
              borderRadius: 'var(--radius-lg)',
              border: '1px solid var(--border-color)',
              boxShadow: 'var(--shadow-xl)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '20px'
            }}>
              <div style={{ color: 'var(--success)' }}>
                <CheckCircle size={64} fill="var(--success-bg)" />
              </div>
              <h2 style={{ fontFamily: 'var(--font-title)', fontSize: '32px', fontWeight: 600 }}>Order Confirmed!</h2>
              <p style={{ color: 'var(--text-secondary)', fontSize: '15px', lineHeight: '1.6' }}>
                Thank you for shopping at Kanha Collection. We have registered your order under <strong>{justOrdered.id}</strong>. A receipt email has been sent to your registered address.
              </p>

              <div style={{
                width: '100%',
                backgroundColor: 'var(--bg-primary)',
                padding: '20px',
                borderRadius: 'var(--radius-md)',
                border: '1px solid var(--border-color)',
                textAlign: 'left',
                display: 'flex',
                flexDirection: 'column',
                gap: '8px',
                fontSize: '13.5px'
              }}>
                <div><strong>Shipped to:</strong> {justOrdered.shippingAddress.fullName}</div>
                <div><strong>Delivery Address:</strong> {justOrdered.shippingAddress.addressLine}, {justOrdered.shippingAddress.city}, {justOrdered.shippingAddress.state} - {justOrdered.shippingAddress.zipCode}</div>
                <div><strong>Total Paid:</strong> ₹{justOrdered.total.toLocaleString('en-IN')} via {justOrdered.paymentMethod}</div>
                <div><strong>Estimated Delivery:</strong> 3 - 5 business days</div>
              </div>

              <button 
                onClick={() => {
                  setActiveView('home');
                  setJustOrdered(null);
                }} 
                className="btn btn-primary"
                style={{ width: '100%', marginTop: '8px' }}
              >
                Continue Shopping
              </button>
            </div>
          </div>
        )}

        {/* ==================== VIEW: ADMIN DASHBOARD ==================== */}
        {activeView === 'admin' && isAdminMode && (
          <AdminDashboard
            products={products}
            orders={orders}
            onAddProduct={handleAddProduct}
            onEditProduct={handleEditProduct}
            onDeleteProduct={handleDeleteProduct}
            onUpdateOrderStatus={handleUpdateOrderStatus}
          />
        )}

        {/* ==================== VIEW: PATRON PROFILE ==================== */}
        {activeView === 'profile' && currentUser && (
          <ProfileView
            user={currentUser}
            orders={orders}
            onAddWalletFunds={handleAddWalletFunds}
            onLogout={handleLogout}
            onContinueShopping={() => setActiveView('shop')}
            onUpdateUser={(updatedUser) => setCurrentUser(updatedUser)}
          />
        )}

        {/* Global Boutique Footer */}
        <footer style={{
          backgroundColor: 'var(--primary)',
          color: '#fff',
          padding: '48px 0',
          marginTop: '64px',
          borderTop: '3px solid var(--accent)',
          fontSize: '14px'
        }}>
          <div className="container" style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '32px'
          }}>
            <div>
              <h4 style={{ fontFamily: 'var(--font-title)', fontSize: '20px', color: 'var(--accent)', marginBottom: '16px' }}>Kanha Collection</h4>
              <p style={{ color: '#94a3b8', lineHeight: '1.6' }}>
                Your premium destination for bespoke ethnic wear and modern western couture. Experience heritage quality with every drape.
              </p>
            </div>
            <div>
              <h4 style={{ fontSize: '14px', fontWeight: 600, marginBottom: '16px', letterSpacing: '0.05em', color: 'var(--accent)' }}>BOUTIQUE LOCATION</h4>
              <p style={{ color: '#cbd5e1', lineHeight: '1.6' }}>
                Mahadeva road, Near Bajaj Agency,<br />
                Siwan, Bihar - 841226
              </p>
            </div>
            <div>
              <h4 style={{ fontSize: '14px', fontWeight: 600, marginBottom: '16px', letterSpacing: '0.05em', color: 'var(--accent)' }}>CUSTOMER CARE</h4>
              <p style={{ color: '#cbd5e1', lineHeight: '1.6' }}>
                Mobile: <strong>+91 8002960165</strong><br />
                Email: support@kanhacollection.com<br />
                Support Desk: 24/7 Live Support Chat
              </p>
            </div>
          </div>
          <div className="container" style={{
            borderTop: '1px solid rgba(255,255,255,0.08)',
            marginTop: '32px',
            paddingTop: '24px',
            textAlign: 'center',
            color: '#64748b',
            fontSize: '12px'
          }}>
            © {new Date().getFullYear()} Kanha Collection Boutique. All rights reserved.
          </div>
        </footer>

      </main>

      {/* Cart Drawer Slideout */}
      <CartDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        cartItems={cartItems}
        updateQuantity={updateCartQuantity}
        removeFromCart={removeFromCart}
        onCheckout={() => {
          setCartOpen(false);
          setActiveView('checkout');
        }}
        discountCode={discountCode}
        setDiscountCode={setDiscountCode}
      />

      {/* Mobile Bottom Navigation */}
      <BottomNav
        activeView={activeView}
        setActiveView={setActiveView}
        isAdminMode={isAdminMode}
        setSelectedCategory={setSelectedCategory}
      />

      {/* Live Support Chat Button/Widget */}
      <ChatWidget />

      {/* Authentication Modal Overlay */}
      <AuthModal
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
        onLoginSuccess={handleLoginSuccess}
      />
    </div>
  );
}

export default App;
