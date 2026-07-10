import React, { useState } from 'react';
import {
  Home,
  CalendarCheck,
  Image,
  Package,
  BarChart3,
  Star,
  TrendingUp,
  TrendingDown,
  Bell,
  ChevronRight,
  BadgeCheck,
  CheckCircle2,
  XCircle,
  AlertCircle,
  LogOut,
  MapPin,
  IndianRupee,
  Users,
  Eye,
  MessageCircle,
  Menu,
  X,
  Clock,
  Check,
  Flame,
  Edit3,
  Plus,
} from 'lucide-react';
import {
  vendorStats,
  vendorBookingRequests,
  monthlyData,
  serviceBreakdown,
  vendorNotifications,
  VendorBookingRequest,
} from '../data/dashboardData';
import { vendorsByService } from '../data/vendorData';

type Tab = 'overview' | 'bookings' | 'portfolio' | 'packages' | 'analytics';

interface VendorDashboardProps {
  onGoHome: () => void;
}

// ── Pick the first vendor for demo purposes ───────────────────────────────────
const demoVendor = vendorsByService['Photography & Videography'][0];

// ── Helpers ───────────────────────────────────────────────────────────────────
const statusConfig = {
  new:       { label: 'New Request', color: 'bg-blue-100 text-blue-700',   dot: 'bg-blue-500'   },
  confirmed: { label: 'Confirmed',   color: 'bg-green-100 text-green-700', dot: 'bg-green-500'  },
  completed: { label: 'Completed',   color: 'bg-purple-100 text-purple-700', dot: 'bg-purple-500' },
  declined:  { label: 'Declined',    color: 'bg-red-100 text-red-600',     dot: 'bg-red-400'    },
};

const formatDate = (d: string) =>
  new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });

const formatRupee = (n: number) =>
  '₹' + (n >= 100000 ? (n / 100000).toFixed(1) + 'L' : (n / 1000).toFixed(0) + 'K');

