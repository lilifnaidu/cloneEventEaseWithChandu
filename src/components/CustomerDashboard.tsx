import React, { useState } from 'react';
import {
  Home,
  CalendarCheck,
  Heart,
  User,
  Star,
  MapPin,
  Bell,
  ChevronRight,
  BadgeCheck,
  Clock,
  IndianRupee,
  LogOut,
  CheckCircle2,
  XCircle,
  AlertCircle,
  Edit3,
  Bookmark,
  TrendingUp,
  Calendar,
  Phone,
  Mail,
  Menu,
  X,
} from 'lucide-react';
import {
  customerProfile,
  customerBookings,
  savedVendors,
  CustomerBooking,
} from '../data/dashboardData';

type Tab = 'overview' | 'bookings' | 'saved' | 'profile';

interface CustomerDashboardProps {
  onGoHome: () => void;
}

// ── Helpers ───────────────────────────────────────────────────────────────────
const statusConfig = {
  confirmed: { label: 'Confirmed', color: 'bg-green-100 text-green-700', icon: CheckCircle2, dot: 'bg-green-500' },
  pending:   { label: 'Pending',   color: 'bg-amber-100 text-amber-700', icon: AlertCircle, dot: 'bg-amber-400' },
  completed: { label: 'Completed', color: 'bg-purple-100 text-purple-700', icon: CheckCircle2, dot: 'bg-purple-500' },
  cancelled: { label: 'Cancelled', color: 'bg-red-100 text-red-600',   icon: XCircle,      dot: 'bg-red-400' },
};

const formatDate = (dateStr: string) => {
  const d = new Date(dateStr);
  return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
};

const daysUntil = (dateStr: string) => {
  const diff = new Date(dateStr).getTime() - Date.now();
  return Math.max(0, Math.ceil(diff / 86400000));
};

