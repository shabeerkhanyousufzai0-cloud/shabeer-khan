import { Menu, Search, ShoppingBag, ArrowLeft } from 'lucide-react';

interface HeaderProps {
  cartCount: number;
  currentScreen: 'home' | 'cart' | 'profile' | 'detail';
  onNavigate: (screen: 'home' | 'cart' | 'profile' | 'detail') => void;
  onOpenSearch: () => void;
  onOpenSidebar: () => void;
}

export default function Header({
  cartCount,
  currentScreen,
  onNavigate,
  onOpenSearch,
  onOpenSidebar,
}: HeaderProps) {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 h-16 border-b border-gray-100/50 glass-panel">
      <div className="max-w-7xl mx-auto h-full px-5 flex items-center justify-between">
        
        {/* Left Side Actions */}
        <div className="flex items-center gap-2">
          {currentScreen === 'detail' ? (
            <button 
              onClick={() => onNavigate('home')}
              className="p-2 -ml-2 rounded-full text-gray-700 hover:bg-gray-100 active:scale-95 transition-all"
              aria-label="Back to home"
              id="back-btn"
            >
              <ArrowLeft className="w-5 h-5 text-primary" style={{ color: 'var(--color-primary)' }} />
            </button>
          ) : (
            <button 
              onClick={onOpenSidebar}
              className="p-2 -ml-2 rounded-full text-primary hover:bg-primary/5 active:scale-95 transition-all cursor-pointer"
              aria-label="Menu"
              id="menu-btn"
            >
              <Menu className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* Brand Main Logo */}
        <div className="flex-1 text-center md:absolute md:left-1/2 md:-translate-x-1/2">
          <button 
            onClick={() => onNavigate('home')}
            className="font-display font-[800] text-xl md:text-2xl tracking-tighter text-gray-900 cursor-pointer hover:opacity-90 active:scale-98 transition-all"
          >
            Yousafzai Store
          </button>
        </div>

        {/* Right Side Actions */}
        <div className="flex items-center gap-2">
          <button 
            onClick={onOpenSearch}
            className="p-2 rounded-full text-gray-500 hover:bg-gray-100 hover:text-gray-900 active:scale-95 transition-all cursor-pointer"
            aria-label="Search sneakers"
            id="search-btn"
          >
            <Search className="w-5 h-5" />
          </button>

          <button 
            onClick={() => onNavigate('cart')}
            className="p-2 rounded-full text-primary hover:bg-primary/5 active:scale-95 transition-all relative cursor-pointer"
            aria-label="Shopping bag"
            id="bag-btn"
          >
            <ShoppingBag className="w-5 h-5" />
            {cartCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 bg-primary text-write text-[10px] text-white font-bold w-4.5 h-4.5 flex items-center justify-center rounded-full shadow-sm animate-pulse">
                {cartCount}
              </span>
            )}
          </button>
        </div>

      </div>
    </header>
  );
}