// ── KPI Card ──────────────────────────────────────────────────────────────────
const KpiCard: React.FC<{
  icon: React.ElementType;
  label: string;
  value: string;
  change: number;
  color: string;
  sub?: string;
}> = ({ icon: Icon, label, value, change, color, sub }) => (
  <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
    <div className="flex items-start justify-between mb-3">
      <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${color}`}>
        <Icon className="w-5 h-5 text-white" />
      </div>
      <span className={`flex items-center gap-0.5 text-xs font-semibold px-2 py-0.5 rounded-full ${
        change >= 0 ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'
      }`}>
        {change >= 0 ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
        {Math.abs(change)}%
      </span>
    </div>
    <p className="text-2xl font-black text-gray-900">{value}</p>
    <p className="text-gray-500 text-xs font-medium mt-0.5">{label}</p>
    {sub && <p className="text-gray-400 text-xs mt-1">{sub}</p>}
  </div>
);

// ── Booking Request Card ──────────────────────────────────────────────────────
const BookingRequestCard: React.FC<{ req: VendorBookingRequest }> = ({ req }) => {
  const [status, setStatus] = useState(req.status);
  const cfg = statusConfig[status];
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
      <div className="p-5">
        <div className="flex items-start gap-4">
          <img src={req.customerAvatar} alt={req.customerName}
            className="w-12 h-12 rounded-full object-cover flex-shrink-0 border-2 border-purple-100" />
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between gap-2 flex-wrap mb-1">
              <h3 className="font-bold text-gray-900">{req.customerName}</h3>
              <span className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold ${cfg.color}`}>
                <span className={`w-1.5 h-1.5 rounded-full ${cfg.dot}`} />
                {cfg.label}
              </span>
            </div>
            <p className="text-sm text-gray-500 mb-2">{req.eventType} · {req.packageName}</p>
            <div className="flex flex-wrap gap-3 text-xs text-gray-500">
              <span className="flex items-center gap-1"><CalendarCheck className="w-3.5 h-3.5 text-purple-400" /> {formatDate(req.eventDate)}</span>
              <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5 text-purple-400" /> {req.location}</span>
              <span className="flex items-center gap-1 font-bold text-purple-700"><IndianRupee className="w-3.5 h-3.5" /> {req.amount}</span>
            </div>
            {req.message && (
              <p className="mt-2 text-xs text-gray-500 bg-gray-50 rounded-lg p-2 italic">"{req.message}"</p>
            )}
          </div>
        </div>
      </div>

      {status === 'new' && (
        <div className="border-t border-gray-100 px-5 py-3 flex gap-3">
          <button
            onClick={() => setStatus('confirmed')}
            className="flex-1 py-2 bg-gradient-to-r from-green-500 to-emerald-500 text-white text-sm font-bold rounded-xl hover:from-green-600 hover:to-emerald-600 transition-all flex items-center justify-center gap-2 shadow">
            <CheckCircle2 className="w-4 h-4" /> Accept
          </button>
          <button
            onClick={() => setStatus('declined')}
            className="flex-1 py-2 border border-red-200 text-red-600 text-sm font-bold rounded-xl hover:bg-red-50 transition-colors flex items-center justify-center gap-2">
            <XCircle className="w-4 h-4" /> Decline
          </button>
          <button className="w-10 flex items-center justify-center border border-gray-200 text-gray-500 rounded-xl hover:bg-gray-50 transition-colors">
            <MessageCircle className="w-4 h-4" />
          </button>
        </div>
      )}
      {status === 'confirmed' && (
        <div className="border-t border-gray-100 px-5 py-3 bg-green-50">
          <p className="text-xs text-green-700 font-semibold flex items-center gap-1.5">
            <CheckCircle2 className="w-3.5 h-3.5" /> Accepted — Customer has been notified
          </p>
        </div>
      )}
      {status === 'declined' && (
        <div className="border-t border-gray-100 px-5 py-3 bg-red-50">
          <p className="text-xs text-red-600 font-semibold flex items-center gap-1.5">
            <XCircle className="w-3.5 h-3.5" /> Declined
          </p>
        </div>
      )}
    </div>
  );
};

// ── Bar Chart (SVG) ───────────────────────────────────────────────────────────
const BookingBarChart: React.FC = () => {
  const max = Math.max(...monthlyData.map(d => d.bookings));
  const h = 120;
  return (
    <div>
      <div className="flex items-end gap-2 h-32">
        {monthlyData.map((d, i) => {
          const pct = d.bookings / max;
          const barH = Math.round(pct * h);
          const isLast = i === monthlyData.length - 1;
          return (
            <div key={d.month} className="flex-1 flex flex-col items-center gap-1 group relative">
              <div className="absolute -top-7 left-1/2 -translate-x-1/2 bg-gray-900 text-white text-xs px-2 py-0.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
                {d.bookings} bookings
              </div>
              <div
                className={`w-full rounded-t-lg transition-all duration-500 ${isLast ? 'bg-gradient-to-t from-purple-600 to-pink-500' : 'bg-purple-200 group-hover:bg-purple-400'}`}
                style={{ height: barH }}
              />
            </div>
          );
        })}
      </div>
      <div className="flex gap-2 mt-2">
        {monthlyData.map(d => (
          <div key={d.month} className="flex-1 text-center text-xs text-gray-400 font-medium">{d.month}</div>
        ))}
      </div>
    </div>
  );
};