// ── Sub-components ────────────────────────────────────────────────────────────
const StatCard: React.FC<{ icon: React.ElementType; label: string; value: string; color: string; sub?: string }> = ({
  icon: Icon, label, value, color, sub
}) => (
  <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 flex items-center gap-4">
    <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${color}`}>
      <Icon className="w-6 h-6 text-white" />
    </div>
    <div>
      <p className="text-gray-500 text-xs font-medium">{label}</p>
      <p className="text-2xl font-bold text-gray-900">{value}</p>
      {sub && <p className="text-xs text-gray-400 mt-0.5">{sub}</p>}
    </div>
  </div>
);

const BookingCard: React.FC<{ booking: CustomerBooking }> = ({ booking }) => {
  const cfg = statusConfig[booking.status];
  const Icon = cfg.icon;
  const days = daysUntil(booking.eventDate);
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow">
      <div className="flex items-start gap-4 p-5">
        <img src={booking.vendorImage} alt={booking.vendorName}
          className="w-14 h-14 rounded-xl object-cover flex-shrink-0 shadow-sm" />
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2 mb-1 flex-wrap">
            <h3 className="font-bold text-gray-900 text-base">{booking.vendorName}</h3>
            <span className={`flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold ${cfg.color}`}>
              <Icon className="w-3.5 h-3.5" /> {cfg.label}
            </span>
          </div>
          <p className="text-sm text-gray-500 mb-2">{booking.service} · {booking.package}</p>
          <div className="flex flex-wrap gap-3 text-xs text-gray-500">
            <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5 text-purple-400" /> {formatDate(booking.eventDate)}</span>
            <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5 text-purple-400" /> {booking.location}</span>
            <span className="flex items-center gap-1 font-semibold text-purple-700"><IndianRupee className="w-3.5 h-3.5" /> {booking.amount}</span>
          </div>
        </div>
      </div>
      {(booking.status === 'confirmed' || booking.status === 'pending') && days > 0 && (
        <div className="border-t border-gray-50 px-5 py-3 bg-gradient-to-r from-purple-50 to-pink-50 flex items-center justify-between">
          <span className="text-xs text-gray-500 flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-purple-400" />
            {days === 1 ? 'Tomorrow!' : `${days} days away`}
          </span>
          <span className="text-xs text-gray-400">Booked on {formatDate(booking.bookedOn)}</span>
        </div>
      )}
    </div>
  );
};

// ── Overview Tab ──────────────────────────────────────────────────────────────
const OverviewTab: React.FC = () => {
  const upcoming = customerBookings.filter(b => b.status === 'confirmed' || b.status === 'pending');
  const nextEvent = upcoming.sort((a, b) => new Date(a.eventDate).getTime() - new Date(b.eventDate).getTime())[0];
  return (
    <div className="space-y-6">
      {/* Welcome */}
      <div className="bg-gradient-to-r from-purple-600 via-purple-500 to-pink-500 rounded-2xl p-6 text-white relative overflow-hidden">
        <div className="absolute -right-8 -top-8 w-40 h-40 bg-white/10 rounded-full" />
        <div className="absolute -right-4 -bottom-10 w-32 h-32 bg-white/10 rounded-full" />
        <div className="relative z-10">
          <p className="text-white/70 text-sm mb-1">Welcome back,</p>
          <h2 className="text-2xl font-bold mb-1">{customerProfile.name} 👋</h2>
          <p className="text-white/80 text-sm">Member since {customerProfile.memberSince}</p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard icon={CalendarCheck}  label="Upcoming Events"    value={String(customerProfile.upcomingEvents)} color="bg-purple-500" />
        <StatCard icon={CheckCircle2}   label="Completed Events"   value={String(customerProfile.completedEvents)} color="bg-green-500" />
        <StatCard icon={Heart}          label="Saved Vendors"      value={String(savedVendors.length)} color="bg-pink-500" />
        <StatCard icon={IndianRupee}    label="Total Spent"        value={customerProfile.totalSpent} color="bg-amber-500" sub="across all events" />
      </div>

      {/* Next event countdown */}
      {nextEvent && (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
          <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-purple-500" /> Upcoming Event Spotlight
          </h3>
          <div className="flex items-center gap-4">
            <img src={nextEvent.vendorImage} alt={nextEvent.vendorName}
              className="w-16 h-16 rounded-xl object-cover shadow-sm" />
            <div className="flex-1">
              <p className="font-bold text-gray-900">{nextEvent.eventType}</p>
              <p className="text-sm text-gray-500">{nextEvent.vendorName} · {nextEvent.package}</p>
              <p className="text-xs text-gray-400 mt-1 flex items-center gap-1">
                <MapPin className="w-3 h-3" /> {nextEvent.location}
              </p>
            </div>
            <div className="text-center bg-purple-50 rounded-2xl px-5 py-4">
              <p className="text-3xl font-black text-purple-700">{daysUntil(nextEvent.eventDate)}</p>
              <p className="text-xs text-purple-500 font-medium">Days to go</p>
            </div>
          </div>
        </div>
      )}

      {/* Recent Bookings Preview */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
        <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
          <CalendarCheck className="w-5 h-5 text-purple-500" /> Recent Bookings
        </h3>
        <div className="space-y-3">
          {customerBookings.slice(0, 3).map(b => (
            <div key={b.id} className="flex items-center gap-3 py-2 border-b border-gray-50 last:border-0">
              <img src={b.vendorImage} alt={b.vendorName} className="w-10 h-10 rounded-lg object-cover" />
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-gray-800 text-sm truncate">{b.vendorName}</p>
                <p className="text-xs text-gray-400">{b.eventType} · {formatDate(b.eventDate)}</p>
              </div>
              <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${statusConfig[b.status].color}`}>
                {statusConfig[b.status].label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// ── Bookings Tab ──────────────────────────────────────────────────────────────
const BookingsTab: React.FC = () => {
  const [filter, setFilter] = useState<'all' | 'confirmed' | 'pending' | 'completed'>('all');
  const filters = ['all', 'confirmed', 'pending', 'completed'] as const;
  const filtered = filter === 'all' ? customerBookings : customerBookings.filter(b => b.status === filter);
  return (
    <div className="space-y-4">
      <div className="flex gap-2 flex-wrap">
        {filters.map(f => (
          <button key={f} onClick={() => setFilter(f)}
            className={`px-4 py-1.5 rounded-full text-sm font-semibold capitalize transition-all ${
              filter === f ? 'bg-purple-600 text-white shadow-sm' : 'bg-white text-gray-600 border border-gray-200 hover:border-purple-400'
            }`}>
            {f === 'all' ? `All (${customerBookings.length})` : `${f.charAt(0).toUpperCase() + f.slice(1)} (${customerBookings.filter(b => b.status === f).length})`}
          </button>
        ))}
      </div>
      {filtered.length === 0 ? (
        <div className="text-center py-16 text-gray-400">
          <CalendarCheck className="w-12 h-12 mx-auto mb-3 opacity-30" />
          <p className="font-medium">No bookings in this category</p>
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map(b => <BookingCard key={b.id} booking={b} />)}
        </div>
      )}
    </div>
  );
};

