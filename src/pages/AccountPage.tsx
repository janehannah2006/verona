import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import {
  Heart,
  LayoutDashboard,
  LogOut,
  MapPin,
  Package,
  Plus,
  Settings,
  ShoppingBag,
  Trash2,
  User,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatINR } from '../data/seedData';
import { SafeImage } from '../components/BotanicalAccent';

type AccountTab = 'profile' | 'orders' | 'wishlist' | 'addresses' | 'settings';

export function AccountPage() {
  const {
    user,
    signIn,
    updateProfile,
    signOut,
    orders,
    products,
    wishlist,
    toggleWishlist,
    addToCart,
    setCartDrawerOpen,
    addresses,
    addAddress,
    deleteAddress,
    setDefaultAddress,
    showToast,
  } = useStore();

  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const initialTab = (searchParams.get('tab') as AccountTab) || 'profile';
  const [activeTab, setActiveTab] = useState<AccountTab>(initialTab);

  // Profile form
  const [nameInput, setNameInput] = useState(user?.name || '');
  const [emailInput, setEmailInput] = useState(user?.email || '');
  const [phoneInput, setPhoneInput] = useState(user?.phone || '');

  // New Address modal
  const [showAddrForm, setShowAddrForm] = useState(false);
  const [addrLabel, setAddrLabel] = useState('Home');
  const [addrStreet, setAddrStreet] = useState('');
  const [addrCity, setAddrCity] = useState('');
  const [addrState, setAddrState] = useState('');
  const [addrPin, setAddrPin] = useState('');

  useEffect(() => {
    const t = searchParams.get('tab') as AccountTab | null;
    if (t) setActiveTab(t);
  }, [searchParams]);

  useEffect(() => {
    if (user) {
      setNameInput(user.name);
      setEmailInput(user.email);
      setPhoneInput(user.phone);
    }
  }, [user]);

  const switchTab = (tab: AccountTab) => {
    setActiveTab(tab);
    setSearchParams({ tab });
  };

  if (!user) {
    return (
      <div className="mx-auto max-w-lg px-4 py-16 text-center">
        <div className="rounded-2xl border border-[#E8E4E0] bg-[#FFFCF9] p-8 space-y-4">
          <h1 className="font-serif text-3xl font-semibold text-[#292725]">Sign in to My Account</h1>
          <p className="text-sm text-[#6E6A67]">
            Access your profile, track orders, and manage saved addresses.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
            <button
              type="button"
              onClick={() => signIn('meera@example.com', 'Meera K', 'customer')}
              className="rounded-lg bg-[#F49A78] px-6 py-3 text-sm font-semibold text-white hover:bg-[#EA8762]"
            >
              Continue as Meera K
            </button>
            <Link
              to="/login"
              className="rounded-lg border border-[#E8E4E0] px-6 py-3 text-sm font-semibold text-[#292725] hover:bg-[#F4F3F1]"
            >
              Go to Sign In
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const savedWishlistProducts = products.filter((p) => wishlist.includes(p.id));

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({
      name: nameInput.trim() || user.name,
      email: emailInput.trim() || user.email,
      phone: phoneInput.trim() || user.phone,
    });
  };

  const handleAddAddress = (e: React.FormEvent) => {
    e.preventDefault();
    if (!addrStreet.trim() || !addrCity.trim() || !/^\d{6}$/.test(addrPin.trim())) {
      showToast('Invalid address', 'Complete street, city, and a 6-digit PIN code.', 'error');
      return;
    }
    addAddress({
      label: addrLabel || 'Other',
      fullName: user.name,
      phone: user.phone,
      street: addrStreet.trim(),
      city: addrCity.trim(),
      state: addrState.trim() || 'Tamil Nadu',
      pinCode: addrPin.trim(),
      isDefault: addresses.length === 0,
    });
    setAddrStreet('');
    setAddrCity('');
    setAddrState('');
    setAddrPin('');
    setShowAddrForm(false);
  };

  const SIDEBAR_ITEMS: { id: AccountTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'orders', label: 'My Orders', icon: Package },
    { id: 'wishlist', label: 'Wishlist', icon: Heart },
    { id: 'addresses', label: 'Addresses', icon: MapPin },
    { id: 'settings', label: 'Account Settings', icon: Settings },
  ];

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
        {/* Sidebar */}
        <aside className="md:col-span-4 lg:col-span-3 rounded-2xl border border-[#E8E4E0] bg-[#FFFCF9] p-5 space-y-5">
          <div className="flex items-center gap-3 pb-4 border-b border-[#E8E4E0]">
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#F49A78] font-serif text-lg font-semibold text-white">
              {user.name.charAt(0).toUpperCase()}
            </div>
            <div className="min-w-0">
              <p className="text-sm font-semibold text-[#292725] truncate">My Account</p>
              <p className="text-xs text-[#6E6A67] truncate">{user.name}</p>
            </div>
          </div>

          <nav className="space-y-1">
            {SIDEBAR_ITEMS.map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => switchTab(item.id)}
                  className={`flex w-full items-center gap-3 rounded-lg px-3.5 py-2.5 text-sm font-medium transition-colors ${
                    active
                      ? 'bg-[#FCE1D5] text-[#292725] font-semibold'
                      : 'text-[#5C5855] hover:bg-[#F4F3F1] hover:text-[#292725]'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span>{item.label}</span>
                </button>
              );
            })}

            <Link
              to="/admin"
              className="flex w-full items-center gap-3 rounded-lg px-3.5 py-2.5 text-sm font-medium text-[#C9623D] hover:bg-[#FCE1D5]/50 transition-colors"
            >
              <LayoutDashboard className="h-4 w-4" />
              <span>Admin Dashboard</span>
            </Link>

            <button
              type="button"
              onClick={() => {
                signOut();
                navigate('/');
              }}
              className="flex w-full items-center gap-3 rounded-lg px-3.5 py-2.5 text-sm font-medium text-[#B43C2E] hover:bg-[#FDF3F1] transition-colors"
            >
              <LogOut className="h-4 w-4" />
              <span>Logout</span>
            </button>
          </nav>
        </aside>

        {/* Main Panel */}
        <section className="md:col-span-8 lg:col-span-9 rounded-2xl border border-[#E8E4E0] bg-[#FFFCF9] p-6 sm:p-8">
          {/* PROFILE TAB */}
          {activeTab === 'profile' && (
            <div className="space-y-6">
              <div>
                <h1 className="font-serif text-3xl font-semibold text-[#292725]">Profile</h1>
                <p className="mt-1 text-xs text-[#6E6A67]">
                  Manage your personal profile details and contact information.
                </p>
              </div>

              <form onSubmit={handleSaveProfile} className="space-y-4 max-w-xl">
                <div>
                  <label className="block text-xs font-semibold text-[#292725] mb-1.5">Full Name</label>
                  <input
                    type="text"
                    value={nameInput}
                    onChange={(e) => setNameInput(e.target.value)}
                    className="w-full rounded-lg border border-[#E8E4E0] bg-[#F4F3F1] px-4 py-2.5 text-sm text-[#292725] focus:border-[#F49A78] focus:bg-[#FFFCF9] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#292725] mb-1.5">Email Address</label>
                  <input
                    type="email"
                    value={emailInput}
                    onChange={(e) => setEmailInput(e.target.value)}
                    className="w-full rounded-lg border border-[#E8E4E0] bg-[#F4F3F1] px-4 py-2.5 text-sm text-[#292725] focus:border-[#F49A78] focus:bg-[#FFFCF9] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#292725] mb-1.5">Phone Number</label>
                  <input
                    type="tel"
                    value={phoneInput}
                    onChange={(e) => setPhoneInput(e.target.value)}
                    className="w-full rounded-lg border border-[#E8E4E0] bg-[#F4F3F1] px-4 py-2.5 text-sm text-[#292725] focus:border-[#F49A78] focus:bg-[#FFFCF9] focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full sm:w-auto rounded-lg bg-[#F49A78] px-8 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#EA8762]"
                >
                  Update Profile
                </button>
              </form>
            </div>
          )}

          {/* ORDERS TAB */}
          {activeTab === 'orders' && (
            <div className="space-y-6">
              <div>
                <h1 className="font-serif text-3xl font-semibold text-[#292725]">My Orders</h1>
                <p className="mt-1 text-xs text-[#6E6A67]">
                  Track your recent Veloura orders and view delivery details.
                </p>
              </div>

              <div className="space-y-4">
                {orders.map((order) => (
                  <div
                    key={order.id}
                    className="rounded-xl border border-[#E8E4E0] bg-[#F4F3F1]/50 p-5 space-y-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E8E4E0] pb-3">
                      <div>
                        <p className="font-mono text-sm font-semibold text-[#292725]">
                          Order #{order.id}
                        </p>
                        <p className="text-xs text-[#6E6A67]">
                          Placed {new Date(order.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                        </p>
                      </div>
                      <div className="flex items-center gap-3">
                        <span
                          className={`rounded-md px-2.5 py-1 text-xs font-semibold ${
                            order.status === 'Delivered'
                              ? 'bg-[#E5F2E8] text-[#2E6F40]'
                              : order.status === 'Shipped'
                                ? 'bg-[#FCE1D5] text-[#292725]'
                                : order.status === 'Cancelled'
                                  ? 'bg-[#FDF3F1] text-[#B43C2E]'
                                  : 'bg-[#E9E7E5] text-[#292725]'
                          }`}
                        >
                          {order.status}
                        </span>
                        <span className="text-sm font-bold text-[#292725] tabular-nums">
                          {formatINR(order.total)}
                        </span>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {order.items.map((item, i) => (
                        <div key={i} className="flex items-center gap-3">
                          <SafeImage
                            src={item.image}
                            alt={item.name}
                            className="h-14 w-12 rounded-lg object-cover object-top bg-[#FFFCF9] border border-[#E8E4E0]"
                          />
                          <div className="min-w-0">
                            <p className="text-xs font-semibold text-[#292725] truncate">{item.name}</p>
                            <p className="text-[11px] text-[#6E6A67]">
                              Size: {item.size} · {item.colorName} × {item.quantity}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* WISHLIST TAB */}
          {activeTab === 'wishlist' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h1 className="font-serif text-3xl font-semibold text-[#292725]">Saved Wishlist</h1>
                <Link to="/wishlist" className="text-xs font-semibold text-[#C9623D] hover:underline">
                  Open Full Wishlist →
                </Link>
              </div>
              {savedWishlistProducts.length === 0 ? (
                <p className="text-sm text-[#6E6A67]">No saved items yet.</p>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {savedWishlistProducts.map((p) => (
                    <div
                      key={p.id}
                      className="flex items-center gap-4 rounded-xl border border-[#E8E4E0] p-3"
                    >
                      <SafeImage
                        src={p.image}
                        alt={p.name}
                        className="h-20 w-16 rounded-lg object-cover object-top shrink-0"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-semibold text-[#292725] truncate">{p.name}</p>
                        <p className="text-xs font-bold text-[#292725] tabular-nums mt-0.5">
                          {formatINR(p.price)}
                        </p>
                        <div className="mt-2 flex gap-2">
                          <button
                            type="button"
                            onClick={() => {
                              const ok = addToCart(p, p.sizes[0], p.colors[0], 1);
                              if (ok) {
                                toggleWishlist(p.id);
                                setCartDrawerOpen(true);
                              }
                            }}
                            className="inline-flex items-center gap-1 rounded-md bg-[#F49A78] px-2.5 py-1 text-[11px] font-semibold text-white"
                          >
                            <ShoppingBag className="h-3 w-3" />
                            Move to Bag
                          </button>
                          <button
                            type="button"
                            onClick={() => toggleWishlist(p.id)}
                            className="text-[11px] text-[#6E6A67] hover:text-[#B43C2E]"
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* ADDRESSES TAB */}
          {activeTab === 'addresses' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h1 className="font-serif text-3xl font-semibold text-[#292725]">Saved Addresses</h1>
                <button
                  type="button"
                  onClick={() => setShowAddrForm((v) => !v)}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#F49A78] px-4 py-2 text-xs font-semibold text-white hover:bg-[#EA8762]"
                >
                  <Plus className="h-3.5 w-3.5" />
                  <span>Add Address</span>
                </button>
              </div>

              {showAddrForm && (
                <form
                  onSubmit={handleAddAddress}
                  className="rounded-xl border border-[#E8E4E0] bg-[#F4F3F1]/70 p-4 space-y-3"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      type="text"
                      value={addrLabel}
                      onChange={(e) => setAddrLabel(e.target.value)}
                      placeholder="Label (Home, Office)"
                      className="rounded-lg border border-[#E8E4E0] bg-[#FFFCF9] px-3 py-2 text-xs"
                    />
                    <input
                      type="text"
                      value={addrPin}
                      maxLength={6}
                      onChange={(e) => setAddrPin(e.target.value)}
                      placeholder="6-Digit PIN Code"
                      className="rounded-lg border border-[#E8E4E0] bg-[#FFFCF9] px-3 py-2 text-xs"
                    />
                    <input
                      type="text"
                      value={addrStreet}
                      onChange={(e) => setAddrStreet(e.target.value)}
                      placeholder="Street Address"
                      className="sm:col-span-2 rounded-lg border border-[#E8E4E0] bg-[#FFFCF9] px-3 py-2 text-xs"
                    />
                    <input
                      type="text"
                      value={addrCity}
                      onChange={(e) => setAddrCity(e.target.value)}
                      placeholder="City"
                      className="rounded-lg border border-[#E8E4E0] bg-[#FFFCF9] px-3 py-2 text-xs"
                    />
                    <input
                      type="text"
                      value={addrState}
                      onChange={(e) => setAddrState(e.target.value)}
                      placeholder="State"
                      className="rounded-lg border border-[#E8E4E0] bg-[#FFFCF9] px-3 py-2 text-xs"
                    />
                  </div>
                  <button
                    type="submit"
                    className="rounded-lg bg-[#292725] px-4 py-2 text-xs font-semibold text-white"
                  >
                    Save Address
                  </button>
                </form>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {addresses.map((addr) => (
                  <div
                    key={addr.id}
                    className={`rounded-xl border p-4 space-y-2 ${
                      addr.isDefault ? 'border-[#F49A78] bg-[#FCE1D5]/25' : 'border-[#E8E4E0]'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold uppercase tracking-wider text-[#292725]">
                        {addr.label} {addr.isDefault ? '· Default' : ''}
                      </span>
                      <button
                        type="button"
                        onClick={() => deleteAddress(addr.id)}
                        aria-label="Delete address"
                        className="text-[#85817E] hover:text-[#B43C2E]"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                    <p className="text-xs text-[#5C5855]">
                      {addr.street}, {addr.city}, {addr.state} – {addr.pinCode}
                    </p>
                    {!addr.isDefault && (
                      <button
                        type="button"
                        onClick={() => setDefaultAddress(addr.id)}
                        className="text-xs font-semibold text-[#C9623D] hover:underline"
                      >
                        Set as Default
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* SETTINGS TAB */}
          {activeTab === 'settings' && (
            <div className="space-y-6 max-w-lg">
              <div>
                <h1 className="font-serif text-3xl font-semibold text-[#292725]">Account Settings</h1>
                <p className="mt-1 text-xs text-[#6E6A67]">
                  Control your order and newsletter notification preferences.
                </p>
              </div>

              <div className="space-y-3">
                <label className="flex items-center justify-between rounded-xl border border-[#E8E4E0] p-4 cursor-pointer">
                  <div>
                    <p className="text-sm font-semibold text-[#292725]">Order Status Updates</p>
                    <p className="text-xs text-[#6E6A67]">Shipping &amp; delivery notifications</p>
                  </div>
                  <input
                    type="checkbox"
                    checked={user.preferences.orderUpdates}
                    onChange={(e) =>
                      updateProfile({
                        preferences: { ...user.preferences, orderUpdates: e.target.checked },
                      })
                    }
                    className="h-4 w-4 accent-[#F49A78]"
                  />
                </label>

                <label className="flex items-center justify-between rounded-xl border border-[#E8E4E0] p-4 cursor-pointer">
                  <div>
                    <p className="text-sm font-semibold text-[#292725]">Seasonal Lookbooks</p>
                    <p className="text-xs text-[#6E6A67]">Early access to new Veloura capsules</p>
                  </div>
                  <input
                    type="checkbox"
                    checked={user.preferences.newsletter}
                    onChange={(e) =>
                      updateProfile({
                        preferences: { ...user.preferences, newsletter: e.target.checked },
                      })
                    }
                    className="h-4 w-4 accent-[#F49A78]"
                  />
                </label>
              </div>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