// ── Donut Chart (SVG) ─────────────────────────────────────────────────────────
const DonutChart: React.FC = () => {
  const r = 55, cx = 70, cy = 70;
  const circumference = 2 * Math.PI * r;
  let cumulative = 0;
  return (
    <div className="flex items-center gap-6 flex-wrap">
      <svg width="140" height="140" className="flex-shrink-0">
        <circle cx={cx} cy={cy} r={r} fill="none" stroke="#f3f4f6" strokeWidth="20" />
        {serviceBreakdown.map(seg => {
          const dash = (seg.value / 100) * circumference;
          const offset = circumference - cumulative * circumference / 100;
          cumulative += seg.value;
          return (
            <circle key={seg.label} cx={cx} cy={cy} r={r}
              fill="none" stroke={seg.color} strokeWidth="20"
              strokeDasharray={`${dash} ${circumference - dash}`}
              strokeDashoffset={offset}
              transform={`rotate(-90 ${cx} ${cy})`}
              style={{ transition: 'stroke-dasharray 0.6s ease' }}
            />
          );
        })}
        <text x={cx} y={cy + 5} textAnchor="middle" fontSize="14" fontWeight="bold" fill="#111">
          {vendorStats.bookingsThisMonth}
        </text>
        <text x={cx} y={cy + 20} textAnchor="middle" fontSize="9" fill="#9ca3af">
          bookings
        </text>
      </svg>
      <div className="space-y-2">
        {serviceBreakdown.map(seg => (
          <div key={seg.label} className="flex items-center gap-2 text-sm">
            <span className="w-3 h-3 rounded-full flex-shrink-0" style={{ background: seg.color }} />
            <span className="text-gray-600">{seg.label}</span>
            <span className="font-bold text-gray-900 ml-auto">{seg.value}%</span>
          </div>
        ))}
      </div>
    </div>
  );
};

