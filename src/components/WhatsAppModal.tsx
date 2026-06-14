import { useState } from 'react';
import { X, Copy, Check, MessageSquare, ExternalLink, Phone, Home } from 'lucide-react';
import { Product } from '../types';

interface WhatsAppModalProps {
  isOpen: boolean;
  onClose: () => void;
  product: Product | null;
  onGoHome?: () => void;
}

export default function WhatsAppModal({ isOpen, onClose, product, onGoHome }: WhatsAppModalProps) {
  const [copied, setCopied] = useState(false);
  const [hasClickedConnect, setHasClickedConnect] = useState(false);
  const localNumber = '03139074200';
  const displayInternationalNumber = '+92 313 9074200';
  const whatsappLinkNumber = '923139074200';

  if (!isOpen) return null;

  // Custom text based on whether a product is selected
  const defaultText = `assalam o alaikum ! i am interested in ordering this shoe from yousafzai store`;

  const whatsappUrl = `https://wa.me/${whatsappLinkNumber}?text=${encodeURIComponent(defaultText)}`;

  const handleCopyNumber = () => {
    navigator.clipboard.writeText(localNumber);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleConnectClick = () => {
    setHasClickedConnect(true);
  };

  return (
    <div className="fixed inset-0 z-[120] bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl w-full max-w-md overflow-hidden shadow-2xl animate-scaleUp border border-slate-100">
        
        {/* Banner with brand identity */}
        <div className="bg-emerald-600 text-white p-6 relative">
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 p-1.5 rounded-full bg-black/10 hover:bg-black/20 text-white transition-all cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-4 h-4" />
          </button>
          
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center">
              <MessageSquare className="w-6 h-6 text-white fill-white/20" />
            </div>
            <div className="text-left">
              <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-100 block">WhatsApp Order Desk</span>
              <h3 className="font-display font-[800] text-xl tracking-tight leading-none text-white">Yousafzai Store</h3>
            </div>
          </div>
        </div>

        {/* Content Details */}
        <div className="p-6 space-y-6 text-left">
          
          {hasClickedConnect ? (
            <div className="text-center py-4 space-y-4">
              <div className="w-16 h-16 bg-emerald-50 rounded-full flex items-center justify-center mx-auto text-emerald-500">
                <Check className="w-8 h-8 font-black" />
              </div>
              <div>
                <h3 className="text-base font-extrabold text-slate-800">Order Initiated on WhatsApp!</h3>
                <p className="text-xs text-gray-500 mt-1 max-w-[280px] mx-auto leading-relaxed">
                  We have redirected you to WhatsApp to complete your order of <strong className="text-emerald-700">{product?.name || "the sneakers"}</strong>. What would you like to do next?
                </p>
              </div>
              
              {onGoHome && (
                <button
                  onClick={() => {
                    setHasClickedConnect(false);
                    onGoHome();
                  }}
                  className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold h-12 rounded-2xl transition-all cursor-pointer flex items-center justify-center gap-2 text-xs uppercase tracking-wider shadow-md active:scale-98"
                >
                  <Home className="w-4 h-4" />
                  <span>Go to Home Page</span>
                </button>
              )}
              
              <button
                onClick={() => setHasClickedConnect(false)}
                className="w-full hover:bg-slate-50 text-gray-400 font-bold h-10 rounded-xl transition-all cursor-pointer text-xs uppercase tracking-wide border border-transparent hover:border-slate-200"
              >
                Go Back to Contact details
              </button>
            </div>
          ) : (
            <>
              {product ? (
                <div className="bg-slate-50 border border-slate-100 rounded-2xl p-4 flex items-center gap-3">
                  <img 
                    src={product.image} 
                    alt={product.name} 
                    className="w-14 h-14 object-cover rounded-xl border border-slate-200/50 bg-white"
                    referrerPolicy="no-referrer"
                  />
                  <div className="flex-1 min-w-0">
                    <span className="text-[9px] font-bold text-gray-400 uppercase tracking-widest leading-none block mb-0.5">{product.brand}</span>
                    <h4 className="text-xs font-bold text-gray-900 truncate leading-tight mb-1">{product.name}</h4>
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-extrabold text-emerald-600">${product.price.toFixed(2)}</span>
                      <span className="text-[10px] text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded font-bold">In Stock</span>
                    </div>
                  </div>
                </div>
              ) : (
                <p className="text-xs text-gray-500 font-medium leading-relaxed">
                  Contact our sales representatives directly on WhatsApp to place your order or ask questions about custom sizes.
                </p>
              )}

              {/* Number Display Cards */}
              <div className="space-y-3">
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">Official Contact Numbers</span>
                
                {/* Pakistan local standard representation */}
                <div className="flex items-center justify-between p-3.5 bg-slate-50 hover:bg-slate-100/70 border border-slate-100 rounded-xl transition-all">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-emerald-50 rounded-lg text-emerald-600">
                      <Phone className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="text-[9px] font-bold text-gray-400 tracking-wider block leading-none mb-1">Local Number (Pak)</span>
                      <span className="text-sm font-bold font-mono text-gray-900">{localNumber}</span>
                    </div>
                  </div>
                  <button
                    onClick={handleCopyNumber}
                    className="p-2.5 hover:bg-white rounded-xl border border-transparent hover:border-slate-200 text-gray-500 hover:text-emerald-600 transition-all cursor-pointer flex items-center justify-center gap-1.5 text-[10px] font-bold active:scale-95"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-600" />
                        <span>Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                {/* International representation */}
                <div className="flex items-center gap-3 p-3.5 bg-slate-50 border border-slate-100 rounded-xl">
                  <div className="p-2 bg-emerald-50 rounded-lg text-emerald-600">
                    <ExternalLink className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[9px] font-bold text-gray-400 tracking-wider block leading-none mb-1">International Standard</span>
                    <span className="text-xs font-extrabold text-gray-900">{displayInternationalNumber}</span>
                  </div>
                </div>
              </div>

              {/* Preset message previews */}
              <div className="space-y-1.5">
                <span className="text-[10px] font-bold text-gray-400 tracking-wider uppercase block">Pre-filled Chat Message (Includes shoe photo link)</span>
                <div className="bg-slate-50 text-gray-600 text-[11px] font-medium leading-relaxed p-3.5 rounded-xl border border-slate-100/50 max-h-24 overflow-y-auto italic whitespace-pre-line">
                  {defaultText}
                </div>
              </div>

              {/* Navigation Action CTA triggers */}
              <div className="pt-2 flex flex-col gap-2.5">
                <a 
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={handleConnectClick}
                  className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold h-13 rounded-2xl transition-all cursor-pointer flex items-center justify-center gap-2 text-xs uppercase tracking-wider shadow-lg shadow-emerald-600/10 hover:shadow-emerald-500/20 active:scale-98"
                >
                  <MessageSquare className="w-4 h-4 fill-white" />
                  <span>Connect on WhatsApp</span>
                  <ExternalLink className="w-3.5 h-3.5 ml-1" />
                </a>

                {onGoHome && (
                  <button
                    onClick={onGoHome}
                    className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold h-11 rounded-2xl transition-all cursor-pointer text-xs uppercase tracking-wide flex items-center justify-center gap-1.5 active:scale-[0.98] shadow-sm"
                  >
                    <Home className="w-3.5 h-3.5" />
                    <span>Go to Home Page</span>
                  </button>
                )}
                
                <button
                  onClick={onClose}
                  className="w-full hover:bg-slate-50 text-gray-500 font-bold h-11 rounded-2xl transition-all cursor-pointer text-xs uppercase tracking-wide border border-transparent hover:border-slate-200"
                >
                  Maybe Later
                </button>
              </div>
            </>
          )}

        </div>

      </div>
    </div>
  );
}
