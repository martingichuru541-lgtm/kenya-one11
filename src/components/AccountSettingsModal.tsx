import React, { useState, useEffect } from 'react';
import { 
  X, 
  User, 
  CreditCard, 
  Bell, 
  Eye, 
  EyeOff, 
  Shield, 
  Settings, 
  Palette, 
  Sliders, 
  FileText, 
  ShieldAlert, 
  CheckCircle2, 
  Lock, 
  Globe, 
  Smartphone,
  Briefcase,
  Layers,
  Sparkles,
  HelpCircle,
  Database,
  Link2,
  Building,
  Key,
  Download,
  Trash2,
  Save,
  AlertTriangle
} from 'lucide-react';

interface AccountSettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  walletBalance: string;
  onOpenAdmin?: () => void;
  onOpenAudit?: () => void;
}

export const AccountSettingsModal: React.FC<AccountSettingsModalProps> = ({
  isOpen,
  onClose,
  walletBalance,
  onOpenAdmin,
  onOpenAudit
}) => {
  const [activeSection, setActiveSection] = useState<
    | 'profile'
    | 'security'
    | 'notifications'
    | 'appearance'
    | 'dashboard-prefs'
    | 'connected-services'
    | 'payments'
    | 'data-storage'
    | 'support'
    | 'business'
    | 'admin'
  >('profile');

  // Persistence State
  const [name, setName] = useState(() => localStorage.getItem('k1_name') || 'Martin Gichuru');
  const [email, setEmail] = useState(() => localStorage.getItem('k1_email') || 'martingichuru541@gmail.com');
  const [phone, setPhone] = useState(() => localStorage.getItem('k1_phone') || '+254 712 345 678');
  const [country, setCountry] = useState('Kenya (KE)');
  const [language, setLanguage] = useState('English / Kiswahili');
  const [walletVisible, setWalletVisible] = useState(() => localStorage.getItem('k1_wallet_visible') === 'true');
  const [saved, setSaved] = useState(false);
  const [saveMessage, setSaveMessage] = useState('Settings updated successfully!');

  // Notifications state
  const [emailNotifs, setEmailNotifs] = useState(true);
  const [smsNotifs, setSmsNotifs] = useState(true);
  const [marketingNotifs, setMarketingNotifs] = useState(false);

  // Appearance state
  const [themeMode, setThemeMode] = useState('glassmorphic-dark');
  const [accentColor, setAccentColor] = useState('cyan');
  const [reducedMotion, setReducedMotion] = useState(false);

  // Business state
  const [orgName, setOrgName] = useState('KenyaOne Enterprise Ltd');
  const [orgRole, setOrgRole] = useState('Super Administrator / Director');

  if (!isOpen) return null;

  const handleSave = (msg: string = 'Settings saved and persisted successfully!') => {
    localStorage.setItem('k1_name', name);
    localStorage.setItem('k1_email', email);
    localStorage.setItem('k1_phone', phone);
    localStorage.setItem('k1_wallet_visible', String(walletVisible));
    setSaveMessage(msg);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-xl p-4">
      <div className="glass-panel w-full max-w-6xl rounded-3xl shadow-2xl overflow-hidden flex flex-col h-[90vh] border border-cyan-500/30">
        
        {/* Header */}
        <div className="px-8 py-5 bg-[#030712]/95 border-b border-cyan-500/20 flex items-center justify-between flex-shrink-0">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-cyan-600 via-teal-600 to-emerald-600 p-0.5 flex items-center justify-center shadow-lg shadow-cyan-500/20">
              <div className="w-full h-full bg-[#030712] rounded-[14px] flex items-center justify-center">
                <Settings className="w-5 h-5 text-cyan-400" />
              </div>
            </div>
            <div>
              <h3 className="text-lg font-bold text-white">KenyaOne Settings & Account Centre</h3>
              <p className="text-xs text-slate-400">Comprehensive configuration, security, billing, and organisational preferences</p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-2.5 rounded-2xl glass-card hover:border-cyan-400 text-slate-300 hover:text-white transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body Layout */}
        <div className="flex-1 flex overflow-hidden bg-[#030712]">
          
          {/* Sidebar Navigation */}
          <div className="w-72 bg-slate-950/90 border-r border-slate-800/80 p-4 space-y-1.5 overflow-y-auto flex-shrink-0 no-scrollbar">
            <div className="px-3 pb-2 text-[10px] font-extrabold uppercase tracking-widest text-cyan-400">Personal & Security</div>
            {[
              { id: 'profile', label: 'Account & Profile', icon: <User className="w-4 h-4" /> },
              { id: 'security', label: 'Security & Privacy', icon: <Lock className="w-4 h-4" /> },
              { id: 'notifications', label: 'Notifications', icon: <Bell className="w-4 h-4" /> },
              { id: 'appearance', label: 'Appearance & Theme', icon: <Palette className="w-4 h-4" /> },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveSection(item.id as any)}
                className={`w-full flex items-center space-x-3 px-4 py-3 rounded-2xl text-xs font-bold transition text-left ${
                  activeSection === item.id
                    ? 'bg-gradient-to-r from-cyan-600 to-teal-600 text-white shadow-lg shadow-cyan-600/30 border border-cyan-400'
                    : 'text-slate-300 hover:bg-slate-900 hover:text-white'
                }`}
              >
                {item.icon}
                <span>{item.label}</span>
              </button>
            ))}

            <div className="px-3 pt-4 pb-2 text-[10px] font-extrabold uppercase tracking-widest text-cyan-400">System & Workspace</div>
            {[
              { id: 'dashboard-prefs', label: 'Dashboard & Modules', icon: <Layers className="w-4 h-4" /> },
              { id: 'connected-services', label: 'Connected Services', icon: <Link2 className="w-4 h-4" /> },
              { id: 'payments', label: 'Payments & Billing', icon: <CreditCard className="w-4 h-4" /> },
              { id: 'data-storage', label: 'Data & Storage', icon: <Database className="w-4 h-4" /> },
              { id: 'support', label: 'Help & Support', icon: <HelpCircle className="w-4 h-4" /> },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveSection(item.id as any)}
                className={`w-full flex items-center space-x-3 px-4 py-3 rounded-2xl text-xs font-bold transition text-left ${
                  activeSection === item.id
                    ? 'bg-gradient-to-r from-cyan-600 to-teal-600 text-white shadow-lg shadow-cyan-600/30 border border-cyan-400'
                    : 'text-slate-300 hover:bg-slate-900 hover:text-white'
                }`}
              >
                {item.icon}
                <span>{item.label}</span>
              </button>
            ))}

            <div className="px-3 pt-4 pb-2 text-[10px] font-extrabold uppercase tracking-widest text-cyan-400">Organisation & Admin</div>
            {[
              { id: 'business', label: 'Business & Team', icon: <Building className="w-4 h-4" /> },
              { id: 'admin', label: 'Admin & Control Room', icon: <ShieldAlert className="w-4 h-4" /> },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  if (item.id === 'admin') {
                    onClose();
                    if (onOpenAdmin) onOpenAdmin();
                  } else {
                    setActiveSection(item.id as any);
                  }
                }}
                className={`w-full flex items-center space-x-3 px-4 py-3 rounded-2xl text-xs font-bold transition text-left ${
                  activeSection === item.id
                    ? 'bg-gradient-to-r from-cyan-600 to-teal-600 text-white shadow-lg shadow-cyan-600/30 border border-cyan-400'
                    : 'text-slate-300 hover:bg-slate-900 hover:text-white'
                }`}
              >
                {item.icon}
                <span>{item.label}</span>
              </button>
            ))}
          </div>

          {/* Content Panel */}
          <div className="flex-1 overflow-y-auto p-8 space-y-6 bg-[#030712] relative">
            
            {saved && (
              <div className="sticky top-0 z-25 p-4 bg-cyan-950/90 border border-cyan-400/60 text-cyan-200 text-xs rounded-2xl shadow-2xl flex items-center justify-between backdrop-blur-md animate-fadeIn">
                <div className="flex items-center space-x-2">
                  <CheckCircle2 className="w-5 h-5 text-cyan-400" />
                  <span className="font-bold">{saveMessage}</span>
                </div>
                <span className="text-[10px] text-cyan-400">Persisted in Local Storage</span>
              </div>
            )}

            {/* 1. Account & Profile */}
            {activeSection === 'profile' && (
              <div className="space-y-6 max-w-2xl">
                <div>
                  <h4 className="text-xl font-bold text-white">Account & Profile</h4>
                  <p className="text-xs text-slate-400">Manage your personal details, regional preferences, and verification status.</p>
                </div>

                <div className="glass-card p-6 rounded-3xl space-y-4">
                  <div className="flex items-center space-x-4 pb-4 border-b border-slate-800">
                    <div className="w-16 h-16 rounded-2xl bg-cyan-500/20 text-cyan-300 font-black text-2xl flex items-center justify-center border border-cyan-500/40">
                      {name.charAt(0)}
                    </div>
                    <div>
                      <div className="text-base font-bold text-white">{name}</div>
                      <div className="text-xs text-cyan-400">Verified Citizen • KenyaOne Ecosystem</div>
                    </div>
                  </div>

                  <div className="space-y-4 text-xs">
                    <div className="space-y-1">
                      <label className="font-semibold text-slate-300">Full Name</label>
                      <input type="text" value={name} onChange={(e) => setName(e.target.value)} className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-cyan-400" />
                    </div>
                    <div className="space-y-1">
                      <label className="font-semibold text-slate-300">Email Address</label>
                      <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-cyan-400" />
                    </div>
                    <div className="space-y-1">
                      <label className="font-semibold text-slate-300">Phone Number (M-Pesa Linked)</label>
                      <input type="text" value={phone} onChange={(e) => setPhone(e.target.value)} className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-cyan-400" />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="font-semibold text-slate-300">Country / Region</label>
                        <select value={country} onChange={(e) => setCountry(e.target.value)} className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-3 text-white focus:outline-none focus:border-cyan-400">
                          <option>Kenya (KE)</option>
                          <option>East Africa Community</option>
                          <option>Diaspora</option>
                        </select>
                      </div>
                      <div className="space-y-1">
                        <label className="font-semibold text-slate-300">Language</label>
                        <select value={language} onChange={(e) => setLanguage(e.target.value)} className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-3 text-white focus:outline-none focus:border-cyan-400">
                          <option>English / Kiswahili</option>
                          <option>English</option>
                          <option>Kiswahili</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 flex justify-end">
                    <button onClick={() => handleSave('Profile settings updated successfully!')} className="px-6 py-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs shadow-lg shadow-cyan-500/20 transition flex items-center space-x-2">
                      <Save className="w-4 h-4" />
                      <span>Save Profile Changes</span>
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* 2. Security & Privacy */}
            {activeSection === 'security' && (
              <div className="space-y-6 max-w-2xl">
                <div>
                  <h4 className="text-xl font-bold text-white">Security & Privacy</h4>
                  <p className="text-xs text-slate-400">Protect your account with Two-Factor Authentication and session controls.</p>
                </div>

                <div className="glass-card p-6 rounded-3xl space-y-6 text-xs">
                  <div className="flex items-center justify-between pb-4 border-b border-slate-800">
                    <div>
                      <div className="font-bold text-white text-sm">Two-Factor Authentication (2FA)</div>
                      <div className="text-slate-400">Secure logins via SMS OTP or Authenticator app</div>
                    </div>
                    <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-400 font-bold">Enabled</span>
                  </div>

                  <div className="space-y-3">
                    <div className="font-bold text-white text-sm">Active Sessions</div>
                    <div className="p-4 bg-slate-950 rounded-2xl border border-slate-800 flex items-center justify-between">
                      <div>
                        <div className="font-bold text-white">Nairobi, Kenya • Chrome on macOS</div>
                        <div className="text-[10px] text-slate-400">Current active session • IP: 197.232.xxx.xx</div>
                      </div>
                      <span className="text-emerald-400 font-bold">Active Now</span>
                    </div>
                  </div>

                  <div className="pt-4 flex justify-between items-center">
                    <button onClick={() => alert('Password reset link sent to your registered email.')} className="px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold transition">
                      Change Password
                    </button>
                    <button onClick={() => handleSave('Security settings saved successfully!')} className="px-6 py-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold shadow-lg shadow-cyan-500/20 transition">
                      Save Security
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* 3. Notifications */}
            {activeSection === 'notifications' && (
              <div className="space-y-6 max-w-2xl">
                <div>
                  <h4 className="text-xl font-bold text-white">Notification Preferences</h4>
                  <p className="text-xs text-slate-400">Control how and when you receive alerts from KenyaOne modules.</p>
                </div>

                <div className="glass-card p-6 rounded-3xl space-y-4 text-xs">
                  <label className="flex items-center justify-between p-4 bg-slate-950 rounded-2xl border border-slate-800 cursor-pointer">
                    <div>
                      <div className="font-bold text-white">Email Notifications</div>
                      <div className="text-slate-400">Government service status, eCitizen updates, tax receipts</div>
                    </div>
                    <input type="checkbox" checked={emailNotifs} onChange={(e) => setEmailNotifs(e.target.checked)} className="accent-cyan-400 w-5 h-5" />
                  </label>

                  <label className="flex items-center justify-between p-4 bg-slate-950 rounded-2xl border border-slate-800 cursor-pointer">
                    <div>
                      <div className="font-bold text-white">SMS & M-Pesa Alerts</div>
                      <div className="text-slate-400">Instant notifications for wallet deposits and transaction confirmations</div>
                    </div>
                    <input type="checkbox" checked={smsNotifs} onChange={(e) => setSmsNotifs(e.target.checked)} className="accent-cyan-400 w-5 h-5" />
                  </label>

                  <label className="flex items-center justify-between p-4 bg-slate-950 rounded-2xl border border-slate-800 cursor-pointer">
                    <div>
                      <div className="font-bold text-white">Marketing & Ecosystem Offers</div>
                      <div className="text-slate-400">New marketplace deals, tourism discounts, and agriculture grants</div>
                    </div>
                    <input type="checkbox" checked={marketingNotifs} onChange={(e) => setMarketingNotifs(e.target.checked)} className="accent-cyan-400 w-5 h-5" />
                  </label>

                  <div className="pt-4 flex justify-end">
                    <button onClick={() => handleSave('Notification preferences updated!')} className="px-6 py-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold shadow-lg transition">
                      Save Preferences
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* 4. Appearance & Theme */}
            {activeSection === 'appearance' && (
              <div className="space-y-6 max-w-2xl">
                <div>
                  <h4 className="text-xl font-bold text-white">Appearance & Theme</h4>
                  <p className="text-xs text-slate-400">Customize the visual interface and holographic styling.</p>
                </div>

                <div className="glass-card p-6 rounded-3xl space-y-6 text-xs">
                  <div className="space-y-2">
                    <label className="font-semibold text-slate-300">Theme Engine</label>
                    <select value={themeMode} onChange={(e) => setThemeMode(e.target.value)} className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-cyan-400">
                      <option value="glassmorphic-dark">Glassmorphic Holographic Dark (Default)</option>
                      <option value="cyber-cyan">Cybernetic Cyan Matrix</option>
                      <option value="emerald-savannah">Savannah Emerald</option>
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label className="font-semibold text-slate-300">Accent Illumination</label>
                    <div className="grid grid-cols-3 gap-3">
                      <button onClick={() => setAccentColor('cyan')} className={`p-3 rounded-xl border font-bold text-center ${accentColor === 'cyan' ? 'border-cyan-400 bg-cyan-500/20 text-cyan-300' : 'border-slate-800 bg-slate-950 text-slate-400'}`}>
                        Cyan Glow
                      </button>
                      <button onClick={() => setAccentColor('emerald')} className={`p-3 rounded-xl border font-bold text-center ${accentColor === 'emerald' ? 'border-emerald-400 bg-emerald-500/20 text-emerald-300' : 'border-slate-800 bg-slate-950 text-slate-400'}`}>
                        Emerald Green
                      </button>
                      <button onClick={() => setAccentColor('amber')} className={`p-3 rounded-xl border font-bold text-center ${accentColor === 'amber' ? 'border-amber-400 bg-amber-500/20 text-amber-300' : 'border-slate-800 bg-slate-950 text-slate-400'}`}>
                        Golden Amber
                      </button>
                    </div>
                  </div>

                  <div className="pt-4 flex justify-end">
                    <button onClick={() => handleSave('Appearance settings applied!')} className="px-6 py-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold shadow-lg transition">
                      Apply Theme
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* 5. Dashboard & Module Preferences */}
            {activeSection === 'dashboard-prefs' && (
              <div className="space-y-6 max-w-2xl">
                <div>
                  <h4 className="text-xl font-bold text-white">Dashboard & Module Preferences</h4>
                  <p className="text-xs text-slate-400">Configure your default landing page and visible ecosystem modules.</p>
                </div>

                <div className="glass-card p-6 rounded-3xl space-y-4 text-xs">
                  <div className="space-y-2">
                    <label className="font-semibold text-slate-300">Default Landing View</label>
                    <select className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-cyan-400">
                      <option>KenyaOne Home Hub</option>
                      <option>Explore All Services</option>
                      <option>Government & eCitizen Portal</option>
                      <option>Agriculture Gateway</option>
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label className="font-semibold text-slate-300">Quick Shortcut Modules</label>
                    <div className="grid grid-cols-2 gap-3">
                      <label className="p-3 bg-slate-950 rounded-xl border border-slate-800 flex items-center space-x-2 cursor-pointer">
                        <input type="checkbox" defaultChecked className="accent-cyan-400" />
                        <span className="text-white">Properties & EMKAY Luxe</span>
                      </label>
                      <label className="p-3 bg-slate-950 rounded-xl border border-slate-800 flex items-center space-x-2 cursor-pointer">
                        <input type="checkbox" defaultChecked className="accent-cyan-400" />
                        <span className="text-white">Agriculture Gateway</span>
                      </label>
                      <label className="p-3 bg-slate-950 rounded-xl border border-slate-800 flex items-center space-x-2 cursor-pointer">
                        <input type="checkbox" defaultChecked className="accent-cyan-400" />
                        <span className="text-white">Travel & Tourism</span>
                      </label>
                      <label className="p-3 bg-slate-950 rounded-xl border border-slate-800 flex items-center space-x-2 cursor-pointer">
                        <input type="checkbox" defaultChecked className="accent-cyan-400" />
                        <span className="text-white">Marketplace Commerce</span>
                      </label>
                    </div>
                  </div>

                  <div className="pt-4 flex justify-end">
                    <button onClick={() => handleSave('Dashboard preferences updated!')} className="px-6 py-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold shadow-lg transition">
                      Save Preferences
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* 6. Connected Services */}
            {activeSection === 'connected-services' && (
              <div className="space-y-6 max-w-2xl">
                <div>
                  <h4 className="text-xl font-bold text-white">Connected Services & Integrations</h4>
                  <p className="text-xs text-slate-400">Manage authorised government APIs, payment gateways, and external accounts.</p>
                </div>

                <div className="glass-card p-6 rounded-3xl space-y-4 text-xs">
                  <div className="p-4 bg-slate-950 rounded-2xl border border-slate-800 flex items-center justify-between">
                    <div>
                      <div className="font-bold text-white">Safaricom Daraja (M-Pesa)</div>
                      <div className="text-slate-400">Connected to {phone} • Secure STK Push</div>
                    </div>
                    <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-400 font-bold">Connected</span>
                  </div>

                  <div className="p-4 bg-slate-950 rounded-2xl border border-slate-800 flex items-center justify-between">
                    <div>
                      <div className="font-bold text-white">Paystack Global Checkout</div>
                      <div className="text-slate-400">Visa, Mastercard, & International Cards</div>
                    </div>
                    <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-400 font-bold">Connected</span>
                  </div>

                  <div className="p-4 bg-slate-950 rounded-2xl border border-slate-800 flex items-center justify-between">
                    <div>
                      <div className="font-bold text-white">eCitizen SSO Gateway</div>
                      <div className="text-slate-400">Single Sign-On Authentication</div>
                    </div>
                    <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-400 font-bold">Authorised</span>
                  </div>
                </div>
              </div>
            )}

            {/* 7. Payments & Billing */}
            {activeSection === 'payments' && (
              <div className="space-y-6 max-w-2xl">
                <div>
                  <h4 className="text-xl font-bold text-white">Payments & Billing</h4>
                  <p className="text-xs text-slate-400">Wallet balance, transaction history, and saved payment methods.</p>
                </div>

                <div className="glass-card p-6 rounded-3xl space-y-6 text-xs">
                  <div className="flex items-center justify-between p-4 bg-slate-950 rounded-2xl border border-slate-800">
                    <div>
                      <div className="text-slate-400">Wallet Balance</div>
                      <div className="text-2xl font-black text-cyan-400 pt-1">
                        {walletVisible ? walletBalance : '••••••••'}
                      </div>
                    </div>
                    <button onClick={() => setWalletVisible(!walletVisible)} className="px-4 py-2 rounded-xl bg-slate-800 text-white font-bold hover:bg-slate-700 transition">
                      {walletVisible ? 'Hide' : 'Reveal'}
                    </button>
                  </div>

                  <div className="space-y-2">
                    <div className="font-bold text-white">Saved Payment Methods</div>
                    <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 flex items-center justify-between">
                      <span className="text-white">M-Pesa Express ({phone})</span>
                      <span className="text-cyan-400 font-bold">Primary</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* 8. Data & Storage */}
            {activeSection === 'data-storage' && (
              <div className="space-y-6 max-w-2xl">
                <div>
                  <h4 className="text-xl font-bold text-white">Data & Storage</h4>
                  <p className="text-xs text-slate-400">Download your account data or manage privacy preferences.</p>
                </div>

                <div className="glass-card p-6 rounded-3xl space-y-4 text-xs">
                  <div className="flex items-center justify-between p-4 bg-slate-950 rounded-2xl border border-slate-800">
                    <div>
                      <div className="font-bold text-white">Download Personal Data</div>
                      <div className="text-slate-400">Export all your submissions, profile data, and transaction records (JSON/CSV)</div>
                    </div>
                    <button onClick={() => alert('Data export requested. Your archive will be emailed to ' + email)} className="px-4 py-2.5 rounded-xl bg-cyan-500 text-slate-950 font-bold hover:bg-cyan-400 transition flex items-center space-x-1.5">
                      <Download className="w-4 h-4" />
                      <span>Export Data</span>
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* 9. Help & Support */}
            {activeSection === 'support' && (
              <div className="space-y-6 max-w-2xl">
                <div>
                  <h4 className="text-xl font-bold text-white">Help & Support Centre</h4>
                  <p className="text-xs text-slate-400">Get assistance from KenyaOne support engineers or review FAQs.</p>
                </div>

                <div className="glass-card p-6 rounded-3xl space-y-4 text-xs">
                  <div className="space-y-2">
                    <label className="font-semibold text-slate-300">Submit Support Ticket</label>
                    <textarea rows={3} placeholder="Describe your issue or feedback..." className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-white focus:outline-none focus:border-cyan-400"></textarea>
                  </div>
                  <button onClick={() => alert('Support ticket submitted successfully. Ticket ID: K1-' + Math.floor(Math.random()*100000))} className="px-6 py-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold shadow-lg transition">
                    Send Ticket
                  </button>
                </div>
              </div>
            )}

            {/* 10. Business & Organisation */}
            {activeSection === 'business' && (
              <div className="space-y-6 max-w-2xl">
                <div>
                  <h4 className="text-xl font-bold text-white">Business & Organisation Settings</h4>
                  <p className="text-xs text-slate-400">Manage organisation profile, team roles, and enterprise permissions.</p>
                </div>

                <div className="glass-card p-6 rounded-3xl space-y-4 text-xs">
                  <div className="space-y-1">
                    <label className="font-semibold text-slate-300">Organisation Name</label>
                    <input type="text" value={orgName} onChange={(e) => setOrgName(e.target.value)} className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-cyan-400" />
                  </div>
                  <div className="space-y-1">
                    <label className="font-semibold text-slate-300">Role / Permission Level</label>
                    <input type="text" value={orgRole} readOnly className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-slate-400 cursor-not-allowed" />
                  </div>
                  <div className="pt-4 flex justify-end">
                    <button onClick={() => handleSave('Organisation details updated!')} className="px-6 py-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold shadow-lg transition">
                      Save Organisation
                    </button>
                  </div>
                </div>
              </div>
            )}

          </div>

        </div>

      </div>
    </div>
  );
};
