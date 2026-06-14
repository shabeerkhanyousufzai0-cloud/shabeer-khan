import { useState, useEffect, useRef } from 'react';
import { Send, X, MessageSquare, Sparkles, SendHorizontal } from 'lucide-react';

interface AssistantChatProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (screen: 'home' | 'cart' | 'profile' | 'detail') => void;
}

export default function AssistantChat({ isOpen, onClose, onNavigate }: AssistantChatProps) {
  // Start chat with welcoming text
  const [messages, setMessages] = useState<Array<{ sender: 'bot' | 'user'; text: string; time: string }>>([
    {
      sender: 'bot',
      text: "Welcome to Yousafzai Store! I am your Elite Footwear Guide and personal shopper assistant. Looking to break velocity limits in our Aura series, tracking a package, or need help with loyalty points?",
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);

  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement | null>(null);

  // Auto-scroll on messages
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const quickReplies = [
    "🔥 Show me high-performance running shoes",
    "🎟️ How do I use my 1,250 loyalty points?",
    "⚡ What is the fastest sneaker in stock?",
    "📦 Tell me about size 9 EU fits"
  ];

  const handleSendMessage = (textToSend: string) => {
    if (!textToSend.trim()) return;

    // Append user message
    const userMsg = {
      sender: 'user' as const,
      text: textToSend,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    setMessages((prev) => [...prev, userMsg]);
    setInputText('');

    // Trigger typing simulation
    setIsTyping(true);

    setTimeout(() => {
      let botText = "Interesting query! Our elite master crafters are constantly updating standard product profiles. If you have any checkout questions, feel free to review your bag!";
      const prompt = textToSend.toLowerCase();

      // Quick keyword matches for smart simulated replies
      if (prompt.includes('running') || prompt.includes('performance') || prompt.includes('velocity')) {
        botText = "For sheer velocity and racing parameters, we strongly recommend the Aura Velocity X1 ($245.00) equipped with direct carbon fiber propulsion. For comfort, check out the AeroMax V1!";
      } else if (prompt.includes('points') || prompt.includes('loyalty') || prompt.includes('redeem')) {
        botText = "You currently have 1,250 points, Yousafzai Store member! Tap the User/Profile icon in your bottom navigation and click 'Redeem Rewards' to get voucher codes like STEP20 (20% off) instantly!";
      } else if (prompt.includes('fast') || prompt.includes('elite') || prompt.includes('released')) {
        botText = "The absolute flagship speed model is our Aura Velocity X1! It features pro-grade propulsion foam, drop-down carbon-fiber inserts, and is hand-assembled in Italy.";
      } else if (prompt.includes('size') || prompt.includes('fit') || prompt.includes('9')) {
        botText = "Our premium shoes fit exceptionally true to standard US/UK standards. Select your regular shoe size inside the product detail view. You can also view our detailed metric scale size guide directly!";
      } else if (prompt.includes('discount') || prompt.includes('promo') || prompt.includes('coupon') || prompt.includes('welcome')) {
        botText = "Try entering the code STEP20 inside your Shopping Bag screen to slice 20% off your total immediately! Alternatively, code WELCOME10 gives a neat 10% discount.";
      } else if (prompt.includes('bag') || prompt.includes('checkout') || prompt.includes('cart')) {
        botText = "Review your current sneaker package inside the 'Your Bag' tab. Click 'Proceed to Checkout' to complete your order and spawn a live active shipment inside your profile tracking console!";
      }

      setIsTyping(false);
      setMessages((prev) => [
        ...prev,
        {
          sender: 'bot',
          text: botText,
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
    }, 1200);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 sm:inset-auto sm:right-6 sm:bottom-[100px] z-50 w-full sm:w-96 h-full sm:h-[480px] bg-white sm:rounded-2xl shadow-2xl border border-gray-100 flex flex-col justify-between overflow-hidden animate-slideUp">
      
      {/* Header bar */}
      <div className="bg-gray-950 text-white p-4 flex items-center justify-between">
        <div className="flex items-center gap-2 text-left">
          <span className="p-2 bg-primary/20 rounded-lg text-primary">
            <MessageSquare className="w-4 h-4 fill-primary/30" />
          </span>
          <div>
            <h4 className="text-xs font-bold font-display uppercase tracking-wider block">Elite Assistant</h4>
            <span className="text-[9px] text-emerald-400 font-bold block flex items-center gap-1">
              <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-ping" /> Online Advisor
            </span>
          </div>
        </div>
        
        <button 
          onClick={onClose}
          className="p-1.5 rounded-full bg-white/10 hover:bg-white/20 transition-all text-white cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Messages body */}
      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50 text-xs text-left"
      >
        {messages.map((msg, i) => (
          <div 
            key={i} 
            className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
          >
            <div 
              className={`p-3 max-w-[80%] rounded-2xl ${
                msg.sender === 'user' 
                  ? 'bg-primary text-white font-medium rounded-tr-sm' 
                  : 'bg-white text-gray-800 font-medium rounded-tl-sm shadow-sm border border-slate-100/50'
              }`}
            >
              <p className="leading-relaxed">{msg.text}</p>
            </div>
            <span className="text-[8px] font-bold text-gray-400 mt-1 px-1">
              {msg.time}
            </span>
          </div>
        ))}

        {isTyping && (
          <div className="flex items-center gap-1.5 p-2 bg-white rounded-xl shadow-sm border border-slate-100/50 w-fit">
            <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" />
            <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce [animation-delay:0.2s]" />
            <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce [animation-delay:0.4s]" />
          </div>
        )}
      </div>

      {/* Footer controls with quick action list and text field */}
      <div className="bg-white border-t border-slate-100 p-3 space-y-3">
        
        {/* Quick action helper suggestions */}
        <div className="flex gap-1.5 overflow-x-auto hide-scrollbar pb-0.5">
          {quickReplies.map((reply, i) => (
            <button
              key={i}
              onClick={() => handleSendMessage(reply.replace(/[^a-zA-Z0-9\s]/g, '').trim())}
              className="text-[10px] font-semibold bg-slate-100 hover:bg-slate-200 text-gray-700 px-2.5 py-1.5 rounded-full whitespace-nowrap active:scale-95 transition-all cursor-pointer border border-transparent hover:border-slate-300"
            >
              {reply}
            </button>
          ))}
        </div>

        {/* Action input line */}
        <div className="flex gap-2">
          <input 
            type="text"
            placeholder="Ask me anything..."
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSendMessage(inputText)}
            className="flex-1 bg-slate-100 border-none rounded-xl px-4 py-2.5 text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-primary/20 transition-all text-gray-900"
          />
          <button 
            onClick={() => handleSendMessage(inputText)}
            className="p-2.5 bg-primary hover:bg-primary-hover rounded-xl text-white active:scale-90 transition-all cursor-pointer shadow-sm"
          >
            <SendHorizontal className="w-4 h-4" />
          </button>
        </div>

      </div>

    </div>
  );
}
