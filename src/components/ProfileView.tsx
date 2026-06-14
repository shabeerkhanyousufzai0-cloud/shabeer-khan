import { useState } from 'react';
import { ShieldCheck, Award, Zap, Grid, Heart, ChevronRight, X, Sparkles, CheckCircle2 } from 'lucide-react';
import { User, Order } from '../types';

interface ProfileViewProps {
  user: User;
  activeOrders: Order[];
  onRedeemPoints: (cost: number) => void;
  onClearActiveOrders: () => void;
}

export default function ProfileView({
  user,
  activeOrders,
  onRedeemPoints,
  onClearActiveOrders,
}: ProfileViewProps) {
  const [isRewardsOpen, setIsRewardsOpen] = useState(false);
  const [selectedReward, setSelectedReward] = useState<string | null>(null);

  // Available loyalty rewards
  const rewardsList = [
    { id: 'r1', title: '20% off Order Coupon (code: STEP20)', points: 500, detail: 'Unlock 20% off on any footwear in active stock. Copy code STEP20 upon redemption.' },
    { id: 'r2', title: '10% off Order Coupon (code: WELCOME10)', points: 250, detail: 'Unlock 10% off on any baseline runners. Copy WELCOME10 upon redemption.' },
    { id: 'r3', title: 'Elite Shoe Polish Protective KIT', points: 800, detail: 'Our high-end natural wax and brush set. Delivers standard premium shines.' },
    { id: 'r4', title: 'VIP Launch Event Reservation', points: 1200, detail: 'Get first-priority invite slots to our future immersive drop pop-ups.' },
  ];

  const handleRedeem = (rewardTitle: string, pointCost: number) => {
    if (user.points < pointCost) {
      alert("Insufficient point balances. Keep purchasing elite sneakers to earn more points!");
      return;
    }
    onRedeemPoints(pointCost);
    setSelectedReward(`Redeemed Successfully: ${rewardTitle}! Copy any appropriate promo standard code during checkout.`);
    setTimeout(() => {
      setSelectedReward(null);
    }, 5000);
  };

  // Select historical orders
  const historicalDisplayList = [
    { name: 'Aero-Max Crimson 2', price: 180.00, date: 'Delivered Feb 12, 2024', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAiZuGOyf-koezCiEakhZVBX7mp885GMVbkHnNOuuZVpu4QYoh6wMeuQm4kzRfYWFG6lEVNVo4jFfIq1W9g7ZD0HjFkXqZ6CPO-Er5HX9XRBqEpNJSyBR8M8IcaWPii0Fe5yw4JGkRReENY4-VbDWj8wsVah5h3cUbebzJ3hUIaBdxRns6y-Q77He4Wmq5RShRhd0HLoCsPYffrD7pyF7Kz7cheBRhkhfX5ZWbnNgvUPvXvSO_mVJi7QiQgBP1W5Fg8TYboJffAExw' },
    { name: 'Urban Nomad Low', price: 245.00, date: 'Delivered Dec 28, 2023', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCRHD4e9Pg51DMeVhNDgqS995lFv9GGgFfeQsaHDZoIqKOSi1aQqxXwpV9vyy3acV6kVI0xSk7539E11F4JzTjB2x2YSI9rAnTatNHM63XgrctREjMTe6tQDcj5GKdC4n6vXzMN9u9neRsVXhEeikaZ1q_5fCRk-XN_gLS8xAWULxlXCp4F_ekcj9OzHf57hQLncrL52reoMxfVSC1uaT3PUGKcxsY19zEp-zLzlVi3wTePCtZOei4Ee8hic6u8ayJ18yZFCapfdfs' },
    { name: 'Midnight Phantom Pro', price: 210.00, date: 'Delivered Nov 15, 2023', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDcPR1PlXt9iu9hTtMoEo3lEZsZUWrZcMN71jHQ9U77VC2vv0cWDkoBRUaqsKZpzIDSGcBJ6aPLfxLthrI740L3SXBjtKAEqoTnaIhHpz-lu7aNRuUdGsPbUL3N3MQipHrPfuC38GSlkoojKwVt5gbK_P2cuBB736yhjXFLc6w4WvNsi03Oi1oK4B7867qT031tvzEDhRtR-vYDON82NGoWi_FeuKMEKhXjfdvZLvjtYnkD4XvM6YUpVmbuJscqCHf1aq9ka2cIGvY' }
  ];

  return (
    <div className="max-w-2xl mx-auto px-5 pb-32 animate-fadeIn text-left">
      
      {/* Rewards Redeem Drawer Modal */}
      {isRewardsOpen && (
        <div className="fixed inset-0 z-50 bg-gray-950/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl w-full max-w-md p-6 relative max-h-[85vh] overflow-y-auto">
            <button 
              onClick={() => setIsRewardsOpen(false)}
              className="absolute top-4 right-4 p-2 bg-slate-100 rounded-full hover:bg-slate-200"
            >
              <X className="w-4 h-4 text-gray-700" />
            </button>
            
            <div className="text-center mb-5">
              <span className="inline-block bg-primary/10 rounded-2xl p-2.5 text-primary mb-2">
                <Award className="w-6 h-6 fill-primary/30" />
              </span>
              <h4 className="font-display font-[800] text-gray-950 text-xl tracking-tight">Redeem Loyalty Rewards</h4>
              <p className="text-xs text-gray-500 font-medium">Your current balance: <span className="text-primary font-bold">{user.points} Points</span></p>
            </div>

            {selectedReward && (
              <div className="mb-4 bg-emerald-50 border border-emerald-100 p-4 rounded-xl text-emerald-800 text-xs font-semibold flex items-center gap-2 select-none animate-bounce">
                <Sparkles className="w-4 h-4 fill-emerald-200" />
                <p>{selectedReward}</p>
              </div>
            )}

            <div className="space-y-3">
              {rewardsList.map((reward) => (
                <div 
                  key={reward.id}
                  className={`p-4 rounded-2xl border text-left ${
                    user.points >= reward.points 
                      ? 'border-slate-150 bg-slate-50/50 hover:bg-slate-50' 
                      : 'border-slate-100 opacity-60'
                  }`}
                >
                  <div className="flex justify-between items-start gap-2">
                    <div>
                      <h5 className="font-bold text-xs sm:text-sm text-gray-950">{reward.title}</h5>
                      <p className="text-[11px] text-gray-500 mt-1 leading-relaxed">{reward.detail}</p>
                    </div>
                    <span className="font-bold text-xs bg-primary/15 text-primary rounded-lg px-2.5 py-1 flex-shrink-0">
                      {reward.points} pts
                    </span>
                  </div>
                  
                  {user.points >= reward.points && (
                    <button
                      onClick={() => handleRedeem(reward.title, reward.points)}
                      className="mt-3 bg-primary hover:bg-primary-hover text-white text-[10px] font-bold px-4 py-2 rounded-lg cursor-pointer transition-all active:scale-95"
                    >
                      Redeem Reward
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* User Header Profile Section */}
      <section className="flex items-center gap-4 mt-6">
        <div className="relative">
          <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full overflow-hidden border-2 border-primary-container p-1 bg-slate-100 shadow-sm flex items-center justify-center">
            <img 
              src={user.avatar} 
              alt={user.name} 
              className="w-full h-full object-cover rounded-full"
            />
          </div>
          <div className="absolute bottom-1 right-1 bg-primary text-white rounded-full p-1 border-3 border-white shadow-md">
            <ShieldCheck className="w-3.5 h-3.5 fill-white text-primary" />
          </div>
        </div>

        <div className="text-left space-y-1">
          <h2 className="font-display font-[800] text-xl sm:text-2xl text-gray-900 tracking-tight leading-none">
            {user.name}
          </h2>
          <div className="flex flex-wrap items-center gap-2">
            <span className="bg-primary/10 text-primary text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider">
              Premium Member
            </span>
            <span className="text-gray-400 font-semibold text-[10px]">• Joined {user.joinedDate}</span>
          </div>
        </div>
      </section>

      {/* Loyalty Bento points Section */}
      <section className="bg-primary text-white rounded-3xl p-6 sm:p-8 shadow-md relative overflow-hidden mt-8">
        <div className="relative z-10 text-left space-y-1">
          <p className="text-blue-100 font-bold text-[10px] uppercase tracking-widest leading-none select-none">
            LOYALTY BALANCE
          </p>
          <div className="flex items-baseline gap-1.5 py-1">
            <span className="font-display font-[800] text-4xl sm:text-5xl tracking-tight leading-none">
              {user.points.toLocaleString()}
            </span>
            <span className="font-bold text-xs text-blue-100">Points</span>
          </div>

          <div className="flex gap-2.5 pt-4">
            <button 
              onClick={() => setIsRewardsOpen(true)}
              className="bg-white text-primary font-bold text-xs px-5 py-3 rounded-xl cursor-pointer transition-all active:scale-95 shadow-md flex items-center gap-1.5 hover:bg-slate-50"
            >
              <Award className="w-4 h-4 fill-primary/15" />
              <span>Redeem Rewards</span>
            </button>
            <button 
              onClick={() => alert("Your Premium tier grants access to Limited Drops, Free standard deliveries, and first-access launching events.")}
              className="bg-white/10 backdrop-blur-md border border-white/20 text-white font-bold text-xs px-5 py-3 rounded-xl cursor-pointer transition-all active:scale-95"
            >
              Tier Benefits
            </button>
          </div>
        </div>

        {/* Diagonal aesthetic elements */}
        <div className="absolute -right-8 -top-8 w-36 h-36 bg-white/5 rounded-full blur-2xl pointer-events-none" />
        <div className="absolute right-4 bottom-2 text-white/5 font-display font-extrabold text-8xl pointer-events-none uppercase tracking-widest select-none">
          Loyal
        </div>
      </section>

      {/* Active Orders Section */}
      <section className="mt-10">
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-display font-[800] text-lg text-gray-950 tracking-tight">
            Active Orders
          </h3>
          {activeOrders.length > 0 && (
            <button 
              onClick={onClearActiveOrders}
              className="text-gray-400 hover:text-gray-600 text-[10px] font-bold uppercase tracking-wider cursor-pointer"
            >
              Clear History
            </button>
          )}
        </div>

        {activeOrders.length === 0 ? (
          <div className="p-8 rounded-3xl bg-slate-50 border border-slate-100/50 text-center text-gray-500 text-xs font-semibold select-none leading-relaxed">
            <Grid className="w-8 h-8 text-gray-300 mx-auto mb-2" />
            No active shipments traveling. Grab elite running gear to initialize delivery tracking!
          </div>
        ) : (
          <div className="space-y-4">
            {activeOrders.map((order) => (
              <div 
                key={order.id}
                className="bg-white border border-slate-150 rounded-2xl p-5 shadow-sm text-left font-medium"
              >
                <div className="flex gap-4">
                  {/* Order Img */}
                  <div className="w-16 h-16 bg-slate-50 rounded-xl overflow-hidden flex-shrink-0 flex items-center justify-center p-1.5 border border-slate-100">
                    <img 
                      src={order.imageUrl || 'https://lh3.googleusercontent.com/aida-public/AB6AXuCWawLjzaM47QRFUzaarIKTC6I-dE3PecZqANiwinwlPewFVwfNQz8NYWzoI96n-5Ja13oiNi86HQn4yXpTukZ13oNeDJzW9vo8WhSxYqeeeKUwZSAzM2igQlOcevyiQAdWl7fZkenzXB_rPQaSefdK7NLbLMoSic1DgJ7Yj-vEtaY7mviydneD-70wkcEsnQyinvFiIQ4AHcuRUjo3_GWrYltJ334-gHPJtPScFPidWwZufxeYGvTk73X_wYWqq9LIH45nTPXnVpM'}
                      alt="Active track item"
                      className="w-full h-full object-contain transform -rotate-12"
                    />
                  </div>

                  {/* General order number specifics */}
                  <div className="flex-1">
                    <div className="flex justify-between items-start gap-2">
                      <div>
                        <h4 className="font-bold text-gray-900 text-xs sm:text-sm">
                          {order.items.length > 0 ? order.items.map(it => it.product.name).join(', ') : 'Custom Elite Package'}
                        </h4>
                        <p className="text-[10px] text-gray-400 font-bold mt-1 uppercase tracking-wider">{order.orderNumber}</p>
                      </div>
                      
                      <span className="text-primary font-bold text-[10px] bg-primary/10 rounded-full px-2.5 py-1 block uppercase tracking-wide">
                        {order.arrivalEst}
                      </span>
                    </div>

                    {/* Progress tracking line */}
                    <div className="mt-5">
                      <div className="flex justify-between text-[8px] font-bold text-gray-400 uppercase tracking-widest mb-2 select-none">
                        <span className="text-primary">Processing</span>
                        <span className={order.status === 'Shipped' ? 'text-primary' : ''}>Shipped</span>
                        <span>Delivered</span>
                      </div>
                      
                      {/* Bar track */}
                      <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden flex relative">
                        <div 
                          className="h-full bg-primary transition-all duration-1000 ease-in-out relative rounded-full"
                          style={{ width: order.status === 'Shipped' ? '66%' : '33%' }}
                        >
                          <div className="absolute right-0 top-1/2 -translate-y-1/2 w-2.5 h-2.5 bg-white border-2 border-primary rounded-full shadow-sm" />
                        </div>
                      </div>
                    </div>

                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Historical Order Logs */}
      <section className="mt-10 space-y-4">
        <h3 className="font-display font-[800] text-lg text-gray-950 tracking-tight text-left">
          Order History
        </h3>

        <div className="space-y-3">
          {historicalDisplayList.map((item, idx) => (
            <div 
              key={idx}
              onClick={() => alert(`Reviewing historical package details: ${item.name} ($${item.price.toFixed(2)}). Sent via elite express services on schedule.`)}
              className="flex items-center justify-between p-4 bg-white border border-slate-100 rounded-2xl shadow-sm hover:border-primary/20 hover:-translate-y-0.5 transition-all cursor-pointer group"
            >
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-slate-50/50 rounded-xl overflow-hidden flex items-center justify-center p-1 border border-slate-100">
                  <img 
                    src={item.image} 
                    alt={item.name} 
                    className="w-10 h-10 object-contain transform -rotate-12"
                  />
                </div>
                <div className="text-left">
                  <h4 className="font-bold text-xs sm:text-sm text-gray-950 group-hover:text-primary transition-colors">{item.name}</h4>
                  <p className="text-[10px] text-gray-400 font-semibold">{item.date}</p>
                </div>
              </div>

              <div className="flex items-center gap-1">
                <span className="font-bold text-xs text-gray-900">${item.price.toFixed(2)}</span>
                <ChevronRight className="w-4 h-4 text-gray-400 group-hover:translate-x-0.5 transition-transform" />
              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}
