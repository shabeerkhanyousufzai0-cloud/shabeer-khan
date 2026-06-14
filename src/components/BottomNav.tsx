import React from 'react';
import { Home, Search, ShoppingCart, User } from 'lucide-react';

interface BottomNavProps {
  currentScreen: 'home' | 'cart' | 'profile' | 'detail';
  onNavigate: (screen: 'home' | 'cart' | 'profile' | 'detail') => void;
  onOpenSearch: () => void;
}

export default function BottomNav({
  currentScreen,
  onNavigate,
  onOpenSearch,
}: BottomNavProps) {
  
  const handleTabClick = (tab: 'home' | 'cart' | 'profile', e: React.MouseEvent) => {
    e.preventDefault();
    onNavigate(tab);
  };

  return (
    <nav 
      className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 flex justify-around items-center w-[90%] max-w-sm h-16 px-4 glass-nav rounded-full shadow-[0_16px_36px_rgba(0,0,0,0.06)] border border-white/40"
      id="bottom-nav-bar"
    >
      {/* Home tab */}
      <a 
        href="#home"
        onClick={(e) => handleTabClick('home', e)}
        className={`p-3 rounded-full transition-all duration-300 active:scale-90 ${
          currentScreen === 'home' || currentScreen === 'detail'
            ? 'bg-gray-950 text-white shadow-md' 
            : 'text-gray-500 hover:text-gray-900 hover:bg-gray-100/50'
        }`}
        aria-label="Home Screen"
      >
        <Home className="w-5 h-5" />
      </a>

      {/* Search trigger */}
      <button 
        onClick={onOpenSearch}
        className="p-3 rounded-full text-gray-500 hover:text-gray-900 hover:bg-gray-100/50 transition-all duration-200 active:scale-90"
        aria-label="Search"
      >
        <Search className="w-5 h-5" />
      </button>

      {/* Cart tab */}
      <a 
        href="#cart"
        onClick={(e) => handleTabClick('cart', e)}
        className={`p-3 rounded-full transition-all duration-300 active:scale-90 ${
          currentScreen === 'cart'
            ? 'bg-gray-950 text-white shadow-md' 
            : 'text-gray-500 hover:text-gray-900 hover:bg-gray-100/50'
        }`}
        aria-label="Cart Screen"
      >
        <ShoppingCart className="w-5 h-5" />
      </a>

      {/* Profile tab */}
      <a 
        href="#profile"
        onClick={(e) => handleTabClick('profile', e)}
        className={`p-3 rounded-full transition-all duration-300 active:scale-90 ${
          currentScreen === 'profile'
            ? 'bg-gray-950 text-white shadow-md' 
            : 'text-gray-500 hover:text-gray-900 hover:bg-gray-100/50'
        }`}
        aria-label="Profile Screen"
      >
        <User className="w-5 h-5" />
      </a>
    </nav>
  );
}
