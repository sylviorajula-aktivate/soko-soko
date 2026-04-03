import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ShoppingBag, 
  Truck, 
  User, 
  TrendingDown, 
  CheckCircle2, 
  AlertCircle, 
  ArrowRight, 
  Plus, 
  Search,
  ChevronRight,
  Package,
  Wallet,
  Users,
  MapPin,
  MessageCircle,
  X,
  Sparkles,
  Image as ImageIcon,
  Send,
  Loader2,
  Camera,
  Maximize2,
  Phone,
  Smartphone,
  Gift,
  Copy,
  Share2
} from 'lucide-react';
import { PRODUCTS, MOCK_TRUCK, MOCK_CAPTAIN } from './data';
import { Product, Order, Truck as TruckType } from './types';
import { geminiService } from './services/GeminiService';
import { lumicashService } from './services/LumicashService';
import { OTPService } from './services/OTPService';
import { PaymentService } from './services/PaymentService';

// --- Components ---

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onOpenProfile: () => void;
  user: any;
  onLogin: () => void;
  onLogout: () => void;
}

const Header: React.FC<HeaderProps> = ({ activeTab, setActiveTab, onOpenProfile, user, onLogin, onLogout }) => (
  <header className="sticky top-0 z-50 bg-white border-b border-gray-100 px-4 py-3 flex items-center justify-between">
    <div className="flex items-center gap-2 cursor-pointer" onClick={() => setActiveTab('home')}>
      <div className="w-10 h-10 bg-brand-primary rounded-xl flex items-center justify-center text-white shadow-lg shadow-brand-primary/20">
        <TrendingDown size={24} />
      </div>
      <div className="hidden sm:block">
        <h1 className="font-bold text-gray-900 leading-tight">Market-Pulse</h1>
        <p className="text-[10px] text-brand-primary font-medium uppercase tracking-wider">Bujumbura Savings</p>
      </div>
    </div>
    <nav className="flex items-center gap-1 bg-gray-100 p-1 rounded-full overflow-x-auto no-scrollbar max-w-[60%] sm:max-w-none">
      <button 
        onClick={() => setActiveTab('home')}
        className={`px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-all whitespace-nowrap ${activeTab === 'home' ? 'bg-white text-brand-primary shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
      >
        Shop
      </button>
      <button 
        onClick={() => setActiveTab('ai')}
        className={`px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-all whitespace-nowrap ${activeTab === 'ai' ? 'bg-white text-brand-primary shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
      >
        AI Tools
      </button>
      <button 
        onClick={() => setActiveTab('captain')}
        className={`px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-all whitespace-nowrap ${activeTab === 'captain' ? 'bg-white text-brand-primary shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
      >
        Captain
      </button>
    </nav>
    <div className="flex items-center gap-2">
      {user ? (
        <button 
          onClick={onOpenProfile}
          className="w-10 h-10 rounded-full bg-gray-200 overflow-hidden border-2 border-white shadow-sm hover:scale-105 transition-transform"
        >
          <img src={user.photoURL || "https://api.dicebear.com/7.x/avataaars/svg?seed=Sylvio"} alt="User" referrerPolicy="no-referrer" />
        </button>
      ) : (
        <button 
          onClick={onLogin}
          className="bg-brand-primary text-white px-4 py-2 rounded-xl text-xs font-bold shadow-lg shadow-brand-primary/20"
        >
          Login
        </button>
      )}
    </div>
  </header>
);

const TruckStatus: React.FC<{ status: string }> = ({ status }) => {
  const progress = (MOCK_TRUCK.currentWeight / MOCK_TRUCK.totalWeightCapacity) * 100;
  
  return (
    <div className="bg-brand-primary text-white p-6 rounded-3xl shadow-xl relative overflow-hidden mb-8">
      <div className="relative z-10">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Truck size={20} className="text-brand-secondary" />
            <span className="text-sm font-medium text-white/90 uppercase tracking-widest">Next Truck: {MOCK_TRUCK.id}</span>
          </div>
          <div className="bg-white/20 px-3 py-1 rounded-full text-xs font-bold text-white">
            {status}
          </div>
        </div>
        
        <h2 className="text-2xl font-bold mb-1">20-Ton Savings Pipe</h2>
        <p className="text-white/80 text-sm mb-6">Departing Dar es Salaam in 12 days</p>
        
        <div className="space-y-2">
          <div className="flex justify-between text-xs font-medium">
            <span>Capacity Filled</span>
            <span>{progress.toFixed(1)}%</span>
          </div>
          <div className="h-3 bg-black/20 rounded-full overflow-hidden">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 1.5, ease: "easeOut" }}
              className="h-full bg-brand-secondary"
            />
          </div>
          <p className="text-[10px] text-white/70 text-center mt-2">
            We need {(MOCK_TRUCK.totalWeightCapacity - MOCK_TRUCK.currentWeight).toLocaleString()}kg more to trigger departure!
          </p>
        </div>
      </div>
      
      <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-white/10 rounded-full blur-3xl" />
      <div className="absolute -left-10 -top-10 w-40 h-40 bg-white/10 rounded-full blur-3xl" />
    </div>
  );
};

interface ProductCardProps {
  product: Product;
  onJoin: (p: Product) => void;
}

interface MyOrdersProps {
  orders: Order[];
  onPayBalance: (orderId: string) => void;
}

const ReferralModal: React.FC<{ 
  onClose: () => void;
  referralCount: number;
  referralEarnings: number;
}> = ({ onClose, referralCount, referralEarnings }) => {
  const referralCode = "SYLVIO257";
  const referralLink = `https://market-pulse.app/ref/${referralCode}`;
  
  const handleCopy = () => {
    navigator.clipboard.writeText(referralLink);
    alert("Referral link copied to clipboard!");
  };

  const handleShare = () => {
    const message = `Hey! Join Market-Pulse and save up to 40% on your monthly essentials in Bujumbura. Use my link to get a 5,000 BIF discount on your first pool: ${referralLink}`;
    window.open(`https://wa.me/?text=${encodeURIComponent(message)}`, '_blank');
  };

  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
      />
      <motion.div 
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className="relative w-full max-w-sm bg-white rounded-[40px] p-8 shadow-2xl overflow-hidden"
      >
        <div className="absolute top-0 left-0 w-full h-32 bg-brand-primary/10 -z-10" />
        <button onClick={onClose} className="absolute top-6 right-6 text-gray-400 hover:text-gray-600">
          <X size={24} />
        </button>

        <div className="text-center mb-6">
          <div className="w-20 h-20 bg-brand-primary text-white rounded-3xl flex items-center justify-center mx-auto mb-4 shadow-xl shadow-brand-primary/20 rotate-3">
            <Gift size={40} />
          </div>
          <h2 className="text-2xl font-black text-gray-900">Refer & Earn</h2>
          <p className="text-gray-500 text-sm mt-2">Invite a neighbor and you both get <span className="text-brand-primary font-bold">5,000 BIF</span> credit!</p>
        </div>

        <div className="grid grid-cols-2 gap-3 mb-6">
          <div className="bg-gray-50 p-3 rounded-2xl border border-gray-100 text-center">
            <p className="text-[10px] font-bold text-gray-400 uppercase">Friends Joined</p>
            <p className="text-xl font-black text-gray-900">{referralCount}</p>
          </div>
          <div className="bg-gray-50 p-3 rounded-2xl border border-gray-100 text-center">
            <p className="text-[10px] font-bold text-gray-400 uppercase">Total Earned</p>
            <p className="text-xl font-black text-brand-primary">{referralEarnings.toLocaleString()} BIF</p>
          </div>
        </div>

        <div className="space-y-4">
          <div className="bg-gray-50 p-4 rounded-2xl border border-gray-100">
            <p className="text-[10px] font-bold text-gray-400 uppercase mb-2 ml-1">Your Referral Link</p>
            <div className="flex items-center gap-2 bg-white p-3 rounded-xl border border-gray-100">
              <span className="text-xs font-mono text-gray-600 truncate flex-1">{referralLink}</span>
              <button onClick={handleCopy} className="text-brand-primary p-1 hover:bg-brand-primary/5 rounded-lg transition-colors">
                <Copy size={18} />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3">
            <button 
              onClick={handleShare}
              className="w-full bg-green-500 text-white py-4 rounded-2xl font-bold shadow-lg shadow-green-500/20 hover:bg-green-600 transition-colors flex items-center justify-center gap-2"
            >
              <MessageCircle size={20} />
              Share on WhatsApp
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

const ProfileModal: React.FC<{ 
  onClose: () => void;
  credits: number;
  referralCount: number;
  user: any;
  onLogout: () => void;
  onSimulateReferral: () => void;
}> = ({ onClose, credits, referralCount, user, onLogout, onSimulateReferral }) => (
  <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      className="absolute inset-0 bg-black/60 backdrop-blur-sm"
    />
    <motion.div 
      initial={{ y: 50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      exit={{ y: 50, opacity: 0 }}
      className="relative w-full max-w-sm bg-white rounded-[40px] p-8 shadow-2xl overflow-hidden"
    >
      <button onClick={onClose} className="absolute top-6 right-6 text-gray-400 hover:text-gray-600">
        <X size={24} />
      </button>

      <div className="flex items-center gap-4 mb-8">
        <div className="w-16 h-16 rounded-full bg-gray-200 overflow-hidden border-4 border-brand-accent shadow-lg">
          <img src={user?.photoURL || "https://api.dicebear.com/7.x/avataaars/svg?seed=Sylvio"} alt="User" referrerPolicy="no-referrer" />
        </div>
        <div>
          <h2 className="text-xl font-black text-gray-900">{user?.displayName || 'Neighbor'}</h2>
          <p className="text-xs text-gray-500">{user?.email}</p>
        </div>
      </div>

      <div className="space-y-4">
        <div className="bg-brand-primary text-white p-6 rounded-3xl shadow-xl shadow-brand-primary/20">
          <p className="text-[10px] font-bold text-white/70 uppercase tracking-widest mb-1">Available Credits</p>
          <p className="text-3xl font-black">{credits.toLocaleString()} BIF</p>
          <p className="text-[10px] text-white/60 mt-2 italic">Automatically applied to your next balance payment.</p>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="bg-gray-50 p-4 rounded-2xl border border-gray-100">
            <p className="text-[10px] font-bold text-gray-400 uppercase mb-1">Friends</p>
            <p className="text-lg font-black text-gray-900">{referralCount}</p>
          </div>
          <div className="bg-gray-50 p-4 rounded-2xl border border-gray-100">
            <p className="text-[10px] font-bold text-gray-400 uppercase mb-1">Savings</p>
            <p className="text-lg font-black text-green-600">42% Avg</p>
          </div>
        </div>

        <button 
          onClick={onSimulateReferral}
          className="w-full bg-brand-accent text-brand-primary py-3 rounded-2xl text-xs font-bold hover:bg-brand-accent/80 transition-colors flex items-center justify-center gap-2"
        >
          <Sparkles size={16} />
          Simulate Friend Purchase (Demo)
        </button>
      </div>

      <div className="mt-8 pt-6 border-t border-gray-50 space-y-3">
        <button className="w-full flex items-center justify-between text-sm font-bold text-gray-700 hover:text-brand-primary transition-colors">
          <span>Payment History</span>
          <ChevronRight size={18} />
        </button>
        <button 
          onClick={() => {
            onLogout();
            onClose();
          }}
          className="w-full flex items-center justify-between text-sm font-bold text-red-500 hover:text-red-600 transition-colors"
        >
          <span>Logout</span>
          <ArrowRight size={18} />
        </button>
      </div>
    </motion.div>
  </div>
);

const ReferralCard: React.FC<{ onClick: () => void }> = ({ onClick }) => (
  <motion.button 
    whileHover={{ scale: 1.02 }}
    whileTap={{ scale: 0.98 }}
    onClick={onClick}
    className="w-full bg-gradient-to-br from-brand-primary to-brand-primary/80 p-5 rounded-[32px] text-white flex items-center justify-between shadow-xl shadow-brand-primary/20 overflow-hidden relative"
  >
    <div className="relative z-10 flex items-center gap-4">
      <div className="w-12 h-12 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center">
        <Gift size={24} className="text-white" />
      </div>
      <div className="text-left">
        <h3 className="font-bold text-sm">Refer a Neighbor</h3>
        <p className="text-[10px] text-white/80">Give 5,000 BIF, Get 5,000 BIF</p>
      </div>
    </div>
    <div className="relative z-10 bg-white/20 backdrop-blur-md px-3 py-1.5 rounded-full text-[10px] font-bold">
      Invite Now
    </div>
    
    {/* Decorative elements */}
    <div className="absolute -right-4 -top-4 w-20 h-20 bg-white/10 rounded-full blur-2xl" />
    <div className="absolute right-10 bottom-0 w-16 h-16 bg-brand-secondary/20 rounded-full blur-xl" />
  </motion.button>
);

const MyOrders: React.FC<MyOrdersProps> = ({ orders, onPayBalance }) => {
  if (orders.length === 0) return null;

  return (
    <div className="space-y-4 mb-8">
      <h2 className="text-xl font-black text-gray-900">My Active Orders</h2>
      <div className="space-y-3">
        {orders.map(order => {
          const product = PRODUCTS.find(p => p.id === order.productId);
          return (
            <motion.div 
              key={order.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-white p-5 rounded-3xl border border-gray-100 shadow-sm flex items-center justify-between"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gray-50 rounded-2xl overflow-hidden">
                  <img src={product?.image} alt={product?.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 text-sm">{product?.name}</h3>
                  <p className="text-[10px] text-gray-400 font-medium uppercase tracking-wider">{order.status}</p>
                </div>
              </div>
              
              <div className="text-right">
                {order.status === 'Arrived' ? (
                  <div className="space-y-1">
                    <p className="text-[10px] font-bold text-brand-primary uppercase">Pickup OTP</p>
                    <p className="text-xl font-black text-brand-primary tracking-widest">{order.otp}</p>
                    <button 
                      onClick={() => window.open(OTPService.getWhatsAppLink(order.phoneNumber || '', order.otp || '', product?.name || ''), '_blank')}
                      className="text-[10px] font-bold text-green-600 flex items-center gap-1 justify-end"
                    >
                      <MessageCircle size={12} /> Send to WhatsApp
                    </button>
                  </div>
                ) : order.status === 'Pending Balance' ? (
                  <div className="space-y-2">
                    <p className="text-[10px] font-bold text-amber-600 uppercase">OTP Verified</p>
                    <button 
                      onClick={() => onPayBalance(order.id)}
                      className="bg-brand-primary text-white px-4 py-2 rounded-xl text-xs font-bold shadow-lg shadow-brand-primary/20 active:scale-95 transition-all"
                    >
                      Pay Balance
                    </button>
                  </div>
                ) : order.status === 'Delivered' ? (
                  <div className="flex items-center gap-1 text-green-600 font-bold text-xs">
                    <CheckCircle2 size={16} /> Completed
                  </div>
                ) : (
                  <div className="text-right">
                    <p className="text-[10px] font-bold text-gray-400 uppercase">Status</p>
                    <p className="text-sm font-bold text-gray-900">Locked</p>
                  </div>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

interface PaymentSuccessModalProps {
  transactionId: string;
  amount: number;
  merchant: string;
  productName: string;
  estimatedDelivery: string;
  phoneNumber?: string;
  onClose: () => void;
}

const PaymentSuccessModal: React.FC<PaymentSuccessModalProps> = ({ 
  transactionId, 
  amount, 
  merchant, 
  productName,
  estimatedDelivery,
  phoneNumber,
  onClose 
}) => {
  const handleShare = () => {
    const text = `I just secured ${productName} at a great price on Market-Pulse! 🚀\nTransaction: ${transactionId}\nDelivery: ${estimatedDelivery}`;
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank');
  };

  const handleSendReceipt = () => {
    if (phoneNumber) {
      window.open(PaymentService.getPaymentConfirmationLink(phoneNumber, productName, amount, transactionId), '_blank');
    }
  };

  return (
    <div className="fixed inset-0 z-[150] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <motion.div 
        initial={{ scale: 0.9, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        className="w-full max-w-md bg-white rounded-[40px] p-8 shadow-2xl relative overflow-hidden"
      >
        <div className="absolute top-0 left-0 w-full h-2 bg-brand-primary" />
        <div className="absolute -top-24 -right-24 w-48 h-48 bg-brand-accent/20 rounded-full blur-3xl" />
        <div className="absolute -bottom-24 -left-24 w-48 h-48 bg-brand-primary/10 rounded-full blur-3xl" />

        <div className="text-center space-y-6 relative z-10">
          <div className="w-20 h-20 bg-green-100 text-green-600 rounded-3xl flex items-center justify-center mx-auto mb-2 shadow-inner">
            <CheckCircle2 size={40} />
          </div>
          
          <div>
            <h2 className="text-2xl font-black text-gray-900 leading-tight">Payment Confirmed!</h2>
            <p className="text-gray-500 text-sm mt-1">Your order for <span className="text-brand-primary font-bold">{productName}</span> is secured.</p>
          </div>

          <div className="bg-gray-50 rounded-3xl p-6 space-y-4 text-left border border-gray-100">
            <div className="flex justify-between items-center">
              <span className="text-gray-400 text-[10px] font-bold uppercase tracking-wider">Transaction ID</span>
              <span className="text-gray-900 font-mono text-xs font-bold">{transactionId}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-400 text-[10px] font-bold uppercase tracking-wider">Amount Paid</span>
              <span className="text-brand-primary font-black">{amount.toLocaleString()} BIF</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-400 text-[10px] font-bold uppercase tracking-wider">Merchant</span>
              <span className="text-gray-900 font-bold text-xs">{merchant}</span>
            </div>
            <div className="h-px bg-gray-200" />
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 bg-brand-accent text-brand-primary rounded-lg flex items-center justify-center shrink-0">
                <Truck size={18} />
              </div>
              <div>
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Estimated Delivery</p>
                <p className="text-sm font-bold text-gray-900">{estimatedDelivery}</p>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <button 
              onClick={onClose}
              className="w-full bg-brand-primary text-white py-4 rounded-2xl font-bold shadow-lg shadow-brand-primary/20 hover:bg-brand-primary/90 transition-all active:scale-95"
            >
              Done
            </button>
            {phoneNumber && (
              <button 
                onClick={handleSendReceipt}
                className="w-full bg-green-50 text-green-700 py-4 rounded-2xl font-bold hover:bg-green-100 transition-all active:scale-95 flex items-center justify-center gap-2"
              >
                <MessageCircle size={18} />
                Send Receipt to WhatsApp
              </button>
            )}
            <button 
              onClick={handleShare}
              className="w-full bg-white border border-gray-100 text-gray-600 py-4 rounded-2xl font-bold hover:bg-gray-50 transition-all active:scale-95 flex items-center justify-center gap-2"
            >
              <Send size={18} className="text-brand-primary" />
              Share with Neighbors
            </button>
            <p className="text-[10px] text-gray-400">
              A receipt has been sent to your WhatsApp.
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

const ProductCard: React.FC<ProductCardProps> = ({ product, onJoin }) => (
  <motion.div 
    layout
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    className="bg-white rounded-3xl border border-gray-100 p-4 shadow-sm hover:shadow-md transition-shadow group"
  >
    <div className="relative aspect-square rounded-2xl overflow-hidden mb-4 bg-gray-50">
      <img 
        src={product.image} 
        alt={product.name} 
        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        referrerPolicy="no-referrer"
      />
      <div className="absolute top-2 right-2 bg-brand-primary text-white text-[10px] font-bold px-2 py-1 rounded-lg shadow-sm">
        SAVE {product.savings.toLocaleString()} BIF
      </div>
    </div>
    
    <div className="space-y-1 mb-4">
      <div className="flex items-center justify-between">
        <span className="text-[10px] font-bold text-brand-primary uppercase tracking-wider">{product.category}</span>
        <span className="text-[10px] text-gray-400">{product.unitSize}</span>
      </div>
      <h3 className="font-bold text-gray-900">{product.name}</h3>
      <p className="text-xs text-gray-500">{product.brand}</p>
    </div>
    
    <div className="flex items-end justify-between">
      <div>
        <p className="text-[10px] text-gray-400 line-through">{product.marketPrice.toLocaleString()} BIF</p>
        <p className="text-lg font-black text-brand-primary">{product.poolPrice.toLocaleString()} BIF</p>
      </div>
      <button 
        onClick={() => onJoin(product)}
        className="w-10 h-10 bg-brand-primary text-white rounded-xl flex items-center justify-center hover:bg-brand-primary/90 transition-colors shadow-lg shadow-brand-primary/20"
      >
        <Plus size={20} />
      </button>
    </div>
  </motion.div>
);

interface BookingModalProps {
  product: Product;
  onClose: () => void;
  onConfirm: (phoneNumber: string, orderId: string, transactionId: string) => void;
}

interface LumicashPromptProps {
  amount: number;
  merchant: string;
  onConfirm: () => void;
  onCancel: () => void;
}

const LumicashPrompt: React.FC<LumicashPromptProps> = ({ amount, merchant, onConfirm, onCancel }) => {
  const [pin, setPin] = useState('');
  const [step, setStep] = useState<'prompt' | 'pin' | 'processing' | 'success'>('prompt');

  const handleConfirm = () => {
    if (step === 'prompt') {
      setStep('pin');
    } else if (step === 'pin') {
      if (pin.length === 4) {
        setStep('processing');
        setTimeout(() => {
          setStep('success');
          setTimeout(onConfirm, 1500);
        }, 2000);
      }
    }
  };

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-6 bg-black/40 backdrop-blur-sm">
      <motion.div 
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="w-full max-w-[280px] bg-[#2c2c2e] rounded-[40px] overflow-hidden shadow-2xl border border-white/10"
      >
        <div className="p-6 text-center space-y-4">
          <div className="w-12 h-12 bg-brand-primary rounded-2xl flex items-center justify-center mx-auto mb-2 shadow-lg shadow-brand-primary/20">
            {step === 'success' ? <CheckCircle2 size={24} className="text-white" /> : <Smartphone size={24} className="text-white" />}
          </div>
          
          {step === 'prompt' && (
            <>
              <h3 className="text-white font-bold text-lg">Lumicash Push</h3>
              <p className="text-gray-400 text-xs leading-relaxed">
                Do you want to pay <span className="text-white font-bold">{amount.toLocaleString()} BIF</span> to <span className="text-white font-bold">{merchant}</span>?
              </p>
            </>
          )}

          {step === 'pin' && (
            <>
              <h3 className="text-white font-bold text-lg">Enter PIN</h3>
              <p className="text-gray-400 text-xs">Please enter your 4-digit Lumicash PIN to authorize payment.</p>
              <div className="flex justify-center gap-3">
                {[0, 1, 2, 3].map((i) => (
                  <div key={i} className={`w-3 h-3 rounded-full border-2 border-brand-primary ${pin.length > i ? 'bg-brand-primary' : 'bg-transparent'}`} />
                ))}
              </div>
              <input 
                type="password"
                maxLength={4}
                autoFocus
                value={pin}
                onChange={(e) => setPin(e.target.value.replace(/\D/g, ''))}
                className="absolute opacity-0 pointer-events-none"
              />
              <div className="grid grid-cols-3 gap-2 mt-4">
                {[1, 2, 3, 4, 5, 6, 7, 8, 9, '', 0, 'del'].map((num, i) => (
                  <button 
                    key={i}
                    onClick={() => {
                      if (num === 'del') setPin(p => p.slice(0, -1));
                      else if (typeof num === 'number' && pin.length < 4) setPin(p => p + num);
                    }}
                    className="h-10 rounded-xl bg-white/5 text-white font-bold hover:bg-white/10 active:scale-95 transition-all flex items-center justify-center"
                  >
                    {num === 'del' ? <X size={16} /> : num}
                  </button>
                ))}
              </div>
            </>
          )}

          {step === 'processing' && (
            <div className="py-8 space-y-4">
              <Loader2 size={32} className="animate-spin text-brand-primary mx-auto" />
              <p className="text-white font-bold text-sm">Processing Payment...</p>
              <p className="text-gray-400 text-[10px]">Please do not close this window</p>
            </div>
          )}

          {step === 'success' && (
            <div className="py-8 space-y-4">
              <div className="w-16 h-16 bg-green-500/20 text-green-500 rounded-full flex items-center justify-center mx-auto mb-2">
                <CheckCircle2 size={32} />
              </div>
              <p className="text-white font-bold text-sm">Payment Successful!</p>
              <p className="text-gray-400 text-[10px]">Transaction ID: LUMI-{Math.random().toString(36).substring(2, 8).toUpperCase()}</p>
            </div>
          )}

          {step !== 'success' && (
            <div className="flex gap-3 pt-4">
              <button 
                onClick={onCancel}
                className="flex-1 py-3 rounded-2xl bg-white/5 text-white text-xs font-bold hover:bg-white/10 transition-colors"
              >
                Cancel
              </button>
              <button 
                onClick={handleConfirm}
                disabled={step === 'processing' || (step === 'pin' && pin.length < 4)}
                className="flex-1 py-3 rounded-2xl bg-brand-primary text-white text-xs font-bold shadow-lg shadow-brand-primary/20 hover:bg-brand-primary/90 transition-colors disabled:opacity-50"
              >
                {step === 'prompt' ? 'Pay Now' : 'Confirm'}
              </button>
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
};

const BookingModal: React.FC<BookingModalProps> = ({ product, onClose, onConfirm }) => {
  const deposit = Math.round(product.poolPrice * 0.3);
  const balance = product.poolPrice - deposit;
  const [phoneNumber, setPhoneNumber] = useState('');
  const [isPaying, setIsPaying] = useState(false);
  const [showPrompt, setShowPrompt] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [orderId] = useState(() => `ORD-${Math.random().toString(36).substring(2, 9).toUpperCase()}`);

  const handleInitiate = () => {
    if (!phoneNumber || phoneNumber.length < 8) {
      setError('Please enter a valid Lumicash phone number');
      return;
    }
    setError(null);
    setShowPrompt(true);
  };

  const handleFinalConfirm = async () => {
    setIsPaying(true);
    setShowPrompt(false);
    try {
      const response = await lumicashService.initiatePayment({
        phoneNumber,
        amount: deposit,
        orderId: orderId,
        description: `Deposit for ${product.name} pool`
      });

      if (response.success) {
        onConfirm(phoneNumber, orderId, response.transactionId || `LUMI-${Math.random().toString(36).substring(2, 8).toUpperCase()}`);
      } else {
        setError(response.message);
      }
    } catch (err) {
      setError('Payment failed. Please try again.');
    } finally {
      setIsPaying(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center p-4">
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
      />
      <motion.div 
        initial={{ y: "100%" }}
        animate={{ y: 0 }}
        exit={{ y: "100%" }}
        className="relative w-full max-w-md bg-white rounded-t-[40px] sm:rounded-[40px] p-8 shadow-2xl"
      >
        <button onClick={onClose} className="absolute top-6 right-6 text-gray-400 hover:text-gray-600">
          <X size={24} />
        </button>
        
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-brand-accent text-brand-primary rounded-2xl flex items-center justify-center mx-auto mb-4">
            <ShoppingBag size={32} />
          </div>
          <h2 className="text-2xl font-bold text-gray-900">Lock Your Price</h2>
          <p className="text-gray-500 text-sm mt-1">Join the {product.name} pool for Rohero II</p>
        </div>
        
        <div className="bg-gray-50 rounded-3xl p-6 space-y-4 mb-6">
          <div className="flex justify-between items-center">
            <span className="text-gray-500 text-sm font-medium">Pool Price</span>
            <span className="text-gray-900 font-bold">{product.poolPrice.toLocaleString()} BIF</span>
          </div>
          <div className="flex justify-between items-center text-brand-primary font-bold">
            <span className="text-sm">30% Lock Fee (Deposit)</span>
            <span>{deposit.toLocaleString()} BIF</span>
          </div>
          <div className="h-px bg-gray-200" />
          <div className="flex justify-between items-center">
            <span className="text-gray-500 text-sm">Balance on Delivery</span>
            <span className="text-gray-900 font-medium">{balance.toLocaleString()} BIF</span>
          </div>
        </div>

        <div className="space-y-4 mb-8">
          <div className="relative">
            <label className="text-[10px] font-bold text-gray-400 uppercase mb-2 block ml-1">Lumicash Number</label>
            <div className="relative">
              <Phone size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
              <input 
                type="tel"
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value)}
                placeholder="e.g. 61 00 00 00"
                className="w-full bg-gray-50 border-none rounded-2xl py-4 pl-12 pr-4 text-sm font-bold focus:ring-2 focus:ring-brand-primary/20"
              />
            </div>
          </div>

          {error && (
            <div className="p-3 bg-red-50 text-red-600 text-xs font-bold rounded-xl flex items-center gap-2">
              <AlertCircle size={14} />
              {error}
            </div>
          )}
        </div>
        
        <div className="space-y-4">
          <div className="flex items-start gap-3 p-4 bg-amber-50 rounded-2xl border border-amber-100">
            <AlertCircle size={20} className="text-amber-600 shrink-0 mt-0.5" />
            <p className="text-xs text-amber-800 leading-relaxed">
              By paying the lock fee, you secure this price for the next 2 weeks. The deposit is non-refundable but can be used as credit for future pools.
            </p>
          </div>
          
          <button 
            onClick={handleInitiate}
            disabled={isPaying}
            className="w-full bg-brand-primary text-white py-4 rounded-2xl font-bold shadow-lg shadow-brand-primary/20 hover:bg-brand-primary/90 transition-colors flex items-center justify-center gap-2 disabled:opacity-50"
          >
            {isPaying ? (
              <>
                <Loader2 size={20} className="animate-spin" />
                Processing...
              </>
            ) : (
              <>
                Pay with Lumicash <ArrowRight size={20} />
              </>
            )}
          </button>
        </div>

        {showPrompt && (
          <LumicashPrompt 
            amount={deposit}
            merchant="Sioni Neighborhood"
            onConfirm={handleFinalConfirm}
            onCancel={() => setShowPrompt(false)}
          />
        )}
      </motion.div>
    </div>
  );
};

interface AIToolsProps {
  onPay: (product: Product) => void;
  onPayBalance: (orderId: string) => void;
  orders: Order[];
}

const AITools: React.FC<AIToolsProps> = ({ onPay, onPayBalance, orders }) => {
  const [messages, setMessages] = useState<{ text: string, sender: 'user' | 'ai', grounding?: any[], product?: Product, balanceOrder?: Order }[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [activeTool, setActiveTool] = useState<'chat' | 'image' | 'analyze'>('chat');
  
  // Image Gen State
  const [imagePrompt, setImagePrompt] = useState('');
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [aspectRatio, setAspectRatio] = useState('1:1');
  const [imageSize, setImageSize] = useState<'1K' | '2K' | '4K'>('1K');
  
  // Image Analysis State
  const [analysisImage, setAnalysisImage] = useState<string | null>(null);
  const [analysisResult, setAnalysisResult] = useState('');

  const handleSendMessage = async () => {
    if (!input.trim()) return;
    const userMsg = { text: input, sender: 'user' as const };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setLoading(true);
    
    try {
      const response = await geminiService.chat(input);
      
      // Simple intent detection for demo
      let detectedProduct: Product | undefined;
      let detectedBalanceOrder: Order | undefined;
      const lowerInput = input.toLowerCase();
      
      if (lowerInput.includes('pay') || lowerInput.includes('buy') || lowerInput.includes('lock')) {
        // Check for balance payment intent
        if (lowerInput.includes('balance') || lowerInput.includes('remaining')) {
          detectedBalanceOrder = orders.find(o => o.status === 'Pending Balance');
        } else {
          detectedProduct = PRODUCTS.find(p => lowerInput.includes(p.name.toLowerCase()));
        }
      }

      setMessages(prev => [...prev, { 
        text: response.text || 'No response', 
        sender: 'ai', 
        grounding: response.grounding,
        product: detectedProduct,
        balanceOrder: detectedBalanceOrder
      }]);
    } catch (error) {
      setMessages(prev => [...prev, { text: 'Sorry, I encountered an error.', sender: 'ai' }]);
    } finally {
      setLoading(false);
    }
  };

  const handleGenerateImage = async () => {
    if (!imagePrompt.trim()) return;
    setLoading(true);
    try {
      const img = await geminiService.generateHighQualityImage(imagePrompt, imageSize);
      setGeneratedImage(img);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setAnalysisImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAnalyzeImage = async () => {
    if (!analysisImage) return;
    setLoading(true);
    try {
      const result = await geminiService.analyzeImage(analysisImage.split(',')[1], "Analyze this product image. What is it? What is its estimated market price in Bujumbura?");
      setAnalysisResult(result || 'No analysis available.');
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6 pb-20">
      <div className="flex items-center gap-2 bg-white p-1 rounded-2xl border border-gray-100 shadow-sm">
        <button 
          onClick={() => setActiveTool('chat')}
          className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-bold transition-all ${activeTool === 'chat' ? 'bg-brand-primary text-white' : 'text-gray-500'}`}
        >
          <MessageCircle size={16} /> Chat
        </button>
        <button 
          onClick={() => setActiveTool('image')}
          className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-bold transition-all ${activeTool === 'image' ? 'bg-brand-primary text-white' : 'text-gray-500'}`}
        >
          <ImageIcon size={16} /> Create
        </button>
        <button 
          onClick={() => setActiveTool('analyze')}
          className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-bold transition-all ${activeTool === 'analyze' ? 'bg-brand-primary text-white' : 'text-gray-500'}`}
        >
          <Camera size={16} /> Analyze
        </button>
      </div>

      {activeTool === 'chat' && (
        <div className="bg-white rounded-[32px] border border-gray-100 shadow-sm flex flex-col h-[60vh]">
          <div className="p-4 border-b border-gray-50 flex items-center gap-2">
            <div className="w-8 h-8 bg-brand-accent text-brand-primary rounded-lg flex items-center justify-center">
              <Sparkles size={18} />
            </div>
            <div>
              <h3 className="font-bold text-sm">Market-Pulse AI</h3>
              <p className="text-[10px] text-brand-primary font-medium">Online • Search Enabled</p>
            </div>
          </div>
          
          <div className="flex-1 overflow-y-auto p-4 space-y-4 no-scrollbar">
            {messages.length === 0 && (
              <div className="h-full flex flex-col items-center justify-center text-center p-8">
                <div className="w-16 h-16 bg-gray-50 rounded-3xl flex items-center justify-center text-gray-300 mb-4">
                  <MessageCircle size={32} />
                </div>
                <p className="text-sm font-bold text-gray-900">Ask anything!</p>
                <p className="text-xs text-gray-500 mt-1">"What is the current price of sugar in Sioni?"</p>
              </div>
            )}
            {messages.map((msg, i) => (
              <div key={i} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] p-4 rounded-2xl text-sm ${msg.sender === 'user' ? 'bg-brand-primary text-white rounded-tr-none' : 'bg-gray-100 text-gray-900 rounded-tl-none'}`}>
                  {msg.text}
                  {msg.product && (
                    <div className="mt-4 p-3 bg-white/10 rounded-xl border border-white/20">
                      <p className="text-[10px] font-bold uppercase mb-2">Suggested Action</p>
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 rounded-lg overflow-hidden bg-white/20">
                            <img src={msg.product.image} alt={msg.product.name} className="w-full h-full object-cover" />
                          </div>
                          <p className="text-xs font-bold">{msg.product.name}</p>
                        </div>
                        <button 
                          onClick={() => onPay(msg.product!)}
                          className="bg-white text-brand-primary px-3 py-1.5 rounded-lg text-[10px] font-black uppercase shadow-lg active:scale-95 transition-all"
                        >
                          Pay Lock Fee
                        </button>
                      </div>
                    </div>
                  )}
                  {msg.balanceOrder && (
                    <div className="mt-4 p-3 bg-white/10 rounded-xl border border-white/20">
                      <p className="text-[10px] font-bold uppercase mb-2">Pending Balance</p>
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-2">
                          <p className="text-xs font-bold">Order {msg.balanceOrder.id}</p>
                        </div>
                        <button 
                          onClick={() => onPayBalance(msg.balanceOrder!.id)}
                          className="bg-white text-brand-primary px-3 py-1.5 rounded-lg text-[10px] font-black uppercase shadow-lg active:scale-95 transition-all"
                        >
                          Pay Balance Now
                        </button>
                      </div>
                    </div>
                  )}
                  {msg.grounding && msg.grounding.length > 0 && (
                    <div className="mt-2 pt-2 border-t border-black/10">
                      <p className="text-[10px] font-bold uppercase tracking-wider opacity-60">Sources</p>
                      <div className="flex flex-wrap gap-1 mt-1">
                        {msg.grounding.map((g: any, idx: number) => (
                          <a key={idx} href={g.web?.uri} target="_blank" rel="noopener noreferrer" className="text-[10px] bg-white/20 px-2 py-0.5 rounded-full hover:bg-white/30 transition-colors">
                            {g.web?.title || 'Source'}
                          </a>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex justify-start">
                <div className="bg-gray-100 p-4 rounded-2xl rounded-tl-none flex items-center gap-2">
                  <Loader2 size={16} className="animate-spin text-brand-primary" />
                  <span className="text-xs text-gray-500">Thinking...</span>
                </div>
              </div>
            )}
          </div>

          <div className="p-4 border-t border-gray-50 flex gap-2">
            <input 
              type="text" 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
              placeholder="Type your question..."
              className="flex-1 bg-gray-50 border-none rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-brand-primary/20"
            />
            <button 
              onClick={handleSendMessage}
              disabled={loading}
              className="w-12 h-12 bg-brand-primary text-white rounded-xl flex items-center justify-center shadow-lg shadow-brand-primary/20 hover:bg-brand-primary/90 transition-colors disabled:opacity-50"
            >
              <Send size={20} />
            </button>
          </div>
        </div>
      )}

      {activeTool === 'image' && (
        <div className="space-y-4">
          <div className="bg-white p-6 rounded-[32px] border border-gray-100 shadow-sm space-y-4">
            <h3 className="font-bold text-gray-900 flex items-center gap-2">
              <ImageIcon size={20} className="text-brand-primary" />
              Generate Marketing Image
            </h3>
            <textarea 
              value={imagePrompt}
              onChange={(e) => setImagePrompt(e.target.value)}
              placeholder="Describe the image you want (e.g., 'A vibrant market stall in Bujumbura with fresh fruits and vegetables, sunny day')"
              className="w-full bg-gray-50 border-none rounded-2xl p-4 text-sm focus:ring-2 focus:ring-brand-primary/20 h-32 no-scrollbar"
            />
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-[10px] font-bold text-gray-400 uppercase mb-2 block">Quality</label>
                <select 
                  value={imageSize}
                  onChange={(e) => setImageSize(e.target.value as any)}
                  className="w-full bg-gray-50 border-none rounded-xl px-4 py-2 text-xs font-bold"
                >
                  <option value="1K">1K (Standard)</option>
                  <option value="2K">2K (High)</option>
                  <option value="4K">4K (Studio)</option>
                </select>
              </div>
              <div>
                <label className="text-[10px] font-bold text-gray-400 uppercase mb-2 block">Aspect Ratio</label>
                <select 
                  value={aspectRatio}
                  onChange={(e) => setAspectRatio(e.target.value)}
                  className="w-full bg-gray-50 border-none rounded-xl px-4 py-2 text-xs font-bold"
                >
                  <option value="1:1">1:1 Square</option>
                  <option value="16:9">16:9 Wide</option>
                  <option value="9:16">9:16 Portrait</option>
                  <option value="4:3">4:3 Photo</option>
                </select>
              </div>
            </div>

            <button 
              onClick={handleGenerateImage}
              disabled={loading}
              className="w-full bg-brand-primary text-white py-4 rounded-2xl font-bold shadow-lg shadow-brand-primary/20 hover:bg-brand-primary/90 transition-colors flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {loading ? <Loader2 size={20} className="animate-spin" /> : <Sparkles size={20} />}
              Generate Image
            </button>
          </div>

          {generatedImage && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="relative aspect-square rounded-[32px] overflow-hidden shadow-2xl border-4 border-white"
            >
              <img src={generatedImage} alt="Generated" className="w-full h-full object-cover" />
              <button className="absolute bottom-4 right-4 bg-white/90 backdrop-blur-md p-3 rounded-xl text-brand-primary shadow-lg">
                <Maximize2 size={20} />
              </button>
            </motion.div>
          )}
        </div>
      )}

      {activeTool === 'analyze' && (
        <div className="space-y-4">
          <div className="bg-white p-6 rounded-[32px] border border-gray-100 shadow-sm space-y-4">
            <h3 className="font-bold text-gray-900 flex items-center gap-2">
              <Camera size={20} className="text-brand-primary" />
              Analyze Product
            </h3>
            
            {!analysisImage ? (
              <label className="flex flex-col items-center justify-center w-full h-48 border-2 border-dashed border-gray-200 rounded-[32px] cursor-pointer hover:bg-gray-50 transition-colors">
                <div className="flex flex-col items-center justify-center pt-5 pb-6">
                  <Camera size={32} className="text-gray-300 mb-2" />
                  <p className="text-sm font-bold text-gray-500">Upload Product Photo</p>
                  <p className="text-[10px] text-gray-400 mt-1">Tap to select or take a photo</p>
                </div>
                <input type="file" className="hidden" accept="image/*" onChange={handleImageUpload} />
              </label>
            ) : (
              <div className="relative aspect-video rounded-2xl overflow-hidden">
                <img src={analysisImage} alt="To analyze" className="w-full h-full object-cover" />
                <button 
                  onClick={() => setAnalysisImage(null)}
                  className="absolute top-2 right-2 bg-black/50 text-white p-1.5 rounded-full"
                >
                  <X size={16} />
                </button>
              </div>
            )}

            <button 
              onClick={handleAnalyzeImage}
              disabled={loading || !analysisImage}
              className="w-full bg-brand-primary text-white py-4 rounded-2xl font-bold shadow-lg shadow-brand-primary/20 hover:bg-brand-primary/90 transition-colors flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {loading ? <Loader2 size={20} className="animate-spin" /> : <Search size={20} />}
              Analyze with Gemini
            </button>
          </div>

          {analysisResult && (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-brand-accent p-6 rounded-[32px] border border-brand-primary/10"
            >
              <h4 className="font-bold text-brand-primary mb-2 flex items-center gap-2">
                <Sparkles size={16} />
                Gemini Analysis
              </h4>
              <p className="text-sm text-brand-primary/80 leading-relaxed whitespace-pre-wrap">
                {analysisResult}
              </p>
            </motion.div>
          )}
        </div>
      )}
    </div>
  );
};

interface CaptainDashboardProps {
  orders: Order[];
  truckStatus: string;
  onUpdateTruckStatus: (status: any) => void;
  otpInput: { [orderId: string]: string };
  setOtpInput: React.Dispatch<React.SetStateAction<{ [orderId: string]: string }>>;
  verifyOTP: (orderId: string) => void;
}

const CaptainDashboard: React.FC<CaptainDashboardProps> = ({ 
  orders, 
  truckStatus,
  onUpdateTruckStatus,
  otpInput, 
  setOtpInput, 
  verifyOTP
}) => {
  const statuses = ['Booking', 'Procurement', 'Border Clearing', 'Transit', 'Arriving Tomorrow', 'Arrived'];
  
  return (
    <div className="space-y-8 pb-20">
      <div className="flex items-center gap-4 mb-6">
        <div className="w-16 h-16 rounded-2xl bg-brand-accent overflow-hidden border-2 border-white shadow-md">
          <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah" alt="Captain" referrerPolicy="no-referrer" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-gray-900">{MOCK_CAPTAIN.name}</h2>
          <div className="flex items-center gap-2 text-brand-primary font-medium text-sm">
            <MapPin size={14} />
            <span>Captain of {MOCK_CAPTAIN.neighborhood}</span>
          </div>
        </div>
        <div className="ml-auto bg-brand-secondary/20 text-brand-primary px-3 py-1 rounded-full text-xs font-bold border border-brand-secondary/30">
          {MOCK_CAPTAIN.tier} Tier
        </div>
      </div>

      <div className="bg-white p-6 rounded-[32px] border border-gray-100 shadow-sm space-y-4">
        <h3 className="font-bold text-gray-900 flex items-center gap-2">
          <Truck size={20} className="text-brand-primary" />
          Update Truck Progress
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
          {statuses.map((s) => (
            <button
              key={s}
              onClick={() => onUpdateTruckStatus(s)}
              className={`px-3 py-2 rounded-xl text-[10px] font-bold transition-all border ${
                truckStatus === s 
                  ? 'bg-brand-primary text-white border-brand-primary' 
                  : 'bg-gray-50 text-gray-500 border-gray-100 hover:border-brand-primary/30'
              }`}
            >
              {s}
            </button>
          ))}
        </div>
        <p className="text-[10px] text-gray-400 italic">
          Updating status will automatically notify all neighbors in the pool via WhatsApp.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4">
      <div className="bg-white p-5 rounded-3xl border border-gray-100 shadow-sm">
        <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center mb-3">
          <Users size={20} />
        </div>
        <p className="text-gray-500 text-xs font-medium uppercase tracking-wider">Neighbors</p>
        <p className="text-2xl font-black text-gray-900">{MOCK_CAPTAIN.neighborsCount}</p>
      </div>
      <div className="bg-white p-5 rounded-3xl border border-gray-100 shadow-sm">
        <div className="w-10 h-10 bg-brand-accent text-brand-primary rounded-xl flex items-center justify-center mb-3">
          <Wallet size={20} />
        </div>
        <p className="text-gray-500 text-xs font-medium uppercase tracking-wider">Earnings</p>
        <p className="text-2xl font-black text-gray-900">In-Kind</p>
      </div>
    </div>

    <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
      <div className="p-5 border-b border-gray-50 flex items-center justify-between">
        <h3 className="font-bold text-gray-900">Neighborhood Pool</h3>
        <span className="text-xs text-brand-primary font-bold">{orders.length > 0 ? 'Active' : 'Empty'}</span>
      </div>
      <div className="p-5 space-y-6">
        {orders.length === 0 ? (
          <div className="text-center py-8">
            <Package className="mx-auto text-gray-300 mb-2" size={40} />
            <p className="text-gray-400 text-sm">No active orders in your neighborhood.</p>
          </div>
        ) : (
          orders.map((order) => {
            const product = PRODUCTS.find(p => p.id === order.productId);
            return (
              <div key={order.id} className="space-y-4 pb-4 border-b border-gray-50 last:border-0 last:pb-0">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center text-xs font-bold text-gray-500">
                      {order.phoneNumber?.slice(-2) || '??'}
                    </div>
                    <div>
                      <p className="text-sm font-bold text-gray-900">{order.phoneNumber}</p>
                      <p className="text-[10px] text-gray-400">{product?.name} • {new Date(order.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p>
                    </div>
                  </div>
                  <div className={`px-2 py-1 rounded-lg text-[10px] font-bold ${
                    order.status === 'Delivered' ? 'bg-green-100 text-green-700' : 
                    order.status === 'Arrived' ? 'bg-blue-100 text-blue-700' : 
                    order.status === 'Pending Balance' ? 'bg-amber-100 text-amber-700' :
                    'bg-brand-accent text-brand-primary'
                  }`}>
                    {order.status}
                  </div>
                </div>

                {order.status === 'Arrived' && (
                  <div className="flex gap-2">
                    <input 
                      type="text"
                      placeholder="Enter neighbor's OTP"
                      value={otpInput[order.id] || ''}
                      onChange={(e) => setOtpInput(prev => ({ ...prev, [order.id]: e.target.value }))}
                      className="flex-1 bg-gray-50 border border-gray-200 rounded-xl px-4 py-2 text-sm font-bold focus:ring-2 focus:ring-brand-primary/20"
                    />
                    <button 
                      onClick={() => verifyOTP(order.id)}
                      className="bg-brand-primary text-white px-4 py-2 rounded-xl text-sm font-bold shadow-md shadow-brand-primary/10"
                    >
                      Verify
                    </button>
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>
      {orders.some(o => o.status === 'Locked') && (
        <div className="p-4 bg-blue-50 text-blue-700 text-[10px] font-bold text-center">
          Use the "Update Truck Progress" section above to advance orders.
        </div>
      )}
    </div>

    <div className="bg-brand-accent rounded-3xl p-6 border border-brand-primary/10">
      <h3 className="font-bold text-brand-primary mb-4 flex items-center gap-2">
        <Package size={20} />
        Your Next Shopping Kit
      </h3>
      <div className="space-y-3">
        {MOCK_CAPTAIN.earningsInKind.map((item, i) => (
          <div key={i} className="flex items-center gap-3 text-brand-primary text-sm font-medium">
            <CheckCircle2 size={16} className="text-brand-primary" />
            <span>{item}</span>
          </div>
        ))}
      </div>
      <div className="mt-6 pt-6 border-t border-brand-primary/10">
        <p className="text-xs text-brand-primary/70 mb-2">Next goal: 50 neighbors</p>
        <div className="h-2 bg-brand-primary/10 rounded-full overflow-hidden">
          <div className="h-full bg-brand-primary w-[56%]" />
        </div>
        <p className="text-[10px] text-brand-primary mt-2 font-bold">REWARD: 1x 5L Cooking Oil</p>
      </div>
    </div>
  </div>
);
};

// --- Main App ---

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [payingBalanceOrder, setPayingBalanceOrder] = useState<Order | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [orders, setOrders] = useState<Order[]>([]);
  const [products, setProducts] = useState<Product[]>(PRODUCTS);
  const [otpInput, setOtpInput] = useState<{ [orderId: string]: string }>({});
  const [truckStatus, setTruckStatus] = useState<TruckType['status']>(MOCK_TRUCK.status);
  const [showReferral, setShowReferral] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const [userCredits, setUserCredits] = useState(0);
  const [referralCount, setReferralCount] = useState(0);
  const [user, setUser] = useState<any>(null);
  const [isAuthReady, setIsAuthReady] = useState(true);
  const [successPayment, setSuccessPayment] = useState<{
    transactionId: string;
    amount: number;
    merchant: string;
    productName: string;
    estimatedDelivery: string;
    phoneNumber?: string;
  } | null>(null);

  const handleLogin = async () => {
    // Mock Login
    const mockUser = {
      uid: 'mock-user-123',
      displayName: 'Sioni Neighbor',
      email: 'neighbor@example.com',
      photoURL: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sioni'
    };
    setUser(mockUser);
    setUserCredits(5000);
    setReferralCount(2);
  };

  const handleLogout = async () => {
    setUser(null);
    setOrders([]);
  };

  const handleJoin = (product: Product) => {
    if (!user) {
      handleLogin();
      return;
    }
    
    // Check if user already has an active order for this product
    const existingOrder = orders.find(o => o.productId === product.id && o.status !== 'Completed');
    if (existingOrder) {
      alert(`You already have an active order for ${product.name}. Check your 'My Orders' tab!`);
      return;
    }

    setSelectedProduct(product);
  };

  const filteredProducts = products.filter(p => 
    p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleConfirmBooking = async (product: Product, phoneNumber: string, orderId: string, transactionId: string) => {
    if (!user) {
      handleLogin();
      return;
    }

    const otp = OTPService.generateOTP();
    const newOrder: Order = {
      id: orderId,
      userId: user.uid,
      productId: product.id,
      units: 1,
      depositPaid: true,
      status: 'Locked',
      timestamp: new Date().toISOString(),
      otp,
      phoneNumber,
      transactionId
    };

    setOrders(prev => [newOrder, ...prev]);
    setSelectedProduct(null);
    
    setSuccessPayment({
      transactionId: transactionId,
      amount: Math.round(product.poolPrice * 0.3),
      merchant: "Sioni Neighborhood",
      productName: product.name,
      estimatedDelivery: "Arriving in 12 days (April 15)",
      phoneNumber: phoneNumber
    });
    
    // Simulate sending WhatsApp
    OTPService.sendOTP(phoneNumber, otp, product.name);
    PaymentService.sendPaymentConfirmation(phoneNumber, product.name, Math.round(product.poolPrice * 0.3), transactionId);
  };

  const verifyOTP = async (orderId: string) => {
    const order = orders.find(o => o.id === orderId);
    if (order && otpInput[orderId] === order.otp) {
      setOrders(prev => prev.map(o => o.id === orderId ? { ...o, status: 'Pending Balance', otpVerified: true } : o));
      alert('OTP Verified! Neighbor can now pay the remaining balance.');
    } else {
      alert('Invalid OTP. Please try again.');
    }
  };

  const handlePayBalance = (orderId: string) => {
    const order = orders.find(o => o.id === orderId);
    if (order) {
      setPayingBalanceOrder(order);
    }
  };

  const confirmPayBalance = async () => {
    if (payingBalanceOrder) {
      const product = products.find(p => p.id === payingBalanceOrder.productId);
      const amount = product ? Math.round(product.poolPrice * 0.7) : 0;
      
      const response = await lumicashService.initiatePayment({
        phoneNumber: payingBalanceOrder.phoneNumber || '',
        amount: amount,
        orderId: payingBalanceOrder.id,
        description: `Balance for ${product?.name} order`
      });

      if (response.success) {
        setOrders(prev => prev.map(o => o.id === payingBalanceOrder.id ? { ...o, status: 'Completed' } : o));
        
        setSuccessPayment({
          transactionId: response.transactionId || `LUMI-${Math.random().toString(36).substring(2, 8).toUpperCase()}`,
          amount: amount,
          merchant: "Sioni Neighborhood",
          productName: product?.name || "Order Balance",
          estimatedDelivery: "Delivered Today",
          phoneNumber: payingBalanceOrder.phoneNumber
        });

        PaymentService.sendPaymentConfirmation(
          payingBalanceOrder.phoneNumber || '', 
          product?.name || "Order Balance", 
          amount, 
          response.transactionId || ''
        );
      } else {
        alert(`Payment failed: ${response.message}`);
      }

      setPayingBalanceOrder(null);
    }
  };

  const handleUpdateTruckStatus = async (newStatus: TruckType['status']) => {
    setTruckStatus(newStatus);
    
    setOrders(prev => prev.map(o => {
      if (['Locked', 'Procurement', 'Transit', 'Arriving Tomorrow'].includes(o.status)) {
        return { ...o, status: newStatus };
      }
      return o;
    }));

    // Simulate automated WhatsApp notifications
    orders.forEach(order => {
      if (order.phoneNumber) {
        if (newStatus === 'Arrived' && order.otp) {
          const product = products.find(p => p.id === order.productId);
          OTPService.sendOTP(order.phoneNumber, order.otp, product?.name || 'Order');
        } else {
          console.log(`[WhatsApp] To ${order.phoneNumber}: Truck status updated to ${newStatus}`);
        }
      }
    });

    alert(`Truck status updated to ${newStatus}. Neighbors notified via WhatsApp.`);
  };

  const handleSimulateReferral = async () => {
    if (!user) return;
    setReferralCount(prev => prev + 1);
    setUserCredits(prev => prev + 5000);
    alert("Success! A friend joined using your link. 5,000 BIF credit added to your account.");
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-900 pb-12">
      <Header 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        onOpenProfile={() => setShowProfile(true)} 
        user={user}
        onLogin={handleLogin}
        onLogout={handleLogout}
      />
      
      <main className="max-w-xl mx-auto px-4 pt-6">
        <AnimatePresence mode="wait">
          {activeTab === 'home' ? (
            <motion.div 
              key="home"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="space-y-6"
            >
              <TruckStatus status={truckStatus} />

              <ReferralCard onClick={() => setShowReferral(true)} />

              <MyOrders orders={orders} onPayBalance={handlePayBalance} />
              
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                <input 
                  type="text" 
                  placeholder="Search essentials (Milk, Soap...)"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-white border border-gray-100 rounded-2xl py-4 pl-12 pr-4 shadow-sm focus:outline-none focus:ring-2 focus:ring-brand-primary/20 transition-all"
                />
              </div>

              <div className="flex items-center justify-between">
                <h2 className="text-xl font-black text-gray-900">Neighborhood Pools</h2>
                <button className="text-brand-primary text-sm font-bold flex items-center gap-1">
                  View All <ChevronRight size={16} />
                </button>
              </div>

              <div className="grid grid-cols-2 gap-4">
                {filteredProducts.map(product => (
                  <ProductCard 
                    key={product.id} 
                    product={product} 
                    onJoin={handleJoin} 
                  />
                ))}
              </div>
              
              <div className="fixed bottom-6 right-6 z-40">
                <button 
                  onClick={() => setActiveTab('ai')}
                  className="w-14 h-14 bg-brand-primary text-white rounded-full shadow-xl shadow-brand-primary/20 flex items-center justify-center hover:scale-110 transition-transform"
                >
                  <MessageCircle size={28} />
                </button>
              </div>
            </motion.div>
          ) : activeTab === 'ai' ? (
            <motion.div 
              key="ai"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
            >
              <AITools 
                onPay={setSelectedProduct} 
                onPayBalance={handlePayBalance}
                orders={orders}
              />
            </motion.div>
          ) : (
            <motion.div 
              key="captain"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >
              <CaptainDashboard 
                orders={orders}
                truckStatus={truckStatus}
                onUpdateTruckStatus={handleUpdateTruckStatus}
                otpInput={otpInput}
                setOtpInput={setOtpInput}
                verifyOTP={verifyOTP}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <AnimatePresence>
        {selectedProduct && (
          <BookingModal 
            product={selectedProduct} 
            onClose={() => setSelectedProduct(null)} 
            onConfirm={(phone, orderId, txId) => handleConfirmBooking(selectedProduct, phone, orderId, txId)}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {payingBalanceOrder && (
          <LumicashPrompt 
            amount={PRODUCTS.find(p => p.id === payingBalanceOrder.productId)?.poolPrice! * 0.7}
            merchant="Sioni Neighborhood"
            onConfirm={confirmPayBalance}
            onCancel={() => setPayingBalanceOrder(null)}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {successPayment && (
          <PaymentSuccessModal 
            {...successPayment}
            onClose={() => setSuccessPayment(null)}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showReferral && (
          <ReferralModal 
            onClose={() => setShowReferral(false)} 
            referralCount={referralCount}
            referralEarnings={referralCount * 5000}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showProfile && (
          <ProfileModal 
            onClose={() => setShowProfile(false)} 
            credits={userCredits}
            referralCount={referralCount}
            user={user}
            onLogout={handleLogout}
            onSimulateReferral={handleSimulateReferral}
          />
        )}
      </AnimatePresence>

      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 px-8 py-3 flex justify-between items-center z-50 sm:hidden">
        <button onClick={() => setActiveTab('home')} className={`flex flex-col items-center gap-1 ${activeTab === 'home' ? 'text-brand-primary' : 'text-gray-400'}`}>
          <ShoppingBag size={20} />
          <span className="text-[10px] font-bold">Shop</span>
        </button>
        <button onClick={() => setActiveTab('ai')} className={`flex flex-col items-center gap-1 ${activeTab === 'ai' ? 'text-brand-primary' : 'text-gray-400'}`}>
          <Sparkles size={20} />
          <span className="text-[10px] font-bold">AI Tools</span>
        </button>
        <button onClick={() => setActiveTab('captain')} className={`flex flex-col items-center gap-1 ${activeTab === 'captain' ? 'text-brand-primary' : 'text-gray-400'}`}>
          <User size={20} />
          <span className="text-[10px] font-bold">Captain</span>
        </button>
      </div>
    </div>
  );
}
