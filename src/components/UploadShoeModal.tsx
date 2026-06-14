import React, { useState } from 'react';
import { X, Sparkles, UploadCloud, Check, DollarSign, Tag, Image as ImageIcon } from 'lucide-react';
import { Product, Colorway } from '../types';

interface UploadShoeModalProps {
  isOpen: boolean;
  onClose: () => void;
  onUploadProduct: (product: Product) => void;
}

// Premium preset shoe mockup URLs to render beautiful mock footwear immediately 
const PRESET_VEHICLE_IMAGES = [
  {
    name: 'Aero Volt Pro (Neon Lime)',
    url: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&q=80',
    colorHex: '#10B981',
    colorName: 'Lime Volt'
  },
  {
    name: 'Yousafzai Classic (White Leather)',
    url: 'https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?auto=format&fit=crop&w=600&q=80',
    colorHex: '#FAFAFA',
    colorName: 'Premium White'
  },
  {
    name: 'Crimson Velocity (Cherry Red)',
    url: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=600&q=80',
    colorHex: '#EF4444',
    colorName: 'Siren Crimson'
  },
  {
    name: 'Lunar Horizon (Cobalt Blue)',
    url: 'https://images.unsplash.com/photo-1512374382149-4332c6c02153?auto=format&fit=crop&w=600&q=80',
    colorHex: '#1D4ED8',
    colorName: 'Deep Cobalt'
  },
  {
    name: 'Vortex Elite (Dark Charcoal)',
    url: 'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=600&q=80',
    colorHex: '#374151',
    colorName: 'Obsidian Grey'
  },
  {
    name: 'Sunset Ignite (Sunset Orange)',
    url: 'https://images.unsplash.com/photo-1575537302964-96cd47c06b1b?auto=format&fit=crop&w=600&q=80',
    colorHex: '#F97316',
    colorName: 'Tangerine Flare'
  }
];

