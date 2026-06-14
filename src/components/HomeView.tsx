import { useState, useMemo } from 'react';
import { SlidersHorizontal, ArrowRight, Heart, Zap, ArrowUpRight, Check, Sparkles, Plus, Trash2 } from 'lucide-react';
import { Product } from '../types';

interface HomeViewProps {
  products: Product[];
  onSelectProduct: (product: Product) => void;
  onShopNowWithWhatsApp: (product: Product) => void;
  wishlist: string[];
  onToggleWishlist: (productId: string) => void;
  onFilterSidebar: () => void;
  onOpenUploadModal: () => void;
  onDeleteProduct: (productId: string) => void;
}

export default function HomeView({
  products,
  onSelectProduct,
  onShopNowWithWhatsApp,
  wishlist,
  onToggleWishlist,
  onFilterSidebar,
  onOpenUploadModal,
  onDeleteProduct,
}: HomeViewProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  // Filter Categories
  const categories = ['All', 'Running', 'Simple Chappal', 'Lifestyle', 'Limited Drops'];

  // Filter products based on search query and category
  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesSearch =
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.category.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesCategory =
        selectedCategory === 'All' ||
        (selectedCategory === 'Limited Drops' && product.limitedDrop) ||
        product.category === selectedCategory;

      return matchesSearch && matchesCategory;
    });
  }, [products, searchQuery, selectedCategory]);

  // Centerpiece Skechers default retrieval
  const heroProduct = products.find((p) => p.id === 'skechers-imported-classic') || products[0];

  return (
    <div className="space-y-10 pb-20 animate-fadeIn">
      
      {/* Search & Filter bar Sticky (Mobile optimized) */}
      <section className="px-5 max-w-7xl mx-auto mt-6">
        <div className="flex flex-col gap-4">
          <div className="relative group">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </span>
            <input 
              type="text"
              placeholder="Search sneakers, brands..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-slate-100 placeholder:text-gray-400 border-none rounded-xl py-4 pl-12 pr-4 text-gray-900 focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all text-sm font-medium"
            />
            {searchQuery && (
              <button 
                onClick={() => setSearchQuery('')}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-xs bg-gray-200 text-gray-600 rounded-full w-5 h-5 flex items-center justify-center hover:bg-gray-300"
              >
                &times;
              </button>
            )}
          </div>

          {/* Quick Filters */}
          <div className="flex gap-2.5 overflow-x-auto hide-scrollbar pb-1">
            <button 
              onClick={onFilterSidebar}
              className="flex items-center gap-1.5 px-4 py-2.5 bg-gray-900 text-white rounded-full whitespace-nowrap active:scale-95 transition-transform text-xs font-semibold cursor-pointer shadow-sm hover:bg-gray-800"
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>Filters</span>
            </button>

            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2.5 rounded-full whitespace-nowrap transition-all duration-200 text-xs font-semibold cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-primary text-white shadow-sm'
                    : 'bg-slate-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Seller Portal/Uploader Promotion Widget */}
      <section className="px-5 max-w-7xl mx-auto">
        <div className="bg-gradient-to-r from-teal-950 via-slate-900 to-slate-950 rounded-3xl p-5 sm:p-6 text-white flex flex-col sm:flex-row items-center justify-between gap-4 shadow-lg border border-teal-900/35 relative overflow-hidden group">
          {/* Ambient visual background glow ornament */}
          <div className="absolute -right-20 -top-20 w-48 h-48 bg-emerald-500/10 rounded-full blur-3xl group-hover:scale-125 transition-transform duration-1000" />
          
          <div className="text-center sm:text-left relative z-10 flex flex-col sm:flex-row items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center shrink-0 border border-emerald-500/20">
              <Plus className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center justify-center sm:justify-start gap-2 mb-1">
                <span className="text-[9px] font-black tracking-widest text-emerald-400 bg-emerald-950 px-2 py-0.5 rounded-md uppercase">Merchant Console</span>
                <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse" />
              </div>
              <h3 className="font-display font-[800] text-lg sm:text-xl tracking-tight text-white">Have a new item to sell?</h3>
              <p className="text-gray-300 text-[11px] font-medium leading-relaxed max-w-md">
                Click here to upload new high-performance footwear. Visitors will be able to order it immediately via WhatsApp.
              </p>
            </div>
          </div>
          
          <button
            type="button"
            onClick={onOpenUploadModal}
            className="w-full sm:w-auto relative z-10 bg-emerald-500 hover:bg-emerald-400 hover:scale-102 text-slate-950 px-6 py-3 rounded-2xl text-xs font-extrabold uppercase tracking-wider transition-all cursor-pointer active:scale-98 shadow-md flex items-center justify-center gap-1.5 shrink-0"
          >
            <span>+ Upload New Shoe</span>
          </button>
        </div>
      </section>

      {/* Hero Section: New Arrivals / Velocity Elite X1 */}
      {!searchQuery && selectedCategory === 'All' && (
        <section className="px-5 max-w-7xl mx-auto">
          <div className="relative w-full aspect-[4/5] sm:aspect-[16/9] md:aspect-[21/9] rounded-3xl overflow-hidden group shadow-lg">
            {/* Background luxury gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-gray-950/95 via-gray-950/40 to-transparent z-10" />
            
            <img 
              alt="Velocity Elite X1 New Arrival"
              src={heroProduct.image}
              className="w-full h-full object-cover transition-transform duration-[4000ms] ease-out group-hover:scale-105"
            />

            <div className="absolute inset-0 z-25 flex flex-col justify-end p-6 sm:p-12">
              <div className="flex items-center gap-1.5 mb-2">
                <span className="w-2 h-2 rounded-full bg-primary animate-ping" />
                <span className="text-white text-[10px] font-bold tracking-widest uppercase">JUST RELEASED</span>
              </div>
              
              <h2 className="text-white font-display font-[800] text-3xl sm:text-5xl md:text-6xl tracking-tight leading-none mb-3 max-w-xl">
                {heroProduct.name}
              </h2>
              
              <p className="text-gray-300 text-xs sm:text-sm md:text-base max-w-md md:max-w-xl mb-6 font-medium leading-relaxed opacity-95">
                The future of explosive speed is here. Featuring bio-adaptive seamless knit and our proprietary propulsion carbon plates.
              </p>

              <div className="flex items-center gap-3">
                <button 
                  onClick={() => onShopNowWithWhatsApp(heroProduct)}
                  className="bg-primary hover:bg-primary-hover text-white text-xs font-bold px-6 py-3.5 rounded-xl transition-all active:scale-95 cursor-pointer shadow-md"
                >
                  Shop Now
                </button>
                <button 
                  onClick={() => onSelectProduct(heroProduct)}
                  className="bg-white/10 backdrop-blur-md border border-white/20 hover:bg-white/20 text-white text-xs font-bold px-6 py-3.5 rounded-xl transition-all active:scale-95 cursor-pointer"
                >
                  Learn More
                </button>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Search results or Empty view */}
      {filteredProducts.length === 0 && (
        <section className="px-5 max-w-md mx-auto text-center py-12">
          <div className="bg-slate-100 rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-3">
            <svg className="w-6 h-6 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
          </div>
          <h3 className="font-semibold text-gray-900 mb-1">No Footwear Found</h3>
          <p className="text-gray-500 text-xs">We couldn't find matching sneakers. Check spelling or test another category filter!</p>
        </section>
      )}

      {/* Trending Grid Section */}
      {filteredProducts.length > 0 && (
        <section className="px-5 max-w-7xl mx-auto">
          <div className="flex justify-between items-end mb-6">
            <div>
              <h3 className="font-display font-[800] text-xl sm:text-2xl text-gray-900 tracking-tight flex items-center gap-1.5">
                Trending Now
                <Sparkles className="w-4 h-4 text-yellow-500 fill-yellow-500" />
              </h3>
              <p className="text-gray-500 text-xs font-medium">Curated selection of this season's most wanted</p>
            </div>
            
            {searchQuery && (
              <span className="text-xs font-semibold text-primary">
                {filteredProducts.length} results
              </span>
            )}
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {filteredProducts.map((product) => {
              const isFav = wishlist.includes(product.id);
              return (
                <div 
                  key={product.id}
                  className="group flex flex-col justify-between"
                >
                  {/* Image container holds heart */}
                  <div className="relative aspect-[3/4] bg-slate-100 rounded-2xl overflow-hidden mb-3 transition-all duration-300 group-hover:-translate-y-1 product-shadow">
                    <img 
                      src={product.image}
                      alt={product.name}
                      onClick={() => onSelectProduct(product)}
                      className="w-full h-full object-cover cursor-pointer transition-transform duration-500 group-hover:scale-105"
                    />

                    {/* Favorites Heart trigger */}
                    <div className="absolute top-3 right-3 flex items-center gap-1.5 z-30">
                      {/* Delete Shoe can */}
                      <button 
                        onClick={(e) => {
                          e.stopPropagation();
                          if (confirm(`Delete ${product.name} shoe and all its pictures?`)) {
                            onDeleteProduct(product.id);
                          }
                        }}
                        className="bg-red-50/90 hover:bg-red-500 text-red-600 hover:text-white backdrop-blur-sm p-1.5 rounded-full shadow-sm hover:scale-110 active:scale-90 transition-all cursor-pointer"
                        title="Delete shoe picture and listing"
                        aria-label="Delete product"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>

                      <button 
                        onClick={() => onToggleWishlist(product.id)}
                        className="bg-white/85 hover:bg-white backdrop-blur-sm p-1.5 sm:p-2 rounded-full shadow-sm text-gray-700 hover:scale-110 active:scale-90 transition-all cursor-pointer"
                        aria-label="Add to wishlist"
                      >
                        <Heart 
                          className={`w-3.5 h-3.5 sm:w-4.5 sm:h-4.5 transition-colors ${
                            isFav ? 'fill-red-500 text-red-500' : 'text-gray-700'
                          }`} 
                        />
                      </button>
                    </div>

                    {/* Limited drop / sizes indicator */}
                    {product.limitedDrop && (
                      <div className="absolute bottom-3 left-3 bg-red-100 text-red-600 px-2.5 py-1 rounded-full font-semibold text-[10px] tracking-wide uppercase shadow-sm">
                        Limited Drop
                      </div>
                    )}
                  </div>

                  {/* Product Metadata */}
                  <div className="px-1 text-left">
                    <p className="text-gray-400 font-bold text-[10px] uppercase tracking-wider mb-1">
                      {product.brand}
                    </p>
                    <h4 
                      onClick={() => onSelectProduct(product)}
                      className="font-semibold text-sm sm:text-base text-gray-900 leading-tight mb-2 hover:text-primary cursor-pointer transition-colors"
                    >
                      {product.name}
                    </h4>

                    <div className="flex justify-between items-center mt-auto">
                      <span className="font-bold text-xs sm:text-sm text-gray-900">
                        ${product.price.toFixed(2)}
                      </span>
                      
                      {product.sizesLeft ? (
                        <span className="text-[10px] font-semibold text-red-600 tracking-tight">
                          {product.sizesLeft} Left
                        </span>
                      ) : product.premiumOnly ? (
                        <div className="flex items-center gap-1">
                          <span className="text-[9px] font-bold text-primary bg-primary/10 rounded px-1.5 py-0.5 tracking-tight">
                            Elite Exclusive
                          </span>
                        </div>
                      ) : (
                        // Tiny aesthetic dots for colors representing e-commerce switches
                        <div className="flex gap-1">
                          {product.colors.map((col, idx) => (
                            <span 
                              key={idx} 
                              className="w-2 h-2 rounded-full border border-white shadow-sm"
                              style={{ backgroundColor: col.hex }} 
                            />
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Shop Now Button */}
                    <button
                      onClick={() => onShopNowWithWhatsApp(product)}
                      className="mt-3.5 w-full bg-gray-900 hover:bg-emerald-600 text-white text-xs font-bold py-2.5 px-4 rounded-xl transition-all active:scale-[0.98] cursor-pointer flex items-center justify-center gap-1.5"
                    >
                      <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-ping" />
                      <span>Shop Now on WhatsApp</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Bento Grid: Featured Material Specialties */}
      {!searchQuery && (
        <section className="px-5 max-w-7xl mx-auto mt-16">
          <div className="grid grid-cols-1 md:grid-cols-12 md:grid-rows-2 gap-4 h-auto md:h-[480px]">
            
            {/* Heritage Collection */}
            <div 
              onClick={() => {
                const heritage = products.find(p => p.id === 'lunar-step-lite') || products[0];
                onSelectProduct(heritage);
              }}
              className="md:col-span-8 md:row-span-2 relative rounded-3xl overflow-hidden group cursor-pointer shadow-md min-h-[300px]"
            >
              <div className="absolute inset-0 bg-gradient-to-t from-gray-950/70 via-gray-950/25 to-transparent z-10" />
              <img 
                alt="Heritage Series"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCPRtnO3k44444SsQd00YRzg_sDNu4nuL9snA9ZwbQNfa5Mu8w7rykn8O-SfwS_p1q8PeJRM0u1D_5H1x6MF-N2rhSiqwcQFTI4XCXlClzpRJ459lh0SA07THuBmwCuXUResOaH3bhx37KXicL6syGYuYQJ9asYwwoHU-y_v5CNL6lfDbq1sn7gY4EzrHwsUWOBUXw8bkS6HPoIspsiVb2PGHZq7ZCA2W3DAigTKviaNJLa_wFKeTj8ZHRVBDPwt1qLN1NiHMTRLhc"
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-x-0 bottom-0 z-20 p-6 sm:p-8 text-white">
                <h3 className="font-display font-[800] text-2xl sm:text-3xl mb-1.5">
                  The Heritage Series
                </h3>
                <p className="text-gray-300 text-xs sm:text-sm font-medium mb-4 tracking-normal opacity-90 max-w-sm">
                  Timeless silhouettes reimagined for the modern era. Hand-pressed detailing meets modern spring foam.
                </p>
                <span className="inline-block bg-white text-gray-900 text-xs font-bold px-5 py-2.5 rounded-xl transition-all active:scale-95 group-hover:bg-gray-100">
                  Explore Collection
                </span>
              </div>
            </div>

            {/* Performance Max block */}
            <div 
              onClick={() => {
                const elite = products.find(p => p.id === 'skechers-imported-classic') || products[0];
                onSelectProduct(elite);
              }}
              className="md:col-span-4 md:row-span-1 bg-primary text-white rounded-3xl p-6 sm:p-8 flex flex-col justify-between group cursor-pointer shadow-md transition-all hover:bg-primary-hover"
            >
              <div>
                <span className="inline-block bg-white/10 backdrop-blur-md border border-white/20 p-3 rounded-2xl mb-4 text-white">
                  <Zap className="w-6 h-6 fill-white" />
                </span>
                <h3 className="font-display font-[800] text-xl tracking-tight leading-none mb-1">
                  Performance Max
                </h3>
                <p className="text-blue-100 text-xs font-semibold">
                  Engineered strictly for raw elite acceleration speed.
                </p>
              </div>
              <div className="flex justify-end mt-4">
                <span className="bg-white/15 p-2 rounded-full text-white group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform">
                  <ArrowUpRight className="w-4 h-4" />
                </span>
              </div>
            </div>

            {/* Accessories Specialty block */}
            <div 
              onClick={() => {
                const access = products.find(p => p.id === 'cloudrunner-4') || products[0];
                onSelectProduct(access);
              }}
              className="md:col-span-4 md:row-span-1 relative rounded-3xl overflow-hidden group cursor-pointer shadow-md min-h-[160px]"
            >
              <div className="absolute inset-0 bg-gray-950/45 group-hover:bg-gray-950/35 transition-colors z-10" />
              <img 
                alt="Accessories collection"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAv1wjH-DjN2FG5QIyyhDPAPDMhZewtLWyj9Y6nIZPAiiLPnrtK3DlurmTDV42um5q4zvoq_G4k3pal93i2bQBXgR8hpAaFcNzIdQEJa6m4FlURrlhREcmpuaflLdMD8BvYv8mbuB578MT6_FSo0ZeebNRPIGBYD8uBzmUeGru2LVqqgnapB2nDnLK8cgclafjshSRbgTNWiYWvEZNWyRdSmSe3Ls4c1W6qKQ6dM8xHi1Y3-rRIP97puNABywCFPhvnqsPh9DvUwpI"
                className="w-full h-full object-cover transition-transform duration-[3000ms] group-hover:scale-105"
              />
              <div className="absolute inset-0 z-20 flex items-center justify-center p-4">
                <h3 className="font-display font-[800] text-lg sm:text-xl text-white tracking-widest uppercase border-b-2 border-primary pb-1">
                  Accessories
                </h3>
              </div>
            </div>

          </div>
        </section>
      )}

    </div>
  );
}
