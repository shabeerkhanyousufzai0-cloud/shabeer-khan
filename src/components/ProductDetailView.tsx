import { useState, useRef, useEffect } from 'react';
import { Star, ShieldCheck, Heart, Zap, Wind, Plus, Check, HelpCircle, X, Camera, RefreshCw, Trash2 } from 'lucide-react';
import { Product, Colorway } from '../types';

interface ProductDetailViewProps {
  product: Product;
  onAddToCart: (product: Product, color: Colorway, size: number) => void;
  onBuyNow: (product: Product, color: Colorway, size: number) => void;
  onWhatsAppCheckout: (product: Product) => void;
  wishlist: string[];
  onToggleWishlist: (productId: string) => void;
  onBack: () => void;
  onDeleteProduct: (productId: string) => void;
}

export default function ProductDetailView({
  product,
  onAddToCart,
  onBuyNow,
  onWhatsAppCheckout,
  wishlist,
  onToggleWishlist,
  onBack,
  onDeleteProduct,
}: ProductDetailViewProps) {
  // Config States
  const [selectedColor, setSelectedColor] = useState<Colorway>(product.colors[0]);
  const [sizeType, setSizeType] = useState<'US' | 'UK'>('US');
  const [selectedSize, setSelectedSize] = useState<number>(9);
  const [isTryOnOpen, setIsTryOnOpen] = useState(false);
  const [is3DOpen, setIs3DOpen] = useState(false);
  const [isSizeGuideOpen, setIsSizeGuideOpen] = useState(false);

  // Success Pop Trigger for Cart add
  const [cartSuccessPop, setCartSuccessPop] = useState(false);

  // Web Camera constraints for try on
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [cameraStream, setCameraStream] = useState<MediaStream | null>(null);
  const [cameraError, setCameraError] = useState<string | null>(null);

  // Track if product is liked
  const isLiked = wishlist.includes(product.id);

  // Sync colorway when product parent swings
  useEffect(() => {
    setSelectedColor(product.colors[0]);
    if (product.sizes && product.sizes.length > 0) {
      setSelectedSize(product.sizes[0]);
    }
  }, [product]);

  // Start Camera Feed
  const startCamera = async () => {
    setCameraError(null);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
      setCameraStream(stream);
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    } catch (err: any) {
      console.warn("Camera request refused or unsupported: ", err);
      // Fallback message handles frame limits safely
      setCameraError("Camera unavailable in this frame model. Displaying our ambient try-on guide!");
    }
  };

  // Stop Camera Feed 
  const stopCamera = () => {
    if (cameraStream) {
      cameraStream.getTracks().forEach((track) => track.stop());
      setCameraStream(null);
    }
  };

  const handleOpenTryOn = () => {
    setIsTryOnOpen(true);
    startCamera();
  };

  const handleCloseTryOn = () => {
    setIsTryOnOpen(false);
    stopCamera();
    setCameraError(null);
  };

  const handleAddToCart = () => {
    onAddToCart(product, selectedColor, selectedSize);
    setCartSuccessPop(true);
    setTimeout(() => setCartSuccessPop(false), 3000);
  };

  // 3D rotation simulations state
  const [rotationDegrees, setRotationDegrees] = useState(0);

  return (
    <div className="pb-36 animate-fadeIn max-w-7xl mx-auto px-5">
      
      {/* Toast Alert Success */}
      {cartSuccessPop && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-[100] bg-gray-900 border border-gray-800 text-white px-5 py-3 rounded-2xl shadow-xl flex items-center gap-3 animate-slideDown">
          <span className="w-5 h-5 rounded-full bg-emerald-500 text-white flex items-center justify-center text-xs font-bold">✓</span>
          <div className="text-left">
            <p className="text-xs font-bold">{product.name} Added</p>
            <p className="text-[10px] text-gray-400">Size {selectedSize} EU • {selectedColor.name}</p>
          </div>
        </div>
      )}

      {/* Floating 3D Simulation Overlay */}
      {is3DOpen && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-md flex items-center justify-center p-5">
          <div className="bg-white rounded-3xl w-full max-w-lg p-6 relative flex flex-col justify-between items-center overflow-hidden">
            <button 
              onClick={() => setIs3DOpen(false)}
              className="absolute top-4 right-4 p-2 bg-slate-100 rounded-full hover:bg-slate-200"
            >
              <X className="w-4 h-4 text-gray-700" />
            </button>
            <div className="text-center w-full mb-4">
              <h4 className="font-bold text-gray-950 font-display">Elite 360° Sandbox</h4>
              <p className="text-xs text-gray-500">Drag/Slid below to rotate the detailed mesh outline</p>
            </div>

            {/* Rotating Sneaker View */}
            <div className="w-64 h-64 flex items-center justify-center relative my-4">
              <img 
                src={selectedColor.image || product.image}
                alt={product.name}
                className="w-full h-full object-contain drop-shadow-2xl transition-transform"
                style={{ transform: `rotateY(${rotationDegrees}deg) rotateZ(-12deg)` }}
              />
              {/* Dynamic decorative backdrop circles */}
              <div className="absolute -z-10 w-48 h-48 rounded-full bg-primary/5 blur-xl pointer-events-none" />
            </div>

            <div className="w-full space-y-3">
              <input 
                type="range"
                min="0"
                max="360"
                value={rotationDegrees}
                onChange={(e) => setRotationDegrees(parseInt(e.target.value))}
                className="w-full h-1 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-primary" 
              />
              <div className="flex justify-between text-[10px] text-gray-500 font-bold uppercase tracking-wider px-1">
                <span>0° Profile</span>
                <span>180° Rear</span>
                <span>360° Loop</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Floating Size Guide Modal */}
      {isSizeGuideOpen && (
        <div className="fixed inset-0 z-50 bg-gray-950/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl w-full max-w-sm p-6 relative">
            <button 
              onClick={() => setIsSizeGuideOpen(false)}
              className="absolute top-4 right-4 p-2 bg-slate-100 rounded-full hover:bg-slate-200"
            >
              <X className="w-4 h-4 text-gray-700" />
            </button>
            <h4 className="font-display font-[800] text-gray-950 text-lg mb-4">Footwear Sizing System</h4>
            <div className="border border-slate-100 rounded-xl overflow-hidden text-xs">
              <div className="grid grid-cols-3 bg-slate-50 p-2.5 font-bold text-gray-700 border-b border-slate-100">
                <span>US sizing</span>
                <span>UK equivalent</span>
                <span>Foot length (cm)</span>
              </div>
              {[
                { us: '7.0', uk: '6.0', cm: '25.0' },
                { us: '8.0', uk: '7.0', cm: '26.0' },
                { us: '9.0', uk: '8.0', cm: '27.0' },
                { us: '10.0', uk: '9.0', cm: '28.0' },
                { us: '11.0', uk: '10.0', cm: '29.0' },
                { us: '12.0', uk: '11.0', cm: '30.0' },
              ].map((row, i) => (
                <div key={i} className="grid grid-cols-3 p-2.5 border-b border-slate-50 text-gray-600 font-medium">
                  <span>{row.us}</span>
                  <span>{row.uk}</span>
                  <span>{row.cm} cm</span>
                </div>
              ))}
            </div>
            <p className="text-[10px] text-gray-400 mt-3 text-center">Elite performance fits true to size. Grab your usual sneaker standard.</p>
          </div>
        </div>
      )}

      {/* Virtual Try-On Camera Mode */}
      {isTryOnOpen && (
        <div className="fixed inset-0 z-50 bg-black flex flex-col justify-between">
          
          {/* Header */}
          <div className="bg-black/50 backdrop-blur-md p-4 flex items-center justify-between text-white border-b border-white/10 z-10">
            <div className="text-left">
              <h4 className="text-xs font-bold uppercase tracking-wider text-primary">Aura Try-On Cam</h4>
              <p className="text-[10px] text-gray-400">{product.name} Simulator</p>
            </div>
            <button 
              onClick={handleCloseTryOn}
              className="p-2 bg-white/10 rounded-full hover:bg-white/20"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Camera Frame Area */}
          <div className="flex-1 relative bg-gray-950 overflow-hidden flex items-center justify-center">
            
            {cameraError ? (
              // Fine mockup fallback
              <div className="absolute inset-0 flex flex-col justify-center items-center p-6 text-center z-1">
                <div className="max-w-xs space-y-4">
                  <div className="w-14 h-14 rounded-full bg-white/10 flex items-center justify-center mx-auto text-primary">
                    <Camera className="w-6 h-6" />
                  </div>
                  <p className="text-gray-300 text-xs leading-relaxed font-medium">
                    {cameraError}
                  </p>
                  <p className="text-[10px] text-gray-500">
                    Point your camera down towards your feet in physical rooms to align with simulated shadows!
                  </p>
                </div>
                {/* Simulated high-quality model background template */}
                <div className="absolute inset-0 opacity-20 bg-cover bg-center pointer-events-none" style={{ backgroundImage: `url('https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?q=80&w=600&auto=format&fit=crop')` }} />
              </div>
            ) : (
              // Live user webcam feed
              <video 
                ref={videoRef}
                autoPlay 
                playsInline
                className="w-full h-full object-cover scale-x-[-1]"
              />
            )}

            {/* Simulated Floating Shoes overlay (interactive!) */}
            <div className="absolute bottom-1/4 left-1/2 -translate-x-1/2 flex flex-col items-center pointer-events-none z-10 animate-bounce">
              <img 
                src={selectedColor.image || product.image}
                alt="Try On Simulation Item"
                className="w-48 sm:w-60 object-contain drop-shadow-[0_15px_15px_rgba(37,99,235,0.4)]"
                style={{ transform: 'rotate(-25deg) scaleX(-1)' }}
              />
              <span className="bg-gray-900/80 backdrop-blur-md text-[9px] text-emerald-400 font-bold uppercase tracking-wider px-2.5 py-1 rounded-full border border-white/10 mt-3 flex items-center gap-1.5 shadow-md">
                <ShieldCheck className="w-3.5 h-3.5" /> Perfect Fit Alignment
              </span>
            </div>

            {/* Instruction badge */}
            <div className="absolute top-5 left-5 bg-black/60 backdrop-blur-md border border-white/10 p-3 rounded-2xl max-w-xs text-white text-[10px] leading-relaxed select-none">
              <p className="font-semibold text-primary mb-0.5">💡 Alignment Guide</p>
              Hover the digital sneaker over your feet. Turn left or right to capture precise design curves!
            </div>
          </div>

          {/* Color changer inside try-on state */}
          <div className="bg-black/80 backdrop-blur-md p-6 border-t border-white/10 z-10 text-white flex flex-col items-center gap-3">
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest text-center">Swap Live Colorway</span>
            <div className="flex gap-4">
              {product.colors.map((color, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedColor(color)}
                  className={`w-9 h-9 rounded-full relative transition-all duration-300 ${
                    selectedColor.name === color.name ? 'ring-2 ring-primary ring-offset-2 ring-offset-black scale-110' : 'opacity-80 hover:opacity-100 hover:scale-105'
                  }`}
                  style={{ backgroundColor: color.hex }}
                />
              ))}
            </div>
          </div>

        </div>
      )}

      {/* Core Show Display Panel */}
      <section className="relative w-full overflow-hidden flex flex-col items-center bg-white rounded-3xl border border-gray-100/50 p-6 md:p-12 mb-8">
        
        {/* Floating tech badge */}
        <span className="absolute top-5 right-5 bg-primary text-white text-[10px] font-bold px-3 py-1.5 rounded-full shadow-sm tracking-wider uppercase">
          {product.limitedDrop ? 'Limited Drop' : 'New Release'}
        </span>

        {/* Central Display Shoe */}
        <div className="relative w-full max-w-md h-64 sm:h-80 flex items-center justify-center p-4">
          <img 
            alt={product.name}
            src={selectedColor.image || product.image}
            className="w-full h-full object-contain drop-shadow-[0_20px_35px_rgba(0,0,0,0.06)] transform -rotate-[5deg] hover:rotate-[2deg] transition-all duration-700 select-none animate-float"
            id="main-shoe-img"
          />
          <div className="absolute -z-10 w-48 h-48 rounded-full bg-primary/5 blur-2xl pointer-events-none" />
        </div>

        {/* Interactive Viewer widgets: 3D + Virtual camera */}
        <div className="flex gap-3 justify-center w-full mt-4">
          <button 
            onClick={() => setIs3DOpen(true)}
            className="flex items-center gap-2 bg-slate-50 border border-slate-100 rounded-full px-5 py-2.5 text-xs font-semibold text-gray-800 hover:bg-slate-100 transition-colors active:scale-95 cursor-pointer shadow-sm"
          >
            <RefreshCw className="w-3.5 h-3.5 text-primary" />
            <span>3D Viewer</span>
          </button>
          
          <button 
            onClick={handleOpenTryOn}
            className="flex items-center gap-2 bg-slate-50 border border-slate-100 rounded-full px-5 py-2.5 text-xs font-semibold text-gray-800 hover:bg-slate-100 transition-colors active:scale-95 cursor-pointer shadow-sm"
          >
            <Camera className="w-3.5 h-3.5 text-primary" />
            <span>Virtual Try-On</span>
          </button>
        </div>
      </section>

      {/* Core Specifications & Grid configs */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 text-left">
        
        {/* Specs Left Block */}
        <div className="space-y-6">
          <div className="space-y-2">
            <div className="flex justify-between items-start gap-4">
              <div>
                <p className="text-primary font-bold text-xs tracking-wider uppercase">
                  {product.brand}
                </p>
                <h1 className="font-display font-[800] text-2xl sm:text-3.5xl text-gray-900 tracking-tight leading-none mt-1">
                  {product.name}
                </h1>
              </div>
              <button
                onClick={() => {
                  if (confirm(`Delete ${product.name} and remove its shoe pictures from the catalog?`)) {
                    onDeleteProduct(product.id);
                  }
                }}
                className="bg-red-50 hover:bg-red-100 border border-red-200/50 text-red-600 px-4 py-2.5 rounded-2xl transition-all cursor-pointer flex items-center gap-1.5 text-xs font-black active:scale-[0.97] shrink-0"
                title="Delete this shoe photo"
              >
                <Trash2 className="w-4 h-4" />
                <span className="hidden sm:inline">Delete Shoe</span>
              </button>
            </div>
            <p className="text-gray-500 text-xs sm:text-sm font-medium leading-relaxed">
              {product.description}
            </p>
          </div>

          <div className="flex justify-between items-center py-4 border-y border-gray-100">
            <span className="font-display font-[800] text-xl sm:text-2xl text-gray-900">
              ${product.price.toFixed(2)}
            </span>
            <div className="flex items-center gap-1.5">
              <div className="flex text-amber-500">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star 
                    key={star}
                    className={`w-4 h-4 ${
                      star <= Math.round(product.rating) ? 'fill-amber-500' : 'text-gray-200'
                    }`} 
                  />
                ))}
              </div>
              <span className="text-gray-400 font-bold text-xs select-none">
                ({product.reviewsCount} Reviews)
              </span>
            </div>
          </div>

          {/* Interactive Color selection */}
          <div className="space-y-2">
            <p className="text-xs font-bold text-gray-900 tracking-wide uppercase">
              Colorway: <span className="text-gray-500 font-semibold lowercase first-letter:uppercase">{selectedColor.name}</span>
            </p>
            <div className="flex gap-3">
              {product.colors.map((color, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedColor(color)}
                  className={`w-9 h-9 rounded-full shadow-sm relative transition-all duration-300 cursor-pointer ${
                    selectedColor.name === color.name ? 'ring-2 ring-primary ring-offset-2' : 'hover:scale-105'
                  }`}
                  style={{ backgroundColor: color.hex }}
                />
              ))}
            </div>
          </div>

          {/* Interactive Size systems with US/UK pickers */}
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <div className="flex bg-slate-100 rounded-lg p-0.5" id="size-format-switch">
                <button 
                  onClick={() => setSizeType('US')}
                  className={`px-3.5 py-1.5 rounded-md text-[10px] font-bold transition-all ${
                    sizeType === 'US' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-900'
                  }`}
                >
                  US
                </button>
                <button 
                  onClick={() => setSizeType('UK')}
                  className={`px-3.5 py-1.5 rounded-md text-[10px] font-bold transition-all ${
                    sizeType === 'UK' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-900'
                  }`}
                >
                  UK
                </button>
              </div>
              
              <button 
                onClick={() => setIsSizeGuideOpen(true)}
                className="text-primary hover:text-primary-hover font-bold text-xs underline cursor-pointer"
              >
                Size Guide
              </button>
            </div>

            {/* Grid display layout */}
            <div className="grid grid-cols-4 sm:grid-cols-6 gap-2">
              {product.sizes.map((sizeValue) => {
                const adjustedSize = sizeType === 'US' ? sizeValue : sizeValue - 1;
                const isSelected = selectedSize === sizeValue;
                return (
                  <button
                    key={sizeValue}
                    onClick={() => setSelectedSize(sizeValue)}
                    className={`h-11 sm:h-12 flex items-center justify-center border rounded-xl font-bold text-xs select-none cursor-pointer transition-all ${
                      isSelected 
                        ? 'border-primary bg-primary text-white shadow-sm' 
                        : 'border-slate-200 text-gray-700 hover:border-gray-500 hover:bg-slate-50'
                    }`}
                  >
                    {adjustedSize}
                  </button>
                );
              })}
            </div>
          </div>

        </div>

        {/* Specs Right Block */}
        <div className="space-y-6">
          
          {/* Bento specifics */}
          <div className="grid grid-cols-2 gap-4">
            
            <div className="p-5 bg-slate-50 rounded-2xl border border-slate-100 flex flex-col justify-between">
              <span className="p-2.5 bg-primary/10 rounded-xl text-primary w-fit mb-3">
                <Zap className="w-5 h-5 fill-primary" />
              </span>
              <h4 className="font-semibold text-gray-900 text-sm mb-1">Energy Response</h4>
              <p className="text-gray-500 text-[11px] font-light leading-relaxed">
                {product.responseFeature || 'Carbon-fiber reinforcement layers inside foam cells.'}
              </p>
            </div>

            <div className="p-5 bg-slate-50 rounded-2xl border border-slate-100 flex flex-col justify-between">
              <span className="p-2.5 bg-primary/10 rounded-xl text-primary w-fit mb-3">
                <Wind className="w-5 h-5" />
              </span>
              <h4 className="font-semibold text-gray-900 text-sm mb-1">Knit Breathe</h4>
              <p className="text-gray-500 text-[11px] font-light leading-relaxed">
                {product.breatheFeature || 'Laser-perforated micro weaves allowing quick heat dispersion.'}
              </p>
            </div>

          </div>

          {/* Description Specs bullet points */}
          <div className="space-y-3">
            <h3 className="font-display font-[800] text-lg text-gray-900 tracking-tight">
              The Future of Speed
            </h3>
            <p className="text-gray-500 text-xs leading-relaxed font-medium">
              We design elite specifications using multi-rigged testing parameters. Rest assured of premium, luxurious and unadulterated comfort with every single stride!
            </p>
            
            <div className="bg-slate-50 rounded-2xl p-5 border border-slate-100 space-y-2">
              {product.details ? (
                product.details.map((detail, idx) => (
                  <div key={idx} className="flex gap-2.5 text-xs text-gray-600 font-semibold items-center select-none">
                    <span className="text-primary font-bold">/</span>
                    <span>{detail}</span>
                  </div>
                ))
              ) : (
                <>
                  <div className="flex gap-2.5 text-xs text-gray-600 font-semibold items-center select-none">
                    <span className="text-primary font-bold">/</span>
                    <span>True-to-fit structure</span>
                  </div>
                  <div className="flex gap-2.5 text-xs text-gray-600 font-semibold items-center select-none">
                    <span className="text-primary font-bold">/</span>
                    <span>Weight: 210g average range</span>
                  </div>
                  <div className="flex gap-2.5 text-xs text-gray-600 font-semibold items-center select-none">
                    <span className="text-primary font-bold">/</span>
                    <span>Recycled micro fiber composition</span>
                  </div>
                  <div className="flex gap-2.5 text-xs text-gray-600 font-semibold items-center select-none">
                    <span className="text-primary font-bold">/</span>
                    <span>Imported craft assemblies</span>
                  </div>
                </>
              )}
            </div>
          </div>

        </div>

      </section>

      {/* Gallery roll showcase */}
      {product.gallery && product.gallery.length > 0 && (
        <section className="mt-12">
          <h4 className="font-display font-[800] text-lg text-gray-900 text-left mb-4 tracking-tight">
            Texture Gallery
          </h4>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {product.gallery.map((galleryImg, i) => (
              <div 
                key={i} 
                className={`rounded-2xl overflow-hidden bg-slate-50 border border-slate-100 aspect-square ${
                  i === 2 ? 'lg:col-span-2 aspect-auto h-full min-h-[160px]' : ''
                }`}
              >
                <img 
                  src={galleryImg}
                  alt={`Shoe details angle ${i + 1}`}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500 ease-out cursor-zoom-in"
                />
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Fixed bottom floating checkout bar */}
      <div className="fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-100/80 p-4 shadow-2xl">
        <div className="max-w-4xl mx-auto flex gap-3.5 items-center">
          
          <button 
            onClick={() => onToggleWishlist(product.id)}
            className="p-4 border border-slate-200 rounded-2xl text-gray-700 hover:bg-slate-50 hover:border-gray-300 active:scale-90 transition-all cursor-pointer"
            aria-label="Add to wishlist"
          >
            <Heart className={`w-5.5 h-5.5 transition-colors ${isLiked ? 'fill-red-500 text-red-500' : 'text-gray-700'}`} />
          </button>

          <button 
            onClick={handleAddToCart}
            className="flex-1 h-14 bg-slate-100 text-gray-900 font-bold rounded-2xl hover:bg-slate-200 active:scale-98 transition-all cursor-pointer text-xs uppercase tracking-wide"
          >
            Add to Bag
          </button>

          <button 
            onClick={() => onWhatsAppCheckout(product)}
            className="flex-[1.5] h-14 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-2xl active:scale-98 transition-all cursor-pointer shadow-lg shadow-emerald-600/10 text-xs uppercase tracking-wide flex items-center justify-center gap-1.5"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-white"></span>
            </span>
            <span>Order on WhatsApp</span>
          </button>

        </div>
      </div>

    </div>
  );
}