export default function UploadShoeModal({ isOpen, onClose, onUploadProduct }: UploadShoeModalProps) {
  const [name, setName] = useState('');
  const [brand, setBrand] = useState('Yousafzai Elite');
  const [category, setCategory] = useState('Running');
  const [priceStr, setPriceStr] = useState('180');
  const [customImage, setCustomImage] = useState('');
  const [deviceImageName, setDeviceImageName] = useState('');
  const [selectedPresetIdx, setSelectedPresetIdx] = useState<number>(0);
  const [description, setDescription] = useState('');
  const [colorName, setColorName] = useState('Default Edition');
  const [colorHex, setColorHex] = useState('#102820');

  // Input validation
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  if (!isOpen) return null;

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setDeviceImageName(file.name);
      const reader = new FileReader();
      reader.onloadend = () => {
        if (typeof reader.result === 'string') {
          setCustomImage(reader.result);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!name.trim()) {
      setError('Please enter a shoe name');
      return;
    }
    const priceNum = parseFloat(priceStr);
    if (isNaN(priceNum) || priceNum <= 0) {
      setError('Please specify a valid positive price');
      return;
    }

    // Determine target sneaker image Url
    let finalImageUrl = PRESET_VEHICLE_IMAGES[selectedPresetIdx].url;
    let finalColorName = PRESET_VEHICLE_IMAGES[selectedPresetIdx].colorName;
    let finalColorHex = PRESET_VEHICLE_IMAGES[selectedPresetIdx].colorHex;

    if (customImage.trim()) {
      finalImageUrl = customImage.trim();
      finalColorName = colorName.trim() || 'Custom Hue';
      finalColorHex = colorHex;
    }

    const newProduct: Product = {
      id: `custom-shoe-${Date.now()}`,
      name: name.trim(),
      brand: brand.trim() || 'YOUSAFZAI STORE',
      category: category,
      price: priceNum,
      image: finalImageUrl,
      description: description.trim() || 'New high-performance lifestyle release curated dynamically by the Yousafzai Store team.',
      rating: 5.0, // Brand new item starts at perfect 5 stars rating
      reviewsCount: 1,
      colors: [
        {
          name: finalColorName,
          hex: finalColorHex,
          image: finalImageUrl
        }
      ],
      sizes: [7, 8, 9, 10, 11, 12],
      responseFeature: 'Custom elite reactive cushioning.',
      breatheFeature: 'Enhanced ventilation mesh matrix.',
      details: [
        'Exclusive premium crafted footwear release',
        'Engineered for both lifestyle and running durability',
        'Water-repellent construction with breathable fibers'
      ],
      gallery: [
        finalImageUrl
      ]
    };

    onUploadProduct(newProduct);
    setSuccess(true);
    
    setTimeout(() => {
      setSuccess(false);
      setName('');
      setPriceStr('180');
      setCustomImage('');
      setDescription('');
      onClose();
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-[125] bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-3xl w-full max-w-lg overflow-hidden shadow-2xl animate-scaleUp my-8 border border-slate-100">
        
        {/* Modal Banner Header */}
        <div className="bg-slate-950 text-white p-6 relative">
          <button 
            type="button"
            onClick={onClose}
            className="absolute top-4 right-4 p-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white transition-all cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
          
          <div className="flex items-center gap-3 text-left">
            <div className="w-12 h-12 rounded-2xl bg-primary flex items-center justify-center">
              <UploadCloud className="w-6 h-6 text-white" />
            </div>
            <div>
              <span className="text-[9px] font-bold uppercase tracking-widest text-emerald-400 block leading-none mb-1">Seller Studio Portal</span>
              <h3 className="font-display font-[800] text-xl tracking-tight leading-none text-white">Upload New Shoe Item</h3>
            </div>
          </div>
        </div>

        {success ? (
          <div className="p-10 text-center space-y-4">
            <div className="w-16 h-16 bg-emerald-50 rounded-full flex items-center justify-center mx-auto text-emerald-500 animate-bounce">
              <Check className="w-8 h-8 font-extrabold" />
            </div>
            <div>
              <h3 className="text-lg font-extrabold text-slate-800">Shoe Added Successfully!</h3>
              <p className="text-xs text-gray-400 mt-1">
                Your new high-performance shoe has been indexed and is available immediately for orders.
              </p>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 space-y-5 text-left max-h-[80vh] overflow-y-auto">
            {error && (
              <div className="bg-rose-50 border border-rose-100/50 text-rose-600 text-xs font-semibold p-3.5 rounded-xl">
                ⚠️ {error}
              </div>
            )}

            {/* Title / Name */}
            <div className="space-y-1.5">
              <label className="block text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">Shoe Model Name <span className="text-rose-500">*</span></label>
              <input 
                type="text"
                placeholder="e.g. Aura Air Genesis, Yousafzai Speed V2"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all text-gray-900"
              />
            </div>

            {/* Grid for Brand, Category & Price */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {/* Brand */}
              <div className="space-y-1.5">
                <label className="block text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">Shoe Brand</label>
                <input 
                  type="text"
                  placeholder="e.g. Yousafzai Store, Aura Sport"
                  value={brand}
                  onChange={(e) => setBrand(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all text-gray-900"
                />
              </div>

              {/* Category */}
              <div className="space-y-1.5">
                <label className="block text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">Category</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-primary/20 transition-all text-gray-900 appearance-none"
                >
                  <option value="Running">Running</option>
                  <option value="Simple Chappal">Simple Chappal</option>
                  <option value="Lifestyle">Lifestyle</option>
                  <option value="Limited Drops">Limited Drops</option>
                </select>
              </div>

              {/* Price */}
              <div className="space-y-1.5">
                <label className="block text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">Shoe Price ($ USD) <span className="text-rose-500">*</span></label>
                <div className="relative">
                  <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 text-xs font-bold">
                    <DollarSign className="w-3.5 h-3.5" />
                  </span>
                  <input 
                    type="number"
                    value={priceStr}
                    onChange={(e) => setPriceStr(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-8 pr-4 py-3 text-xs font-bold focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all text-gray-900"
                  />
                </div>
              </div>
            </div>

            {/* Description */}
            <div className="space-y-1.5">
              <label className="block text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">Design Details / Description</label>
              <textarea 
                rows={2}
                placeholder="Exquisite hand-stitched premium fibers designed for supreme athletic performance..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all text-gray-900"
              />
            </div>

            {/* Option A: Select Preset Design Shoes */}
            <div className="space-y-3">
              <div className="flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-emerald-500 fill-emerald-500" />
                <label className="block text-[10px] font-extrabold text-slate-900 uppercase tracking-wider">Pick a Premium Footwear Asset Design</label>
              </div>
              
              <div className="grid grid-cols-3 gap-2.5">
                {PRESET_VEHICLE_IMAGES.map((preset, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => {
                      setSelectedPresetIdx(i);
                      setCustomImage(''); // Reset custom
                      setDeviceImageName('');
                    }}
                    className={`relative rounded-xl overflow-hidden border aspect-square transition-all group cursor-pointer ${
                      selectedPresetIdx === i && !customImage
                        ? 'border-emerald-500 ring-2 ring-emerald-500/20 shadow-md'
                        : 'border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <img 
                      src={preset.url} 
                      alt={preset.name}
                      style={{ contentVisibility: 'auto' }}
                      className="w-full h-full object-cover" 
                      referrerPolicy="no-referrer"
                    />
                    
                    {/* Tick Overlay */}
                    {selectedPresetIdx === i && !customImage && (
                      <div className="absolute top-1 right-1 bg-emerald-500 text-white rounded-full p-0.5 shadow">
                        <Check className="w-2.5 h-2.5 font-bold" />
                      </div>
                    )}

                    {/* Gradient name indicator */}
                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-gray-900 via-gray-900/40 to-transparent p-1">
                      <span className="text-[8px] font-bold text-white block truncate">{preset.name}</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Option B: Device Upload or Custom Link */}
            <div className="pt-2 border-t border-slate-100 space-y-4">
              <span className="text-[10px] font-bold text-slate-400 block uppercase">Or upload custom shoe photo</span>
              
              <div className="space-y-3">
                {/* File Upload Selector from device */}
                <div className="flex flex-col sm:flex-row gap-3">
                  <label className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-emerald-50 hover:bg-emerald-100/80 border border-emerald-200/50 rounded-xl cursor-pointer text-emerald-800 text-xs font-bold transition-all active:scale-98">
                    <UploadCloud className="w-4 h-4 text-emerald-600 animate-pulse" />
                    <span>{deviceImageName ? 'Change Device Photo' : 'Select Photo from Device'}</span>
                    <input 
                      type="file" 
                      accept="image/*" 
                      onChange={handleFileChange} 
                      className="hidden" 
                    />
                  </label>
                  
                  {deviceImageName && (
                    <div className="flex-[1.5] bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 flex items-center justify-between text-xs">
                      <span className="text-gray-600 font-semibold truncate max-w-[160px]">{deviceImageName}</span>
                      <button 
                        type="button" 
                        onClick={() => {
                          setDeviceImageName('');
                          setCustomImage('');
                        }}
                        className="text-gray-400 hover:text-rose-500 font-extrabold px-1 text-xs cursor-pointer"
                      >
                        Clear
                      </button>
                    </div>
                  )}
                </div>

                {/* Direct image link alternative option */}
                <div className="relative">
                  <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400">
                    <ImageIcon className="w-3.5 h-3.5" />
                  </span>
                  <input 
                    type="text"
                    placeholder="Or paste direct image URL (https://...)"
                    value={customImage.startsWith('data:') ? '' : customImage}
                    onChange={(e) => {
                      setCustomImage(e.target.value);
                      if (e.target.value) {
                        setDeviceImageName(''); // clear device file of prior file choice
                      }
                    }}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-9 pr-4 py-3 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all text-gray-900 placeholder:text-gray-400"
                  />
                </div>

                {/* Live Preview & custom details for custom selected image */}
                {customImage.trim().length > 0 && (
                  <div className="animate-slideDown p-3.5 bg-slate-50 rounded-2xl border border-slate-200/60 space-y-3.5">
                    <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Image Thumbnail Preview</div>
                    
                    <div className="flex items-center gap-3 bg-white p-2.5 rounded-xl border border-slate-100">
                      <img 
                        src={customImage} 
                        alt="Selected mockup view" 
                        className="w-16 h-16 object-cover rounded-lg border border-slate-200"
                        referrerPolicy="no-referrer"
                      />
                      <div className="flex-1 min-w-0">
                        <span className="text-[9px] font-extrabold text-emerald-600 uppercase bg-emerald-50 px-1.5 py-0.5 rounded">Ready to Publish</span>
                        <div className="text-gray-500 text-[10px] font-semibold mt-1 truncate">
                          {deviceImageName ? `Local File: ${deviceImageName}` : 'Injected Web URL Asset'}
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3.5 pt-1.5 border-t border-slate-100">
                      <div className="space-y-1">
                        <label className="text-[9px] font-black text-slate-500 block uppercase">Color Name description</label>
                        <input 
                          type="text"
                          placeholder="e.g. Volt Lime, Charcoal"
                          value={colorName}
                          onChange={(e) => setColorName(e.target.value)}
                          className="w-full bg-white border border-slate-200 rounded-lg px-2.5 py-1.5 text-xs font-semibold focus:outline-none text-gray-900"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[9px] font-black text-slate-500 block uppercase">Color Circle Dot</label>
                        <div className="flex items-center gap-2">
                          <input 
                            type="color"
                            value={colorHex}
                            onChange={(e) => setColorHex(e.target.value)}
                            className="w-8 h-8 rounded-lg border border-slate-200 bg-transparent cursor-pointer p-0"
                          />
                          <span className="text-[10px] font-mono font-bold text-gray-500">{colorHex}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Actions Footer row */}
            <div className="pt-4 flex items-center gap-3">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 bg-slate-100 hover:bg-slate-200 text-gray-600 font-bold h-12 rounded-xl text-xs uppercase tracking-wide transition-all active:scale-95 cursor-pointer"
              >
                Discard
              </button>
              
              <button
                type="submit"
                className="flex-1.5 bg-slate-900 hover:bg-slate-800 text-white font-bold h-12 rounded-xl text-xs uppercase tracking-wider transition-all active:scale-95 cursor-pointer flex items-center justify-center gap-1.5 shadow-md"
              >
                <span>Publish item Live</span>
                <Check className="w-4 h-4" />
              </button>
            </div>

          </form>
        )}

      </div>
    </div>
  );
}
