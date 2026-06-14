import { useState, useMemo } from 'react';
import { ShoppingBag, Trash2, Minus, Plus, ArrowRight, Sparkles, AlertCircle } from 'lucide-react';
import { CartItem } from '../types';

interface CartViewProps {
  cartItems: CartItem[];
  onUpdateQty: (cartItemId: string, delta: number) => void;
  onRemoveItem: (cartItemId: string) => void;
  onCheckout: (subtotal: number, discount: number, tax: number, total: number) => void;
  onNavigateHome: () => void;
}

export default function CartView({
  cartItems,
  onUpdateQty,
  onRemoveItem,
  onCheckout,
  onNavigateHome,
}: CartViewProps) {
  const [promoInput, setPromoInput] = useState('');
  const [activeDiscountPercentage, setActiveDiscountPercentage] = useState<number>(0);
  const [promoError, setPromoError] = useState<string | null>(null);
  const [promoSuccess, setPromoSuccess] = useState<string | null>(null);

  // Apply promo algorithm
  const handleApplyPromo = () => {
    setPromoError(null);
    setPromoSuccess(null);
    
    const code = promoInput.trim().toUpperCase();
    if (!code) return;

    if (code === 'STEP20') {
      setActiveDiscountPercentage(20);
      setPromoSuccess('Promo applied: Enjoy 20% off your elite order!');
      setPromoInput('');
    } else if (code === 'WELCOME10') {
      setActiveDiscountPercentage(10);
      setPromoSuccess('Promo applied: Enjoy 10% off your introductory bag!');
      setPromoInput('');
    } else {
      setPromoError('Invalid promo code. Try codes STEP20 or WELCOME10!');
    }
  };

  // Math Calculations
  const subtotal = useMemo(() => {
    return cartItems.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  }, [cartItems]);

  const discountAmount = useMemo(() => {
    return subtotal * (activeDiscountPercentage / 100);
  }, [subtotal, activeDiscountPercentage]);

  const taxAmount = useMemo(() => {
    const taxableBasis = subtotal - discountAmount;
    return taxableBasis > 0 ? taxableBasis * 0.0833 : 0; // standard mock tax rate ~8.33%
  }, [subtotal, discountAmount]);

  const finalTotal = useMemo(() => {
    return subtotal - discountAmount + taxAmount;
  }, [subtotal, discountAmount, taxAmount]);

  // Checkout click flow
  const [isFinishingOrder, setIsFinishingOrder] = useState(false);

  const handleCheckoutClick = () => {
    if (cartItems.length === 0) return;
    setIsFinishingOrder(true);
    
    // Simulate payment process delay
    setTimeout(() => {
      onCheckout(subtotal, discountAmount, taxAmount, finalTotal);
      setIsFinishingOrder(false);
    }, 2000);
  };

  if (cartItems.length === 0) {
    return (
      <div className="max-w-2xl mx-auto px-5 py-20 text-center animate-fadeIn">
        <div className="bg-slate-100 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-6">
          <ShoppingBag className="w-10 h-10 text-gray-400" />
        </div>
        <h2 className="font-display font-[800] text-2xl text-gray-900 tracking-tight mb-2">
          Your bag is empty
        </h2>
        <p className="text-gray-500 text-sm max-w-sm mx-auto mb-8 font-medium">
          Once you select elite high-performance shoes, they will appear right here for checkout.
        </p>
        <button 
          onClick={onNavigateHome}
          className="bg-primary hover:bg-primary-hover text-white text-xs font-bold px-8 py-4 rounded-xl cursor-pointer transition-all shadow-md active:scale-95 uppercase tracking-wide"
        >
          Discover Sneakers
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-5 pb-32 animate-fadeIn text-left">
      
      {/* Checkout Transition Loading Screen */}
      {isFinishingOrder && (
        <div className="fixed inset-0 z-50 bg-white/95 backdrop-blur-md flex flex-col items-center justify-center p-5 animate-fadeIn">
          <div className="flex flex-col items-center gap-5 max-w-xs text-center">
            
            {/* Spinning Indicator circle */}
            <div className="w-12 h-12 rounded-full border-4 border-slate-100 border-t-primary animate-spin" />
            
            <h3 className="font-display font-[800] text-gray-900 text-lg tracking-tight">
              Reviewing Secure Payment
            </h3>
            <p className="text-gray-500 text-xs">
              Aligning transactions with elite shipping services. Generating your order tracking receipt shortly...
            </p>
          </div>
        </div>
      )}

      {/* Title Header */}
      <section className="mb-8 mt-4">
        <h2 className="font-display font-[800] text-2xl sm:text-3xl tracking-tight mb-1">
          Your Bag
        </h2>
        <p className="text-gray-500 text-xs font-medium">
          Review your selection before checkout. Standard members enjoy free secure delivery.
        </p>
      </section>

      {/* Cart Items Table List */}
      <section className="space-y-4 mb-10">
        {cartItems.map((item) => (
          <div 
            key={item.id}
            className="flex gap-4 p-4 rounded-2xl bg-white border border-slate-100 hover:shadow-md transition-shadow"
          >
            {/* Thumbnail */}
            <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-xl overflow-hidden bg-slate-50 flex-shrink-0 flex items-center justify-center">
              <img 
                src={item.product.image}
                alt={item.product.name}
                className="w-full h-full object-cover transform -rotate-6"
              />
            </div>

            {/* Info details */}
            <div className="flex-1 flex flex-col justify-between">
              
              <div className="flex justify-between items-start gap-2">
                <div className="text-left">
                  <span className="text-[9px] font-bold text-gray-400 capitalize">{item.product.brand}</span>
                  <h3 className="font-bold text-sm sm:text-base text-gray-950 leading-tight">
                    {item.product.name}
                  </h3>
                  <div className="flex flex-wrap gap-2 text-[10px] text-gray-400 font-semibold mt-1">
                    <span>Size: {item.selectedSize} EU</span>
                    <span className="w-1.5 h-1.5 rounded-full bg-slate-200 mt-1.5" />
                    <span>Color: {item.selectedColor.name}</span>
                  </div>
                </div>

                <p className="font-bold text-xs sm:text-sm text-primary">
                  ${(item.product.price * item.quantity).toFixed(2)}
                </p>
              </div>

              {/* Quantity selectors + Trash removes */}
              <div className="flex justify-between items-center mt-3">
                <div className="flex items-center gap-3 bg-slate-100 rounded-full px-3 py-1">
                  <button 
                    onClick={() => onUpdateQty(item.id, -1)}
                    className="p-1 text-gray-500 hover:text-black hover:scale-115 active:scale-90 transition-all cursor-pointer"
                    aria-label="Reduce quantity"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="text-xs font-bold text-gray-900 w-4 text-center select-none">
                    {item.quantity}
                  </span>
                  <button 
                    onClick={() => onUpdateQty(item.id, 1)}
                    className="p-1 text-gray-500 hover:text-black hover:scale-115 active:scale-90 transition-all cursor-pointer"
                    aria-label="Increase quantity"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>

                <button 
                  onClick={() => onRemoveItem(item.id)}
                  className="text-red-500 hover:text-red-600 flex items-center gap-1 hover:scale-105 active:scale-95 transition-all cursor-pointer"
                  aria-label="Remove item"
                >
                  <Trash2 className="w-4 h-4" />
                  <span className="text-[10px] font-bold uppercase tracking-wider hidden sm:inline">Remove</span>
                </button>
              </div>

            </div>
          </div>
        ))}
      </section>

      {/* Promo Code code section */}
      <section className="mb-10">
        <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-2 select-none">
          HAVE A PROMO CODE?
        </label>
        <div className="flex gap-2">
          <input 
            type="text"
            placeholder="Promo Code (STEP20, WELCOME10)"
            value={promoInput}
            onChange={(e) => setPromoInput(e.target.value)}
            className="flex-1 bg-white border border-slate-200 rounded-xl px-4 py-3 placeholder:text-gray-400 text-xs font-semibold focus:outline-none focus:border-primary transition-colors uppercase"
          />
          <button 
            onClick={handleApplyPromo}
            className="bg-gray-800 hover:bg-gray-900 text-white text-xs font-bold px-6 py-3.5 rounded-xl cursor-pointer transition-all active:scale-95"
          >
            Apply
          </button>
        </div>

        {promoError && (
          <p className="text-xs font-semibold text-red-500 mt-2 flex items-center gap-1 select-none">
            <AlertCircle className="w-3.5 h-3.5" /> {promoError}
          </p>
        )}
        {promoSuccess && (
          <p className="text-xs font-bold text-emerald-600 mt-2 flex items-center gap-1 select-none">
            <Sparkles className="w-3.5 h-3.5 fill-emerald-100" /> {promoSuccess}
          </p>
        )}
      </section>

      {/* Aggregate checkout details */}
      <section className="mb-4">
        <div className="p-6 rounded-3xl bg-white border border-slate-150 shadow-sm text-sm">
          <h4 className="font-display font-[800] text-gray-950 text-base mb-4 tracking-tight">Order Summary</h4>
          
          <div className="space-y-3 font-medium text-gray-600">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span className="font-bold text-gray-900">${subtotal.toFixed(2)}</span>
            </div>

            {/* Discount Line if exists */}
            {activeDiscountPercentage > 0 && (
              <div className="flex justify-between text-emerald-600 font-bold select-none">
                <span>Voucher Code Promotion (-{activeDiscountPercentage}%)</span>
                <span>-${discountAmount.toFixed(2)}</span>
              </div>
            )}

            <div className="flex justify-between">
              <span>Estimated Shipping</span>
              <span className="font-bold text-emerald-600">Free Secure Ground</span>
            </div>

            <div className="flex justify-between">
              <span>Required State Tax</span>
              <span className="font-bold text-gray-900">${taxAmount.toFixed(2)}</span>
            </div>

            {/* Total */}
            <div className="pt-4 border-t border-slate-100 flex justify-between items-end">
              <span className="font-display font-[800] text-base text-gray-950 tracking-tight">Total</span>
              <div className="text-right">
                <span className="font-display font-[800] text-xl sm:text-2xl text-primary leading-none block">
                  ${finalTotal.toFixed(2)}
                </span>
                <span className="text-[9px] text-gray-400 font-bold uppercase tracking-wider block mt-0.5">Secure VAT Included</span>
              </div>
            </div>
          </div>

          <button 
            onClick={handleCheckoutClick}
            disabled={cartItems.length === 0}
            className="mt-6 w-full bg-primary hover:bg-primary-hover text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:opacity-95 active:scale-[0.98] transition-all shadow-md text-xs uppercase tracking-wider cursor-pointer"
          >
            <span>Proceed to Checkout</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>

    </div>
  );
}
