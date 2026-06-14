import { useState } from 'react';
import Header from './components/Header';
import BottomNav from './components/BottomNav';
import HomeView from './components/HomeView';
import ProductDetailView from './components/ProductDetailView';
import CartView from './components/CartView';
import ProfileView from './components/ProfileView';
import AssistantChat from './components/AssistantChat';
import WhatsAppModal from './components/WhatsAppModal';
import UploadShoeModal from './components/UploadShoeModal';
import { PRODUCTS, INITIAL_USER, ACTIVE_ORDERS } from './data';
import { Product, CartItem, Colorway, User, Order } from './types';
import { Sparkles, X, Heart, ShieldAlert, BadgeCheck, Store, Sparkle, Eye } from 'lucide-react';

const MALL_BACKGROUNDS = [
  {
    name: 'Luxury Boutique Display',
    url: 'https://images.unsplash.com/photo-1528698827591-e19ccd7bc23d?auto=format&fit=crop&w=1800&q=80',
    desc: 'Elite bright retail shelving showcase',
  },
  {
    name: 'Modern Sneaker Atrium',
    url: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=1800&q=80',
    desc: 'Stylish collection array wall',
  },
  {
    name: 'Glow Shoe Exhibition',
    url: 'https://images.unsplash.com/photo-1620138546344-7b2c08516ed5?auto=format&fit=crop&w=1800&q=80',
    desc: 'High-contrast boutique environment design',
  },
  {
    name: 'Grand Premium Mall',
    url: 'https://images.unsplash.com/photo-1511556532299-8f662fc26c06?auto=format&fit=crop&w=1800&q=80',
    desc: 'Luxury architectural center showcase background',
  },
];

