import React, { useState } from 'react';
import { X, CreditCard, ShieldCheck, Smartphone, Loader2, CheckCircle } from 'lucide-react';

interface PaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  serviceName?: string;
  amount?: string;
  onSuccess?: () => void;
}

export const PaymentModal: React.FC<PaymentModalProps> = ({
  isOpen,
  onClose,
  serviceName = 'KenyaOne Ecosystem Service',
  amount = 'KES 1,500',
  onSuccess
}) => {
  const [method, setMethod] = useState<'mpesa' | 'paystack'>('mpesa');
  const [phone, setPhone] = useState('254712345678');
  const [loading, setLoading] = useState(false);
  const [successTx, setSuccessTx] = useState<any | null>(null);

  if (!isOpen) return null;

  const handlePay = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch('/api/payments/checkout', {
        method: 'POST',
        headers: { 'Type': 'application/json', 'Content-Type': 'application/json' },
        body: JSON.stringify({
          serviceName,
          amount,
          method: method === 'mpesa' ? 'M-Pesa STK Push' : 'Paystack Visa/Mastercard',
          userPhone: phone
        })
      });
      const data = await res.json();
      if (data.success) {
        setSuccessTx(data.transaction);
        if (onSuccess) onSuccess();
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
      <div className="bg-slate-900 border border-emerald-500/30 w-full max-w-md rounded-3xl shadow-2xl overflow-hidden flex flex-col">
        
        {/* Header */}
        <div className="px-6 py-4 bg-slate-950 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <CreditCard className="w-5 h-5 text-emerald-400" />
            <h3 className="text-base font-bold text-white">KenyaOne Secure Checkout</h3>
          </div>
          <button onClick={onClose} className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300">
            <X className="w-5 h-5" />
          </button>
        </div>

        {successTx ? (
          <div className="p-8 text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 flex items-center justify-center mx-auto">
              <CheckCircle className="w-8 h-8" />
            </div>
            <h4 className="text-xl font-bold text-white">Payment Successful!</h4>
            <p className="text-xs text-slate-400">
              Transaction ID: <span className="text-emerald-400 font-mono font-bold">{successTx.id}</span>
            </p>
            <div className="bg-slate-950 p-4 rounded-2xl text-left text-xs space-y-1.5 border border-slate-800">
              <div className="flex justify-between"><span className="text-slate-400">Service:</span><span className="text-white font-medium">{successTx.service}</span></div>
              <div className="flex justify-between"><span className="text-slate-400">Amount:</span><span className="text-emerald-400 font-bold">{successTx.amount}</span></div>
              <div className="flex justify-between"><span className="text-slate-400">Method:</span><span className="text-white">{successTx.method}</span></div>
              <div className="flex justify-between"><span className="text-slate-400">Timestamp:</span><span className="text-slate-300">{successTx.timestamp}</span></div>
            </div>
            <button
              onClick={() => { setSuccessTx(null); onClose(); }}
              className="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm shadow-lg shadow-emerald-600/30 transition"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handlePay} className="p-6 space-y-5">
            
            {/* Service & Amount summary */}
            <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-1">
              <span className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">Checkout Item</span>
              <h4 className="text-sm font-bold text-white">{serviceName}</h4>
              <div className="text-lg font-black text-emerald-400 pt-1">{amount}</div>
            </div>

            {/* Method Selector */}
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setMethod('mpesa')}
                className={`p-3 rounded-2xl border text-xs font-bold flex flex-col items-center space-y-2 transition ${
                  method === 'mpesa' 
                    ? 'bg-emerald-600/20 border-emerald-500 text-white' 
                    : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700'
                }`}
              >
                <Smartphone className="w-5 h-5 text-emerald-400" />
                <span>M-Pesa Daraja</span>
              </button>

              <button
                type="button"
                onClick={() => setMethod('paystack')}
                className={`p-3 rounded-2xl border text-xs font-bold flex flex-col items-center space-y-2 transition ${
                  method === 'paystack' 
                    ? 'bg-emerald-600/20 border-emerald-500 text-white' 
                    : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700'
                }`}
              >
                <CreditCard className="w-5 h-5 text-teal-400" />
                <span>Paystack Card</span>
              </button>
            </div>

            {method === 'mpesa' ? (
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-slate-300">M-Pesa Phone Number</label>
                <input
                  type="text"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-emerald-500"
                  placeholder="2547XXXXXXXX"
                  required
                />
                <p className="text-[10px] text-slate-500">An STK push prompt will be sent to your Safaricom mobile phone.</p>
              </div>
            ) : (
              <div className="space-y-3">
                <div className="space-y-1">
                  <label className="text-xs font-medium text-slate-300">Card Number</label>
                  <input
                    type="text"
                    defaultValue="4242 •••• •••• 4242"
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-2.5 text-sm text-white"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <input type="text" defaultValue="12/28" className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-sm text-white" />
                  <input type="text" defaultValue="888" className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-sm text-white" />
                </div>
              </div>
            )}

            <div className="flex items-center space-x-2 text-[11px] text-slate-400">
              <ShieldCheck className="w-4 h-4 text-emerald-400 flex-shrink-0" />
              <span>Protected by KenyaOne Escrow & 256-bit SSL encryption.</span>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white font-bold text-sm shadow-lg shadow-emerald-600/30 flex items-center justify-center space-x-2 transition"
            >
              {loading && <Loader2 className="w-4 h-4 animate-spin" />}
              <span>Authorize {amount}</span>
            </button>

          </form>
        )}

      </div>
    </div>
  );
};