// ── Saved Vendors Tab ─────────────────────────────────────────────────────────
const SavedTab: React.FC = () => (
  <div className="space-y-4">
    {savedVendors.map(v => (
      <div key={v.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow">
        <div className="relative h-32 overflow-hidden">
          <img src={v.coverImage} alt={v.name} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          <button className="absolute top-3 right-3 w-8 h-8 bg-red-500 rounded-full flex items-center justify-center">
            <Heart className="w-4 h-4 text-white fill-white" />
          </button>
        </div>
        <div className="p-4">
          <div className="flex items-start justify-between gap-2 mb-2">
            <div className="flex items-center gap-2">
              <img src={v.image} alt={v.name} className="w-10 h-10 rounded-full object-cover border-2 border-white shadow" />
              <div>
                <h3 className="font-bold text-gray-900 text-sm flex items-center gap-1">
                  {v.name}
                  {v.verified && <BadgeCheck className="w-4 h-4 text-purple-500" />}
                </h3>
                <p className="text-xs text-gray-500">{v.service}</p>
              </div>
            </div>
            <div className="flex items-center gap-1 bg-yellow-50 px-2 py-1 rounded-full">
              <Star className="w-3.5 h-3.5 text-yellow-400 fill-yellow-400" />
              <span className="text-xs font-bold text-gray-800">{v.rating}</span>
              <span className="text-xs text-gray-400">({v.reviewCount})</span>
            </div>
          </div>
          <div className="flex items-center justify-between">
            <div className="flex gap-3 text-xs text-gray-500">
              <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5 text-purple-400" /> {v.location}</span>
              <span className="font-semibold text-purple-700">{v.priceRange}</span>
            </div>
            <button className="px-4 py-1.5 bg-gradient-to-r from-purple-600 to-pink-600 text-white text-xs font-bold rounded-xl hover:from-purple-700 hover:to-pink-700 transition-all shadow">
              Book Now
            </button>
          </div>
        </div>
      </div>
    ))}
  </div>
);

// ── Profile Tab ───────────────────────────────────────────────────────────────
const ProfileTab: React.FC = () => {
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({
    name: customerProfile.name,
    email: customerProfile.email,
    phone: customerProfile.phone,
    city: customerProfile.city,
  });
  return (
    <div className="space-y-5">
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
        <div className="flex items-center gap-5 mb-6">
          <div className="relative">
            <img src={customerProfile.avatar} alt={customerProfile.name}
              className="w-20 h-20 rounded-full object-cover shadow-lg border-4 border-purple-100" />
            <button className="absolute -bottom-1 -right-1 w-7 h-7 bg-purple-600 rounded-full flex items-center justify-center shadow">
              <Edit3 className="w-3.5 h-3.5 text-white" />
            </button>
          </div>
          <div>
            <h2 className="text-xl font-bold text-gray-900">{customerProfile.name}</h2>
            <p className="text-gray-500 text-sm">Customer · Member since {customerProfile.memberSince}</p>
          </div>
          <button onClick={() => setEditing(!editing)}
            className="ml-auto px-4 py-2 border border-purple-200 text-purple-600 rounded-xl text-sm font-semibold hover:bg-purple-50 transition-colors flex items-center gap-2">
            <Edit3 className="w-4 h-4" /> {editing ? 'Cancel' : 'Edit Profile'}
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[
            { icon: User,  label: 'Full Name',   field: 'name',  value: form.name },
            { icon: Mail,  label: 'Email',        field: 'email', value: form.email },
            { icon: Phone, label: 'Phone',        field: 'phone', value: form.phone },
            { icon: MapPin,label: 'City',         field: 'city',  value: form.city },
          ].map(({ icon: Icon, label, field, value }) => (
            <div key={field}>
              <label className="text-xs font-semibold text-gray-500 flex items-center gap-1.5 mb-1.5">
                <Icon className="w-3.5 h-3.5 text-purple-400" /> {label}
              </label>
              {editing ? (
                <input
                  value={value}
                  onChange={e => setForm(f => ({ ...f, [field]: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-purple-400"
                />
              ) : (
                <p className="text-gray-800 font-medium text-sm px-3 py-2 bg-gray-50 rounded-xl">{value}</p>
              )}
            </div>
          ))}
        </div>

        {editing && (
          <button onClick={() => setEditing(false)}
            className="mt-5 w-full py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold rounded-xl hover:from-purple-700 hover:to-pink-700 transition-all">
            Save Changes
          </button>
        )}
      </div>

      {/* Stats summary */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
        <h3 className="font-bold text-gray-900 mb-4">Account Summary</h3>
        <div className="grid grid-cols-3 gap-4 text-center">
          {[
            { label: 'Bookings', value: customerBookings.length },
            { label: 'Completed', value: customerProfile.completedEvents },
            { label: 'Saved', value: savedVendors.length },
          ].map(s => (
            <div key={s.label} className="bg-purple-50 rounded-xl p-4">
              <p className="text-2xl font-black text-purple-700">{s.value}</p>
              <p className="text-xs text-gray-500 mt-0.5">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// ── Main Dashboard ────────────────────────────────────────────────────────────
const CustomerDashboard: React.FC<CustomerDashboardProps> = ({ onGoHome }) => {
  const [activeTab, setActiveTab] = useState<Tab>('overview');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const navItems: { key: Tab; icon: React.ElementType; label: string }[] = [
    { key: 'overview', icon: Home,         label: 'Overview' },
    { key: 'bookings', icon: CalendarCheck, label: 'My Bookings' },
    { key: 'saved',    icon: Heart,         label: 'Saved Vendors' },
    { key: 'profile',  icon: User,          label: 'My Profile' },
  ];

  const tabContent = {
    overview: <OverviewTab />,
    bookings: <BookingsTab />,
    saved:    <SavedTab />,
    profile:  <ProfileTab />,
  };

  const Sidebar = () => (
    <div className="flex flex-col h-full">
      {/* Brand */}
      <div className="p-6 border-b border-purple-700/30">
        <button onClick={onGoHome} className="text-2xl font-black text-white mb-5 block hover:opacity-80 transition-opacity">
          EventEase
        </button>
        <div className="flex items-center gap-3">
          <img src={customerProfile.avatar} alt={customerProfile.name}
            className="w-11 h-11 rounded-full object-cover border-2 border-purple-400" />
          <div>
            <p className="text-white font-bold text-sm">{customerProfile.name}</p>
            <p className="text-purple-300 text-xs">Customer Account</p>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 p-4 space-y-1">
        {navItems.map(({ key, icon: Icon, label }) => (
          <button key={key} onClick={() => { setActiveTab(key); setSidebarOpen(false); }}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all ${
              activeTab === key
                ? 'bg-white text-purple-700 shadow-sm'
                : 'text-purple-100 hover:bg-purple-700/50 hover:text-white'
            }`}>
            <Icon className="w-5 h-5" />
            {label}
            {activeTab === key && <ChevronRight className="w-4 h-4 ml-auto" />}
          </button>
        ))}
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-purple-700/30">
        <button onClick={onGoHome}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-purple-200 hover:bg-purple-700/40 hover:text-white transition-all text-sm font-semibold">
          <LogOut className="w-5 h-5" />
          Back to Home
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex flex-col w-64 bg-gradient-to-b from-purple-800 via-purple-700 to-purple-800 fixed inset-y-0 left-0 z-40 shadow-2xl">
        <Sidebar />
      </aside>

      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div className="absolute inset-0 bg-black/50" onClick={() => setSidebarOpen(false)} />
          <aside className="relative w-72 bg-gradient-to-b from-purple-800 via-purple-700 to-purple-800 shadow-2xl overflow-y-auto">
            <button onClick={() => setSidebarOpen(false)}
              className="absolute top-4 right-4 w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center text-white z-10">
              <X className="w-4 h-4" />
            </button>
            <Sidebar />
          </aside>
        </div>
      )}

      {/* Main content */}
      <div className="flex-1 lg:ml-64 flex flex-col min-h-screen">
        {/* Top bar */}
        <header className="bg-white border-b border-gray-100 shadow-sm sticky top-0 z-30">
          <div className="flex items-center justify-between px-4 sm:px-6 py-4">
            <div className="flex items-center gap-3">
              <button onClick={() => setSidebarOpen(true)} className="lg:hidden w-9 h-9 flex items-center justify-center rounded-xl bg-gray-100">
                <Menu className="w-5 h-5 text-gray-600" />
              </button>
              <div>
                <h1 className="font-bold text-gray-900 text-lg">
                  {navItems.find(n => n.key === activeTab)?.label}
                </h1>
                <p className="text-xs text-gray-400 hidden sm:block">Customer Dashboard · EventEase</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <button className="relative w-9 h-9 flex items-center justify-center rounded-xl bg-gray-100 hover:bg-gray-200 transition-colors">
                <Bell className="w-5 h-5 text-gray-600" />
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full text-white text-[9px] flex items-center justify-center font-bold">2</span>
              </button>
              <img src={customerProfile.avatar} alt="avatar" className="w-9 h-9 rounded-full object-cover border-2 border-purple-200" />
            </div>
          </div>

          {/* Mobile tab strip */}
          <div className="lg:hidden flex overflow-x-auto border-t border-gray-100 scrollbar-hide">
            {navItems.map(({ key, icon: Icon, label }) => (
              <button key={key} onClick={() => setActiveTab(key)}
                className={`flex-shrink-0 flex items-center gap-1.5 px-4 py-3 text-xs font-semibold border-b-2 transition-all ${
                  activeTab === key ? 'border-purple-600 text-purple-700' : 'border-transparent text-gray-500'
                }`}>
                <Icon className="w-4 h-4" /> {label}
              </button>
            ))}
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 p-4 sm:p-6">
          <div className="max-w-3xl mx-auto">
            {tabContent[activeTab]}
          </div>
        </main>
      </div>
    </div>
  );
};

export default CustomerDashboard;