export default function App() {
  // Screens state: 'home' | 'cart' | 'profile' | 'detail'
  const [currentScreen, setCurrentScreen] = useState<'home' | 'cart' | 'profile' | 'detail'>('home');
  const [productsList, setProductsList] = useState<Product[]>(PRODUCTS);
  const [selectedProduct, setSelectedProduct] = useState<Product>(PRODUCTS[0]);
  
  // Custom background mall parameters
  const [mallBgUrl, setMallBgUrl] = useState<string>(MALL_BACKGROUNDS[1].url);
  const [bgOpacity, setBgOpacity] = useState<number>(0.10); // Elevated premium default for instant Sneaker Atrium design presence
  const [isAtmosphereControlOpen, setIsAtmosphereControlOpen] = useState(false);
  
  // Interactive E-commerce state
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>(['skechers-imported-classic', 'neon-flux-high']);
  const [activeOrders, setActiveOrders] = useState<Order[]>(ACTIVE_ORDERS);
  const [user, setUser] = useState<User>(INITIAL_USER);

  // Miscellaneous modal overlays
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [isWhatsAppOpen, setIsWhatsAppOpen] = useState(false);
  const [isUploadOpen, setIsUploadOpen] = useState(false);
  const [whatsAppProduct, setWhatsAppProduct] = useState<Product | null>(null);

  const handleOpenWhatsAppModal = (product: Product | null) => {
    setWhatsAppProduct(product);
    setIsWhatsAppOpen(true);
  };

  const handleUploadProduct = (newProduct: Product) => {
    setProductsList((prev) => [newProduct, ...prev]);
  };

  const handleDeleteProduct = (productId: string) => {
    setProductsList((prev) => prev.filter((p) => p.id !== productId));
    // Clear item from cart if deleted to stay in perfect sync
    setCartItems((prev) => prev.filter((item) => item.product.id !== productId));
    if (selectedProduct?.id === productId) {
      const remaining = productsList.filter((p) => p.id !== productId);
      if (remaining.length > 0) {
        setSelectedProduct(remaining[0]);
      }
      handleNavigate('home');
    }
  };

  // Filter configuration categories
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState<number>(350);

  // Navigate function matching standard applet guidelines
  const handleNavigate = (screen: 'home' | 'cart' | 'profile' | 'detail') => {
    setCurrentScreen(screen);
    // Smooth scroll back to standard ceiling
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectProduct = (product: Product) => {
    setSelectedProduct(product);
    handleNavigate('detail');
  };

  // Toggle wishlist favorites
  const handleToggleWishlist = (productId: string) => {
    setWishlist((prev) => 
      prev.includes(productId) 
        ? prev.filter(id => id !== productId) 
        : [...prev, productId]
    );
  };

  // Add item to bag
  const handleAddToCart = (product: Product, color: Colorway, size: number) => {
    const itemUniqueId = `${product.id}-${size}-${color.name.toLowerCase().replace(/\s+/g, '-')}`;
    
    setCartItems((prev) => {
      const existsIdx = prev.findIndex(item => item.id === itemUniqueId);
      if (existsIdx > -1) {
        const cloned = [...prev];
        cloned[existsIdx].quantity += 1;
        return cloned;
      } else {
        return [
          ...prev,
          {
            id: itemUniqueId,
            product,
            selectedColor: color,
            selectedSize: size,
            quantity: 1,
          }
        ];
      }
    });

    // Award loyalty point signals for configuring catalog items
    setUser((prev) => ({
      ...prev,
      points: prev.points + 25, // +25 points for interactive bags
    }));
  };

  // Buy Now direct checkouts
  const handleBuyNow = (product: Product, color: Colorway, size: number) => {
    handleAddToCart(product, color, size);
    handleNavigate('cart');
  };

  // Alter quantitative details inside checkout bag
  const handleUpdateQty = (cartItemId: string, delta: number) => {
    setCartItems((prev) => {
      return prev.map((item) => {
        if (item.id === cartItemId) {
          const newQty = item.quantity + delta;
          return { ...item, quantity: newQty > 0 ? newQty : 1 };
        }
        return item;
      });
    });
  };

  // Delete item from cart bag
  const handleRemoveItem = (cartItemId: string) => {
    setCartItems((prev) => prev.filter(item => item.id !== cartItemId));
  };

  // Handle final checkout confirmation overlay
  const [checkoutSuccessDetails, setCheckoutSuccessDetails] = useState<{
    orderNumber: string;
    total: number;
    pointsEarned: number;
  } | null>(null);

  const handleCheckoutFinished = (subtotal: number, discount: number, tax: number, total: number) => {
    const orderNumStr = `SP-${Math.floor(10000 + Math.random() * 90000)}`;
    const newPointsEarned = Math.round(total * 0.5); // 1 point for every 2 dollars spent

    // Create a new real order with current cart items
    const newOrder: Order = {
      id: `ord-${Date.now()}`,
      orderNumber: `Order #${orderNumStr}`,
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      total,
      status: 'Processing',
      arrivalEst: 'Arriving In 2 Days',
      imageUrl: cartItems[0]?.product.image,
      items: [...cartItems],
    };

    // Update active shipments
    setActiveOrders((prev) => [newOrder, ...prev]);

    // Track points and clean operational bags
    setUser((prev) => ({
      ...prev,
      points: prev.points + newPointsEarned,
    }));

    setCheckoutSuccessDetails({
      orderNumber: orderNumStr,
      total,
      pointsEarned: newPointsEarned,
    });

    setCartItems([]);
  };

  // Loyalty rewards point deductions
  const handleRedeemPoints = (cost: number) => {
    setUser((prev) => ({
      ...prev,
      points: Math.max(0, prev.points - cost),
    }));
  };

  // Clear live active orders from user logs
  const handleClearActiveOrders = () => {
    setActiveOrders([]);
  };

  // Brands filter options
  const brandsList = ['AURA SPORT', 'IMPACT LABS', 'SWIFT ATHLETICS', 'ZENITH TRAIL', 'ELITE PERFORMANCE SERIES'];

  const filteredProductsBySidebar = productsList.filter((product) => {
    const matchesBrand = selectedBrands.length === 0 || selectedBrands.includes(product.brand);
    const matchesPrice = product.price <= priceRange;
    return matchesBrand && matchesPrice;
  });

  return (
    <div className="min-h-screen bg-slate-50 text-gray-900 pb-32 relative overflow-x-hidden">
      
      {/* High-Performance Atmospheric Shoes Shopping Mall Background Picture */}
      <div 
        className="fixed inset-0 z-0 bg-cover bg-center bg-no-repeat pointer-events-none transition-all duration-700 ease-in-out"
        style={{ 
          backgroundImage: `url('${mallBgUrl}')`,
          opacity: bgOpacity,
          filter: 'blur-[0.5px]',
        }}
      />
      
      {/* Dynamic Header */}
      <Header 
        cartCount={cartItems.reduce((acc, item) => acc + item.quantity, 0)}
        currentScreen={currentScreen}
        onNavigate={handleNavigate}
        onOpenSearch={() => {
          handleNavigate('home');
          // Focus search field on mobile automatically
          setTimeout(() => {
            const searchField = document.querySelector('input[placeholder*="Search"]') as HTMLInputElement;
            if (searchField) searchField.focus();
          }, 300);
        }}
        onOpenSidebar={() => setIsFilterOpen(true)}
      />

      {/* Sidebar Filter Overlay Drawer */}
      {isFilterOpen && (
        <div className="fixed inset-0 z-[100] bg-gray-950/70 backdrop-blur-md flex justify-end">
          <div className="bg-white w-full max-w-sm h-full p-6 flex flex-col justify-between overflow-y-auto animate-slideLeft text-left">
            <div>
              <div className="flex justify-between items-center mb-6">
                <div>
                  <h4 className="font-display font-[800] text-gray-950 text-lg">Catalog Filters</h4>
                  <p className="text-[10px] text-gray-500 font-medium">Fine precision shoe specifications</p>
                </div>
                <button 
                  onClick={() => setIsFilterOpen(false)}
                  className="p-1.5 rounded-full bg-slate-100 hover:bg-slate-200 cursor-pointer"
                >
                  <X className="w-5 h-5 text-gray-600" />
                </button>
              </div>

              {/* Price range selector */}
              <div className="space-y-3 mb-8">
                <div className="flex justify-between text-xs font-bold text-gray-900 uppercase">
                  <span>Price Cap limit</span>
                  <span className="text-primary">${priceRange}</span>
                </div>
                <input 
                  type="range"
                  min="150"
                  max="350"
                  step="10"
                  value={priceRange}
                  onChange={(e) => setPriceRange(parseInt(e.target.value))}
                  className="w-full h-1 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-primary" 
                />
                <div className="flex justify-between text-[10px] text-gray-400 font-semibold select-none">
                  <span>Min $150</span>
                  <span>Max $350</span>
                </div>
              </div>

              {/* Brands Checkboxes list */}
              <div className="space-y-3">
                <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-widest leading-none select-none">
                  SELECT SNEAKER ORIGIN BRANDS
                </label>
                <div className="space-y-2.5">
                  {brandsList.map((brand) => (
                    <label key={brand} className="flex items-center gap-3 text-xs font-semibold text-gray-700 cursor-pointer select-none">
                      <input 
                        type="checkbox"
                        checked={selectedBrands.includes(brand)}
                        onChange={(e) => {
                          if (e.target.checked) {
                            setSelectedBrands((prev) => [...prev, brand]);
                          } else {
                            setSelectedBrands((prev) => prev.filter(b => b !== brand));
                          }
                        }}
                        className="rounded border-slate-300 text-primary focus:ring-primary w-4.5 h-4.5 cursor-pointer"
                      />
                      <span>{brand}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Mall Background Atmosphere Config */}
              <div className="mt-8 pt-6 border-t border-slate-100 space-y-4">
                <div className="flex items-center gap-1.5 justify-between">
                  <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest leading-none select-none">
                    MALL ATMOSPHERE THEME
                  </span>
                  <span className="text-[9px] font-black text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded uppercase">NEW</span>
                </div>
                
                <div className="space-y-2">
                  <span className="text-[10px] text-gray-400 font-medium">Select background mall picture:</span>
                  <div className="grid grid-cols-2 gap-2">
                    {MALL_BACKGROUNDS.map((bg) => (
                      <button
                        key={bg.url}
                        type="button"
                        onClick={() => setMallBgUrl(bg.url)}
                        title={bg.desc}
                        className={`p-2.5 rounded-xl border text-[10px] font-bold transition-all text-left truncate cursor-pointer ${
                          mallBgUrl === bg.url 
                            ? 'border-emerald-500 bg-emerald-50 text-emerald-950 font-extrabold shadow-sm' 
                            : 'border-slate-200 hover:border-slate-300 text-gray-700 hover:bg-slate-50'
                        }`}
                      >
                        {bg.name}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between text-[10px] font-bold text-gray-400 uppercase">
                    <span>Background Visibility</span>
                    <span className="text-emerald-700 font-extrabold">{Math.round(bgOpacity * 100)}%</span>
                  </div>
                  <input 
                    type="range"
                    min="0"
                    max="0.40"
                    step="0.02"
                    value={bgOpacity}
                    onChange={(e) => setBgOpacity(parseFloat(e.target.value))}
                    className="w-full h-1 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-emerald-600" 
                  />
                  <div className="flex justify-between text-[9px] text-gray-400 font-semibold select-none">
                    <span>Hidden (0%)</span>
                    <span>Vibrant (40%)</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-slate-100 space-y-3">
              <div className="text-[10px] text-gray-400 font-semibold mb-2">
                Found {filteredProductsBySidebar.length} matching sneakers in stock
              </div>
              
              <button 
                onClick={() => {
                  setSelectedBrands([]);
                  setPriceRange(350);
                }}
                className="w-full bg-slate-100 hover:bg-slate-200 text-gray-800 font-bold py-3 rounded-xl text-xs uppercase tracking-wider cursor-pointer"
              >
                Clear all configs
              </button>
              
              <button 
                onClick={() => setIsFilterOpen(false)}
                className="w-full bg-primary hover:bg-primary-hover text-white font-bold py-3 rounded-xl text-xs uppercase tracking-wider cursor-pointer shadow-md"
              >
                Apply Filters
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Checkout Receipt Completion Overlay Pop-up Modal */}
      {checkoutSuccessDetails && (
        <div className="fixed inset-0 z-[110] bg-gray-950/75 backdrop-blur-md flex items-center justify-center p-5">
          <div className="bg-white rounded-3xl w-full max-w-sm p-6 text-center animate-scaleUp">
            
            <div className="w-16 h-16 bg-emerald-50 rounded-full flex items-center justify-center mx-auto mb-4 text-emerald-500 select-none">
              <BadgeCheck className="w-10 h-10 fill-emerald-50" />
            </div>

            <div className="flex items-center gap-1.5 justify-center mb-1">
              <Sparkles className="w-4 h-4 text-yellow-500 fill-yellow-500" />
              <h3 className="font-display font-[800] text-gray-950 text-xl tracking-tight leading-none">Order Dispatched!</h3>
            </div>
            
            <p className="text-gray-500 text-xs font-semibold leading-relaxed mb-4">
              Your elite footprint is secure with order code <span className="text-gray-950 font-extrabold font-mono text-xs">#{checkoutSuccessDetails.orderNumber}</span>.
            </p>

            {/* Loyalty bonus rewards readout */}
            <div className="bg-slate-50 border border-slate-100 rounded-2xl p-4.5 mb-6 text-left space-y-2">
              <div className="flex justify-between items-center text-xs font-bold text-gray-900 border-b border-gray-100/50 pb-2">
                <span>Loyalty reward bonus:</span>
                <span className="text-primary">+{checkoutSuccessDetails.pointsEarned} pts Earned</span>
              </div>
              <p className="text-[10px] text-gray-500 leading-relaxed font-semibold">
                This transaction has updated your VIP balance! Toggle your profile screen to review rewards vouchers or active shipment paths.
              </p>
            </div>

            <button 
              onClick={() => {
                setCheckoutSuccessDetails(null);
                handleNavigate('profile');
              }}
              className="w-full bg-gray-900 hover:bg-gray-800 text-white font-bold h-12 rounded-xl text-xs uppercase tracking-widest cursor-pointer"
            >
              Order Tracking Screen
            </button>
          </div>
        </div>
      )}

      {/* Core Screen Router Section */}
      <main className="pt-24 min-h-[75vh] border-t" style={{ borderColor: '#102820' }}>
        {currentScreen === 'home' && (
          <HomeView 
            products={selectedBrands.length > 0 || priceRange < 350 ? filteredProductsBySidebar : productsList}
            onSelectProduct={handleSelectProduct}
            onShopNowWithWhatsApp={handleOpenWhatsAppModal}
            wishlist={wishlist}
            onToggleWishlist={handleToggleWishlist}
            onFilterSidebar={() => setIsFilterOpen(true)}
            onOpenUploadModal={() => setIsUploadOpen(true)}
            onDeleteProduct={handleDeleteProduct}
          />
        )}

        {currentScreen === 'detail' && (
          <ProductDetailView 
            product={selectedProduct}
            onAddToCart={handleAddToCart}
            onBuyNow={handleBuyNow}
            onWhatsAppCheckout={handleOpenWhatsAppModal}
            wishlist={wishlist}
            onToggleWishlist={handleToggleWishlist}
            onBack={() => handleNavigate('home')}
            onDeleteProduct={handleDeleteProduct}
          />
        )}

        {currentScreen === 'cart' && (
          <CartView 
            cartItems={cartItems}
            onUpdateQty={handleUpdateQty}
            onRemoveItem={handleRemoveItem}
            onCheckout={handleCheckoutFinished}
            onNavigateHome={() => handleNavigate('home')}
          />
        )}

        {currentScreen === 'profile' && (
          <ProfileView 
            user={user}
            activeOrders={activeOrders}
            onRedeemPoints={handleRedeemPoints}
            onClearActiveOrders={handleClearActiveOrders}
          />
        )}
      </main>

      {/* WhatsApp Modal Popup Screen */}
      <WhatsAppModal 
        isOpen={isWhatsAppOpen}
        onClose={() => setIsWhatsAppOpen(false)}
        product={whatsAppProduct}
        onGoHome={() => {
          handleNavigate('home');
          setIsWhatsAppOpen(false);
        }}
      />

      {/* Upload/Add New Shoe Modal overlay */}
      <UploadShoeModal 
        isOpen={isUploadOpen}
        onClose={() => setIsUploadOpen(false)}
        onUploadProduct={handleUploadProduct}
      />

      {/* Floating Atmosphere Settings Trigger */}
      <button 
        onClick={() => setIsAtmosphereControlOpen(!isAtmosphereControlOpen)}
        className="fixed bottom-42 right-6 w-14 h-14 bg-white border border-slate-200 text-gray-800 rounded-2xl shadow-xl flex flex-col items-center justify-center hover:scale-105 active:scale-95 transition-all z-40 cursor-pointer"
        title="Toggle Shoe Mall Background Atmosphere"
        id="bg-atmosphere-btn"
      >
        <Store className="w-5 h-5 text-emerald-600 mb-0.5" />
        <span className="text-[7.5px] font-black uppercase tracking-tight text-slate-500 leading-none">MALL BG</span>
      </button>

      {/* Pop-up quick-atmospheric config floating card */}
      {isAtmosphereControlOpen && (
        <div className="fixed bottom-58 right-6 w-72 bg-white/95 backdrop-blur-md rounded-3xl p-5 shadow-2xl border border-slate-150 z-50 animate-scaleUp text-left space-y-3.5">
          <div className="flex items-center justify-between border-b border-slate-100 pb-2">
            <div className="flex items-center gap-1.5">
              <Store className="w-4 h-4 text-emerald-600" />
              <span className="text-xs font-extrabold text-slate-900 tracking-tight">Mall Background Picture</span>
            </div>
            <button 
              onClick={() => setIsAtmosphereControlOpen(false)}
              className="p-1 rounded-full hover:bg-slate-100 text-gray-400 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="space-y-2">
            <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider block">Select Boutique Interior</span>
            <div className="grid grid-cols-2 gap-1.5">
              {MALL_BACKGROUNDS.map((bg) => (
                <button
                  key={bg.url}
                  type="button"
                  onClick={() => setMallBgUrl(bg.url)}
                  title={bg.desc}
                  className={`p-2 text-[9px] font-bold rounded-xl border text-left truncate transition-all cursor-pointer ${
                    mallBgUrl === bg.url 
                      ? 'border-emerald-500 bg-emerald-50 text-emerald-950 font-black' 
                      : 'border-slate-100 hover:border-slate-200 text-gray-600 hover:bg-slate-50'
                  }`}
                >
                  {bg.name}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-1.5">
            <div className="flex justify-between text-[10px] font-bold text-gray-400 uppercase">
              <span>View Opacity</span>
              <span className="text-emerald-700 font-black">{Math.round(bgOpacity * 100)}%</span>
            </div>
            <input 
              type="range"
              min="0"
              max="0.40"
              step="0.02"
              value={bgOpacity}
              onChange={(e) => setBgOpacity(parseFloat(e.target.value))}
              className="w-full h-1 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-emerald-600" 
            />
          </div>

          <p className="text-[9px] text-gray-400 leading-normal font-semibold">
            ✨ You can adjust the opacity slider dynamically to make the shoes boutique shopping mall picture stand out or dissolve under content.
          </p>
        </div>
      )}

      {/* Ambient Floating Chat Assistant bottom right */}
      <button 
        onClick={() => setIsChatOpen(!isChatOpen)}
        className="fixed bottom-26 right-6 w-14 h-14 bg-primary hover:bg-primary-hover text-white rounded-2xl shadow-xl flex items-center justify-center hover:scale-105 active:scale-95 transition-all z-40 cursor-pointer"
        aria-label="Toggle assistant chatbot help screen"
        id="chat-bubble-btn"
      >
        <Sparkles className="w-6 h-6 fill-white" />
      </button>

      {/* AI Assistant chat component overlay */}
      <AssistantChat 
        isOpen={isChatOpen}
        onClose={() => setIsChatOpen(false)}
        onNavigate={handleNavigate}
      />

      {/* Global Bottom Navigation bar */}
      <BottomNav 
        currentScreen={currentScreen}
        onNavigate={handleNavigate}
        onOpenSearch={() => {
          handleNavigate('home');
          // Focus search field on mobile automatically
          setTimeout(() => {
            const searchField = document.querySelector('input[placeholder*="Search"]') as HTMLInputElement;
            if (searchField) searchField.focus();
          }, 300);
        }}
      />

    </div>
  );
}