// ── Overview Tab ──────────────────────────────────────────────────────────────
const OverviewTab: React.FC = () => {
  const newRequests = vendorBookingRequests.filter(r => r.status === 'new');
  return (
    <div className="space-y-6">
      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <KpiCard icon={IndianRupee} label="Total Revenue"        value={vendorStats.totalRevenue}          change={vendorStats.revenueChange}   color="bg-purple-600" />
        <KpiCard icon={CalendarCheck} label="Bookings This Month" value={String(vendorStats.bookingsThisMonth)} change={vendorStats.bookingsChange} color="bg-green-500" />
        <KpiCard icon={Eye}           label="Profile Views"       value={vendorStats.profileViews.toLocaleString()} change={vendorStats.viewsChange} color="bg-blue-500" />
        <KpiCard icon={Star}          label="Avg Rating"          value={`${vendorStats.avgRating} ★`}      change={2} color="bg-amber-500" sub={`${vendorStats.totalReviews} reviews`} />
      </div>

      {/* New requests alert */}
      {newRequests.length > 0 && (
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-5 text-white flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <AlertCircle className="w-8 h-8 flex-shrink-0 animate-pulse" />
            <div>
              <p className="font-bold text-lg">{newRequests.length} New Booking {newRequests.length === 1 ? 'Request' : 'Requests'}</p>
              <p className="text-white/80 text-sm">Respond within 24 hours to maintain your response rate</p>
            </div>
          </div>
          <ChevronRight className="w-6 h-6 flex-shrink-0" />
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Bookings chart */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
          <h3 className="font-bold text-gray-900 mb-1 flex items-center gap-2">
            <BarChart3 className="w-5 h-5 text-purple-500" /> Bookings Trend
          </h3>
          <p className="text-xs text-gray-400 mb-4">Last 7 months</p>
          <BookingBarChart />
        </div>

        {/* Performance */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
          <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-purple-500" /> Performance
          </h3>
          <div className="space-y-4">
            {[
              { label: 'Response Rate', value: vendorStats.responseRate, color: '#9333ea' },
              { label: 'Repeat Customers', value: vendorStats.repeatCustomers, color: '#ec4899' },
              { label: 'Profile Completeness', value: 92, color: '#f59e0b' },
            ].map(m => (
              <div key={m.label}>
                <div className="flex justify-between text-sm mb-1.5">
                  <span className="text-gray-600 font-medium">{m.label}</span>
                  <span className="font-bold text-gray-900">{m.value}%</span>
                </div>
                <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                  <div className="h-full rounded-full transition-all duration-700" style={{ width: `${m.value}%`, background: m.color }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent activity */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
        <h3 className="font-bold text-gray-900 mb-4">Recent Notifications</h3>
        <div className="space-y-3">
          {vendorNotifications.map(n => (
            <div key={n.id} className={`flex items-start gap-3 p-3 rounded-xl transition-colors ${n.read ? 'bg-gray-50' : 'bg-purple-50'}`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                n.type === 'booking' ? 'bg-purple-100 text-purple-600' :
                n.type === 'review'  ? 'bg-yellow-100 text-yellow-600' :
                'bg-green-100 text-green-600'
              }`}>
                {n.type === 'booking' ? <CalendarCheck className="w-4 h-4" /> :
                 n.type === 'review'  ? <Star className="w-4 h-4" /> :
                 <IndianRupee className="w-4 h-4" />}
              </div>
              <div className="flex-1 min-w-0">
                <p className={`text-sm ${n.read ? 'text-gray-600' : 'text-gray-900 font-semibold'}`}>{n.text}</p>
                <p className="text-xs text-gray-400 mt-0.5">{n.time}</p>
              </div>
              {!n.read && <span className="w-2 h-2 bg-purple-500 rounded-full mt-1.5 flex-shrink-0" />}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// ── Bookings Tab ──────────────────────────────────────────────────────────────
const BookingsTab: React.FC = () => {
  const [filter, setFilter] = useState<'all' | 'new' | 'confirmed' | 'completed'>('all');
  const filters = ['all', 'new', 'confirmed', 'completed'] as const;
  const filtered = filter === 'all' ? vendorBookingRequests : vendorBookingRequests.filter(r => r.status === filter);
  return (
    <div className="space-y-4">
      <div className="flex gap-2 flex-wrap">
        {filters.map(f => (
          <button key={f} onClick={() => setFilter(f)}
            className={`px-4 py-1.5 rounded-full text-sm font-semibold capitalize transition-all ${
              filter === f ? 'bg-purple-600 text-white shadow-sm' : 'bg-white text-gray-600 border border-gray-200 hover:border-purple-400'
            }`}>
            {f === 'all' ? `All (${vendorBookingRequests.length})` :
              `${f.charAt(0).toUpperCase() + f.slice(1)} (${vendorBookingRequests.filter(r => r.status === f).length})`}
          </button>
        ))}
      </div>
      {filtered.length === 0 ? (
        <div className="text-center py-16 text-gray-400">
          <CalendarCheck className="w-12 h-12 mx-auto mb-3 opacity-30" />
          <p>No bookings in this category</p>
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map(r => <BookingRequestCard key={r.id} req={r} />)}
        </div>
      )}
    </div>
  );
};

// ── Portfolio Tab ─────────────────────────────────────────────────────────────
const PortfolioTab: React.FC = () => {
  const portfolio = demoVendor.portfolio ?? [];
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <p className="text-gray-500 text-sm">{portfolio.length} items in your portfolio</p>
        <button className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white text-sm font-bold rounded-xl shadow hover:from-purple-700 hover:to-pink-700 transition-all">
          <Plus className="w-4 h-4" /> Add Photo
        </button>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        {portfolio.map(item => (
          <div key={item.id} className="group relative aspect-square rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all cursor-pointer">
            <img src={item.image} alt={item.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="absolute inset-0 flex flex-col justify-end p-3 opacity-0 group-hover:opacity-100 transition-opacity">
              <p className="text-white font-semibold text-xs">{item.title}</p>
              <p className="text-purple-300 text-xs">{item.category}</p>
            </div>
            <button className="absolute top-2 right-2 w-7 h-7 bg-red-500/80 backdrop-blur rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
              <X className="w-3.5 h-3.5 text-white" />
            </button>
          </div>
        ))}
        {/* Add photo placeholder */}
        <button className="aspect-square rounded-xl border-2 border-dashed border-gray-200 flex flex-col items-center justify-center gap-2 text-gray-300 hover:border-purple-400 hover:text-purple-400 transition-all">
          <Plus className="w-8 h-8" />
          <span className="text-xs font-medium">Add More</span>
        </button>
      </div>
    </div>
  );
};

// ── Packages Tab ──────────────────────────────────────────────────────────────
const PackagesTab: React.FC = () => {
  const packages = demoVendor.packages ?? [];
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <p className="text-gray-500 text-sm">{packages.length} packages listed</p>
        <button className="flex items-center gap-2 px-4 py-2 border border-purple-200 text-purple-600 text-sm font-bold rounded-xl hover:bg-purple-50 transition-colors">
          <Plus className="w-4 h-4" /> Add Package
        </button>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {packages.map((pkg, idx) => (
          <div key={pkg.name} className={`rounded-2xl border-2 p-5 relative ${
            idx === 1 ? 'border-purple-400 bg-gradient-to-b from-purple-50 to-white shadow-lg' : 'border-gray-100 bg-white shadow-sm'
          }`}>
            {idx === 1 && (
              <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                <span className="flex items-center gap-1 px-3 py-1 bg-gradient-to-r from-purple-600 to-pink-600 text-white text-xs font-bold rounded-full shadow">
                  <Flame className="w-3 h-3" /> Most Popular
                </span>
              </div>
            )}
            <div className="flex items-start justify-between mb-3">
              <h3 className="font-black text-gray-900 text-lg">{pkg.name}</h3>
              <button className="w-7 h-7 rounded-lg border border-gray-200 flex items-center justify-center text-gray-400 hover:text-purple-600 hover:border-purple-300 transition-colors">
                <Edit3 className="w-3.5 h-3.5" />
              </button>
            </div>
            <p className="text-2xl font-black text-purple-700 mb-4">{pkg.price}</p>
            <ul className="space-y-2">
              {pkg.includes.map(item => (
                <li key={item} className="flex items-start gap-2 text-sm text-gray-600">
                  <Check className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
            <button className="mt-4 w-full py-2 text-sm font-semibold text-purple-600 border border-purple-200 rounded-xl hover:bg-purple-50 transition-colors">
              Edit Package
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

// ── Analytics Tab ─────────────────────────────────────────────────────────────
const AnalyticsTab: React.FC = () => {
  const totalRevenue = monthlyData.reduce((s, d) => s + d.revenue, 0);
  return (
    <div className="space-y-6">
      {/* Revenue summary */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[
          { label: 'Total Revenue (7 months)', value: formatRupee(totalRevenue), icon: IndianRupee, color: 'from-purple-600 to-purple-800' },
          { label: 'Total Bookings',            value: String(monthlyData.reduce((s, d) => s + d.bookings, 0)), icon: CalendarCheck, color: 'from-green-500 to-emerald-600' },
          { label: 'Avg Revenue / Booking',     value: formatRupee(Math.round(totalRevenue / monthlyData.reduce((s, d) => s + d.bookings, 0))), icon: TrendingUp, color: 'from-pink-500 to-rose-600' },
        ].map(s => (
          <div key={s.label} className={`bg-gradient-to-br ${s.color} rounded-2xl p-5 text-white shadow-lg`}>
            <s.icon className="w-7 h-7 mb-3 opacity-80" />
            <p className="text-2xl font-black">{s.value}</p>
            <p className="text-white/70 text-xs mt-1">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Monthly revenue bar chart */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
        <h3 className="font-bold text-gray-900 mb-1">Monthly Revenue</h3>
        <p className="text-xs text-gray-400 mb-4">Jan – Jul 2026</p>
        <div className="flex items-end gap-2 h-36">
          {monthlyData.map((d, i) => {
            const max = Math.max(...monthlyData.map(x => x.revenue));
            const barH = Math.round((d.revenue / max) * 130);
            const isLast = i === monthlyData.length - 1;
            return (
              <div key={d.month} className="flex-1 flex flex-col items-center gap-1 group relative">
                <span className="absolute -top-7 left-1/2 -translate-x-1/2 bg-gray-900 text-white text-xs px-2 py-0.5 rounded-lg opacity-0 group-hover:opacity-100 whitespace-nowrap pointer-events-none">
                  {formatRupee(d.revenue)}
                </span>
                <div
                  className={`w-full rounded-t-lg ${isLast ? 'bg-gradient-to-t from-purple-600 to-pink-500' : 'bg-emerald-200 group-hover:bg-emerald-400'} transition-all duration-500`}
                  style={{ height: barH }}
                />
              </div>
            );
          })}
        </div>
        <div className="flex gap-2 mt-2">
          {monthlyData.map(d => <div key={d.month} className="flex-1 text-center text-xs text-gray-400">{d.month}</div>)}
        </div>
      </div>

      {/* Service breakdown */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
        <h3 className="font-bold text-gray-900 mb-4">Bookings by Event Type</h3>
        <DonutChart />
      </div>

      {/* Top reviews */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
        <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
          <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" /> Top Reviews
        </h3>
        <div className="space-y-4">
          {(demoVendor.reviews ?? []).map((rev, idx) => (
            <div key={idx} className="flex gap-3 pb-4 border-b border-gray-50 last:border-0">
              <img src={rev.avatar} alt={rev.name} className="w-10 h-10 rounded-full object-cover flex-shrink-0" />
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1 flex-wrap">
                  <span className="font-bold text-sm text-gray-900">{rev.name}</span>
                  <span className="text-xs text-gray-400">· {rev.event}</span>
                  <span className="text-xs text-gray-400 ml-auto">{rev.date}</span>
                </div>
                <div className="flex gap-0.5 mb-1.5">
                  {[1,2,3,4,5].map(s => (
                    <Star key={s} className={`w-3.5 h-3.5 ${s <= rev.rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-200 fill-gray-200'}`} />
                  ))}
                </div>
                <p className="text-sm text-gray-600 leading-relaxed">{rev.comment}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// ── Main Vendor Dashboard ─────────────────────────────────────────────────────
const VendorDashboard: React.FC<VendorDashboardProps> = ({ onGoHome }) => {
  const [activeTab, setActiveTab] = useState<Tab>('overview');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const newCount = vendorBookingRequests.filter(r => r.status === 'new').length;
  const unreadNotifs = vendorNotifications.filter(n => !n.read).length;

  const navItems: { key: Tab; icon: React.ElementType; label: string; badge?: number }[] = [
    { key: 'overview',  icon: Home,          label: 'Overview' },
    { key: 'bookings',  icon: CalendarCheck,  label: 'Bookings', badge: newCount },
    { key: 'portfolio', icon: Image,          label: 'Portfolio' },
    { key: 'packages',  icon: Package,        label: 'Packages' },
    { key: 'analytics', icon: BarChart3,      label: 'Analytics' },
  ];

  const tabContent: Record<Tab, React.ReactNode> = {
    overview:  <OverviewTab />,
    bookings:  <BookingsTab />,
    portfolio: <PortfolioTab />,
    packages:  <PackagesTab />,
    analytics: <AnalyticsTab />,
  };

  const Sidebar = () => (
    <div className="flex flex-col h-full">
      {/* Brand */}
      <div className="p-6 border-b border-gray-700/50">
        <button onClick={onGoHome} className="text-2xl font-black text-white mb-5 block hover:opacity-80 transition-opacity">
          EventEase
        </button>
        <div className="flex items-center gap-3">
          <div className="relative">
            <img src={demoVendor.image} alt={demoVendor.name}
              className="w-11 h-11 rounded-xl object-cover border-2 border-purple-400" />
            {demoVendor.verified && (
              <BadgeCheck className="w-4 h-4 text-purple-400 absolute -bottom-1 -right-1 bg-gray-900 rounded-full" />
            )}
          </div>
          <div className="min-w-0">
            <p className="text-white font-bold text-sm truncate">{demoVendor.name}</p>
            <p className="text-gray-400 text-xs flex items-center gap-1">
              <Flame className="w-3 h-3 text-orange-400" /> Vendor Account
            </p>
          </div>
        </div>
      </div>

      {/* Rating strip */}
      <div className="px-6 py-3 bg-gray-800/50 flex items-center gap-3">
        <div className="flex gap-0.5">
          {[1,2,3,4,5].map(s => <Star key={s} className="w-3.5 h-3.5 text-yellow-400 fill-yellow-400" />)}
        </div>
        <span className="text-white font-bold text-sm">{vendorStats.avgRating}</span>
        <span className="text-gray-500 text-xs">({vendorStats.totalReviews} reviews)</span>
      </div>

      {/* Nav */}
      <nav className="flex-1 p-4 space-y-1">
        {navItems.map(({ key, icon: Icon, label, badge }) => (
          <button key={key} onClick={() => { setActiveTab(key); setSidebarOpen(false); }}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all ${
              activeTab === key
                ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg'
                : 'text-gray-400 hover:bg-gray-800 hover:text-white'
            }`}>
            <Icon className="w-5 h-5" />
            {label}
            {badge ? (
              <span className="ml-auto bg-red-500 text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
                {badge}
              </span>
            ) : activeTab === key ? (
              <ChevronRight className="w-4 h-4 ml-auto" />
            ) : null}
          </button>
        ))}
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-gray-700/50">
        <button onClick={onGoHome}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-gray-400 hover:bg-gray-800 hover:text-white transition-all text-sm font-semibold">
          <LogOut className="w-5 h-5" />
          Back to Home
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex flex-col w-64 bg-gray-900 fixed inset-y-0 left-0 z-40 shadow-2xl overflow-y-auto">
        <Sidebar />
      </aside>

      {/* Mobile Sidebar */}
      {sidebarOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div className="absolute inset-0 bg-black/60" onClick={() => setSidebarOpen(false)} />
          <aside className="relative w-72 bg-gray-900 shadow-2xl overflow-y-auto">
            <button onClick={() => setSidebarOpen(false)}
              className="absolute top-4 right-4 w-8 h-8 bg-gray-700 rounded-full flex items-center justify-center text-white z-10">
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
                <p className="text-xs text-gray-400 hidden sm:block">Vendor Dashboard · EventEase</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <button className="relative w-9 h-9 flex items-center justify-center rounded-xl bg-gray-100 hover:bg-gray-200 transition-colors">
                <Bell className="w-5 h-5 text-gray-600" />
                {unreadNotifs > 0 && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full text-white text-[9px] flex items-center justify-center font-bold">
                    {unreadNotifs}
                  </span>
                )}
              </button>
              <img src={demoVendor.image} alt="avatar" className="w-9 h-9 rounded-xl object-cover border-2 border-purple-200" />
            </div>
          </div>

          {/* Mobile tab strip */}
          <div className="lg:hidden flex overflow-x-auto border-t border-gray-100 scrollbar-hide">
            {navItems.map(({ key, icon: Icon, label, badge }) => (
              <button key={key} onClick={() => setActiveTab(key)}
                className={`relative flex-shrink-0 flex items-center gap-1.5 px-4 py-3 text-xs font-semibold border-b-2 transition-all ${
                  activeTab === key ? 'border-purple-600 text-purple-700' : 'border-transparent text-gray-500'
                }`}>
                <Icon className="w-4 h-4" /> {label}
                {badge ? <span className="w-4 h-4 bg-red-500 text-white text-[9px] rounded-full flex items-center justify-center font-bold">{badge}</span> : null}
              </button>
            ))}
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 p-4 sm:p-6">
          <div className="max-w-4xl mx-auto">
            {tabContent[activeTab]}
          </div>
        </main>
      </div>
    </div>
  );
};

export default VendorDashboard;
