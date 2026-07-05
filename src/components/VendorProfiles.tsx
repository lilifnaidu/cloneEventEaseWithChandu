import React, { useState, useMemo } from 'react';
import {
  ArrowLeft,
  Star,
  MapPin,
  Clock,
  BadgeCheck,
  Flame,
  Search,
  CalendarCheck,
  X,
  SlidersHorizontal,
  ChevronDown,
  ChevronUp,
  IndianRupee,
  Briefcase,
  Tag,
} from 'lucide-react';
import { vendorsByService, VendorProfile } from '../data/vendorData';
import { UserType } from '../types';
import VendorSignup from './VendorSignup';

interface VendorProfilesProps {
  serviceTitle: string;
  userType: UserType;
  onBack: () => void;
  onViewProfile: (vendor: VendorProfile) => void;
}

const SORT_OPTIONS = ['Top Rated', 'Most Reviews', 'Most Booked', 'Price: Low to High', 'Price: High to Low'];

const STATES = [
  'All States',
  'Maharashtra',
  'Delhi, NCR',
  'Karnataka',
  'Tamil Nadu',
  'Telangana',
  'Rajasthan',
  'Pune',
];

const PRICE_RANGES = [
  { label: 'All Prices', min: 0, max: Infinity },
  { label: 'Under ₹10,000', min: 0, max: 10000 },
  { label: '₹10,000 – ₹50,000', min: 10000, max: 50000 },
  { label: '₹50,000 – ₹1,00,000', min: 50000, max: 100000 },
  { label: 'Above ₹1,00,000', min: 100000, max: Infinity },
];

const EXPERIENCE_OPTIONS = [
  'All Experience',
  '0–5 years',
  '5–10 years',
  '10–15 years',
  '15+ years',
];

// Extract numeric years from strings like "12 years"
const parseExperience = (exp: string): number => {
  const match = exp.match(/(\d+)/);
  return match ? parseInt(match[1], 10) : 0;
};

// Extract the starting price number from a range string like "₹40,000 – ₹1,50,000"
const parseMinPrice = (price: string): number => {
  const cleaned = price.replace(/[₹,\s]/g, '');
  const match = cleaned.match(/^(\d+)/);
  return match ? parseInt(match[1], 10) : 0;
};

const StarRating: React.FC<{ rating: number; size?: 'sm' | 'md' }> = ({ rating, size = 'sm' }) => {
  const cls = size === 'sm' ? 'w-3.5 h-3.5' : 'w-4 h-4';
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          className={`${cls} ${
            star <= Math.floor(rating) ? 'text-yellow-400 fill-yellow-400' : 'text-gray-200 fill-gray-200'
          }`}
        />
      ))}
    </div>
  );
};

// ─── Sidebar Filter Section ───────────────────────────────────────────────────
const FilterSection: React.FC<{ title: string; icon: React.ReactNode; children: React.ReactNode }> = ({
  title,
  icon,
  children,
}) => {
  const [open, setOpen] = useState(true);
  return (
    <div className="border-b border-gray-100 pb-4 mb-4">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center justify-between w-full text-left mb-3"
      >
        <div className="flex items-center gap-2 text-gray-800 font-semibold text-sm">
          {icon}
          {title}
        </div>
        {open ? <ChevronUp className="w-4 h-4 text-gray-400" /> : <ChevronDown className="w-4 h-4 text-gray-400" />}
      </button>
      {open && <div>{children}</div>}
    </div>
  );
};

// ─── Vendor Card ──────────────────────────────────────────────────────────────
const VendorCard: React.FC<{
  vendor: VendorProfile;
  userType: UserType;
  onBook: (v: VendorProfile) => void;
  onSignup: () => void;
  onViewProfile: (v: VendorProfile) => void;
}> = ({ vendor, userType, onBook, onSignup, onViewProfile }) => (
  <div className="group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 border border-gray-100">
    {/* Cover */}
    <div className="relative h-44 overflow-hidden">
      <img
        src={vendor.coverImage}
        alt={vendor.name}
        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

      {/* Top badges */}
      <div className="absolute top-3 left-3 flex gap-1.5 flex-wrap">
        {vendor.featured && (
          <span className="flex items-center gap-1 px-2 py-0.5 bg-gradient-to-r from-amber-400 to-orange-500 text-white text-xs font-semibold rounded-full shadow">
            <Flame className="w-3 h-3" /> Featured
          </span>
        )}
        {vendor.verified && (
          <span className="flex items-center gap-1 px-2 py-0.5 bg-white/90 text-purple-700 text-xs font-semibold rounded-full shadow">
            <BadgeCheck className="w-3 h-3" /> Verified
          </span>
        )}
      </div>

      <div className="absolute top-3 right-3">
        <span className="flex items-center gap-1 px-2 py-0.5 bg-black/50 text-white text-xs rounded-full backdrop-blur-sm">
          <CalendarCheck className="w-3 h-3" /> {vendor.bookingsThisMonth} this month
        </span>
      </div>

      {/* Avatar + name overlay */}
      <div className="absolute bottom-3 left-3 flex items-end gap-2">
        <img
          src={vendor.image}
          alt={vendor.name}
          className="w-12 h-12 rounded-full object-cover shadow-lg"
          style={{ border: '2px solid white' }}
        />
        <div>
          <h3 className="text-white font-bold text-sm leading-tight drop-shadow">{vendor.name}</h3>
          <p className="text-gray-300 text-xs leading-tight">{vendor.tagline}</p>
        </div>
      </div>
    </div>

    {/* Body */}
    <div className="p-4">
      {/* Rating + Location */}
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-1.5">
          <StarRating rating={vendor.rating} />
          <span className="text-sm font-bold text-gray-800">{vendor.rating.toFixed(1)}</span>
          <span className="text-xs text-gray-400">({vendor.reviewCount})</span>
        </div>
        <div className="flex items-center gap-1 text-gray-400 text-xs">
          <MapPin className="w-3 h-3" />
          <span>{vendor.location}</span>
        </div>
      </div>

      {/* Experience + Price */}
      <div className="flex items-center gap-3 mb-3 text-xs">
        <span className="flex items-center gap-1 text-gray-500">
          <Clock className="w-3.5 h-3.5 text-purple-400" /> {vendor.experience} exp.
        </span>
        <span className="text-purple-700 font-semibold">{vendor.priceRange}</span>
      </div>

      {/* Specialties */}
      <div className="flex flex-wrap gap-1 mb-3">
        {vendor.specialties.map((s) => (
          <span
            key={s}
            className="px-2 py-0.5 bg-purple-50 text-purple-700 text-xs rounded-full border border-purple-100 font-medium"
          >
            {s}
          </span>
        ))}
      </div>

      {/* Buttons */}
      <div className="flex gap-2">
        <button
          onClick={() => userType === 'vendor' ? onSignup() : onBook(vendor)}
          className={`flex-1 py-2 text-white text-sm font-semibold rounded-xl transition-all shadow hover:shadow-md active:scale-[0.98] ${
            userType === 'vendor'
              ? 'bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700'
              : 'bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700'
          }`}
        >
          {userType === 'customer' ? 'Book Now' : 'Offer This Service'}
        </button>
        <button
          onClick={() => onViewProfile(vendor)}
          className="px-3 py-2 border border-purple-200 text-purple-600 text-sm rounded-xl hover:bg-purple-50 transition-colors font-medium"
        >
          View Profile
        </button>
      </div>
    </div>
  </div>
);

// ─── Main Component ───────────────────────────────────────────────────────────
const VendorProfiles: React.FC<VendorProfilesProps> = ({ serviceTitle, userType, onBack, onViewProfile }) => {
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState('Top Rated');
  const [showSortDropdown, setShowSortDropdown] = useState(false);
  const [showMobileFilters, setShowMobileFilters] = useState(false);
  const [bookedVendor, setBookedVendor] = useState<VendorProfile | null>(null);
  const [showVendorSignup, setShowVendorSignup] = useState(false);

  // Filter states
  const [selectedState, setSelectedState] = useState('All States');
  const [selectedPrice, setSelectedPrice] = useState(0); // index into PRICE_RANGES
  const [selectedExperience, setSelectedExperience] = useState('All Experience');
  const [selectedSpecialties, setSelectedSpecialties] = useState<string[]>([]);

  const allVendors: VendorProfile[] = vendorsByService[serviceTitle] ?? [];

  // Collect all unique specialties for this service
  const allSpecialties = useMemo(() => {
    const set = new Set<string>();
    allVendors.forEach((v) => v.specialties.forEach((s) => set.add(s)));
    return Array.from(set).sort();
  }, [allVendors]);

  const toggleSpecialty = (spec: string) => {
    setSelectedSpecialties((prev) =>
      prev.includes(spec) ? prev.filter((s) => s !== spec) : [...prev, spec]
    );
  };

  const activeFilterCount =
    (selectedState !== 'All States' ? 1 : 0) +
    (selectedPrice !== 0 ? 1 : 0) +
    (selectedExperience !== 'All Experience' ? 1 : 0) +
    selectedSpecialties.length;

  const clearAllFilters = () => {
    setSelectedState('All States');
    setSelectedPrice(0);
    setSelectedExperience('All Experience');
    setSelectedSpecialties([]);
    setSearch('');
  };

  const filtered = useMemo(() => {
    const priceRange = PRICE_RANGES[selectedPrice];
    return allVendors
      .filter((v) => {
        const matchSearch =
          !search ||
          v.name.toLowerCase().includes(search.toLowerCase()) ||
          v.location.toLowerCase().includes(search.toLowerCase()) ||
          v.specialties.some((s) => s.toLowerCase().includes(search.toLowerCase()));

        const matchState =
          selectedState === 'All States' || v.location.includes(selectedState);

        const minPrice = parseMinPrice(v.priceRange);
        const matchPrice = minPrice >= priceRange.min && minPrice <= priceRange.max;

        const exp = parseExperience(v.experience);
        let matchExp = true;
        if (selectedExperience === '0–5 years') matchExp = exp < 5;
        else if (selectedExperience === '5–10 years') matchExp = exp >= 5 && exp < 10;
        else if (selectedExperience === '10–15 years') matchExp = exp >= 10 && exp < 15;
        else if (selectedExperience === '15+ years') matchExp = exp >= 15;

        const matchSpec =
          selectedSpecialties.length === 0 ||
          selectedSpecialties.some((sel) => v.specialties.includes(sel));

        return matchSearch && matchState && matchPrice && matchExp && matchSpec;
      })
      .sort((a, b) => {
        if (sortBy === 'Top Rated') return b.rating - a.rating;
        if (sortBy === 'Most Reviews') return b.reviewCount - a.reviewCount;
        if (sortBy === 'Most Booked') return b.bookingsThisMonth - a.bookingsThisMonth;
        if (sortBy === 'Price: Low to High') return parseMinPrice(a.priceRange) - parseMinPrice(b.priceRange);
        if (sortBy === 'Price: High to Low') return parseMinPrice(b.priceRange) - parseMinPrice(a.priceRange);
        return 0;
      });
  }, [allVendors, search, selectedState, selectedPrice, selectedExperience, selectedSpecialties, sortBy]);

  // ── Sidebar JSX ───────────────────────────────────────────────────────────
  const SidebarContent = () => (
    <div>
      <div className="flex items-center justify-between mb-5">
        <h2 className="font-bold text-gray-900 text-base">Filters</h2>
        {activeFilterCount > 0 && (
          <button
            onClick={clearAllFilters}
            className="text-xs text-purple-600 hover:text-purple-800 font-semibold flex items-center gap-1"
          >
            <X className="w-3 h-3" /> Clear all ({activeFilterCount})
          </button>
        )}
      </div>

      {/* State / Location */}
      <FilterSection title="State / Location" icon={<MapPin className="w-4 h-4 text-purple-500" />}>
        <div className="space-y-1.5">
          {STATES.map((state) => (
            <label key={state} className="flex items-center gap-2 cursor-pointer group">
              <input
                type="radio"
                name="state"
                checked={selectedState === state}
                onChange={() => setSelectedState(state)}
                className="accent-purple-600 w-4 h-4"
              />
              <span className={`text-sm group-hover:text-purple-700 transition-colors ${selectedState === state ? 'text-purple-700 font-semibold' : 'text-gray-600'}`}>
                {state}
              </span>
            </label>
          ))}
        </div>
      </FilterSection>

      {/* Price Range */}
      <FilterSection title="Price Range" icon={<IndianRupee className="w-4 h-4 text-purple-500" />}>
        <div className="space-y-1.5">
          {PRICE_RANGES.map((range, idx) => (
            <label key={range.label} className="flex items-center gap-2 cursor-pointer group">
              <input
                type="radio"
                name="price"
                checked={selectedPrice === idx}
                onChange={() => setSelectedPrice(idx)}
                className="accent-purple-600 w-4 h-4"
              />
              <span className={`text-sm group-hover:text-purple-700 transition-colors ${selectedPrice === idx ? 'text-purple-700 font-semibold' : 'text-gray-600'}`}>
                {range.label}
              </span>
            </label>
          ))}
        </div>
      </FilterSection>

      {/* Experience */}
      <FilterSection title="Experience" icon={<Briefcase className="w-4 h-4 text-purple-500" />}>
        <div className="space-y-1.5">
          {EXPERIENCE_OPTIONS.map((opt) => (
            <label key={opt} className="flex items-center gap-2 cursor-pointer group">
              <input
                type="radio"
                name="experience"
                checked={selectedExperience === opt}
                onChange={() => setSelectedExperience(opt)}
                className="accent-purple-600 w-4 h-4"
              />
              <span className={`text-sm group-hover:text-purple-700 transition-colors ${selectedExperience === opt ? 'text-purple-700 font-semibold' : 'text-gray-600'}`}>
                {opt}
              </span>
            </label>
          ))}
        </div>
      </FilterSection>

      {/* Specialties */}
      <FilterSection title="Specialty" icon={<Tag className="w-4 h-4 text-purple-500" />}>
        <div className="flex flex-wrap gap-1.5">
          {allSpecialties.map((spec) => (
            <button
              key={spec}
              onClick={() => toggleSpecialty(spec)}
              className={`px-2.5 py-1 rounded-full text-xs font-medium border transition-all ${
                selectedSpecialties.includes(spec)
                  ? 'bg-purple-600 text-white border-purple-600 shadow-sm'
                  : 'bg-white text-gray-600 border-gray-200 hover:border-purple-400 hover:text-purple-700'
              }`}
            >
              {spec}
            </button>
          ))}
        </div>
      </FilterSection>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      {/* ── Hero Header ────────────────────────────────────────────────── */}
      <div className="bg-gradient-to-r from-purple-700 via-purple-600 to-pink-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <button
            onClick={onBack}
            className="flex items-center text-white/80 hover:text-white transition-colors mb-4 group"
          >
            <ArrowLeft className="w-4 h-4 mr-1.5 group-hover:-translate-x-1 transition-transform" />
            Back to Services
          </button>

          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold mb-1">{serviceTitle}</h1>
              <p className="text-white/70 text-base">
                {filtered.length} of {allVendors.length} professionals shown
              </p>
            </div>
            <div className="flex gap-8">
              {[
                { label: 'Avg. Rating', value: (allVendors.reduce((s, v) => s + v.rating, 0) / (allVendors.length || 1)).toFixed(1) + '★' },
                { label: 'Total Vendors', value: String(allVendors.length) },
                { label: 'Verified', value: String(allVendors.filter((v) => v.verified).length) },
              ].map((stat) => (
                <div key={stat.label} className="text-center">
                  <div className="text-2xl font-bold">{stat.value}</div>
                  <div className="text-white/55 text-xs">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ── Search + Sort Bar ───────────────────────────────────────────── */}
      <div className="sticky top-[72px] z-40 bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center gap-3">
          {/* Mobile: show filters button */}
          <button
            onClick={() => setShowMobileFilters(true)}
            className="lg:hidden flex items-center gap-1.5 px-3 py-2 border border-gray-200 rounded-xl text-sm text-gray-700 bg-gray-50 relative"
          >
            <SlidersHorizontal className="w-4 h-4 text-purple-500" />
            Filters
            {activeFilterCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-purple-600 text-white rounded-full text-[10px] flex items-center justify-center font-bold">
                {activeFilterCount}
              </span>
            )}
          </button>

          {/* Search */}
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search by name, location, or specialty…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-purple-400 bg-gray-50"
            />
            {search && (
              <button onClick={() => setSearch('')} className="absolute right-3 top-1/2 -translate-y-1/2">
                <X className="w-4 h-4 text-gray-400 hover:text-gray-600" />
              </button>
            )}
          </div>

          {/* Sort */}
          <div className="relative">
            <button
              onClick={() => setShowSortDropdown(!showSortDropdown)}
              className="flex items-center gap-2 px-4 py-2.5 border border-gray-200 rounded-xl text-sm text-gray-700 bg-gray-50 whitespace-nowrap hover:border-purple-400"
            >
              <SlidersHorizontal className="w-4 h-4 text-purple-500" />
              <span className="hidden sm:inline">{sortBy}</span>
              <span className="sm:hidden">Sort</span>
              <ChevronDown className={`w-4 h-4 transition-transform ${showSortDropdown ? 'rotate-180' : ''}`} />
            </button>
            {showSortDropdown && (
              <div className="absolute right-0 top-full mt-1 w-52 bg-white border border-gray-100 rounded-xl shadow-xl z-50 py-1">
                {SORT_OPTIONS.map((opt) => (
                  <button
                    key={opt}
                    onClick={() => { setSortBy(opt); setShowSortDropdown(false); }}
                    className={`w-full text-left px-4 py-2.5 text-sm transition-colors ${
                      sortBy === opt ? 'bg-purple-50 text-purple-700 font-semibold' : 'text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* ── Main Content: Sidebar + Grid ───────────────────────────────── */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex gap-7">
        {/* Desktop Sidebar */}
        <aside className="hidden lg:block w-64 flex-shrink-0">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 sticky top-[140px]">
            <SidebarContent />
          </div>
        </aside>

        {/* Vendor Grid */}
        <div className="flex-1 min-w-0">
          {/* Active filter chips */}
          {activeFilterCount > 0 && (
            <div className="flex flex-wrap gap-2 mb-4">
              {selectedState !== 'All States' && (
                <span className="flex items-center gap-1 px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-xs font-medium">
                  <MapPin className="w-3 h-3" /> {selectedState}
                  <button onClick={() => setSelectedState('All States')} className="ml-1 hover:text-purple-900"><X className="w-3 h-3" /></button>
                </span>
              )}
              {selectedPrice !== 0 && (
                <span className="flex items-center gap-1 px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-xs font-medium">
                  ₹ {PRICE_RANGES[selectedPrice].label}
                  <button onClick={() => setSelectedPrice(0)} className="ml-1 hover:text-purple-900"><X className="w-3 h-3" /></button>
                </span>
              )}
              {selectedExperience !== 'All Experience' && (
                <span className="flex items-center gap-1 px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-xs font-medium">
                  <Clock className="w-3 h-3" /> {selectedExperience}
                  <button onClick={() => setSelectedExperience('All Experience')} className="ml-1 hover:text-purple-900"><X className="w-3 h-3" /></button>
                </span>
              )}
              {selectedSpecialties.map((s) => (
                <span key={s} className="flex items-center gap-1 px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-xs font-medium">
                  <Tag className="w-3 h-3" /> {s}
                  <button onClick={() => toggleSpecialty(s)} className="ml-1 hover:text-purple-900"><X className="w-3 h-3" /></button>
                </span>
              ))}
            </div>
          )}

          {filtered.length === 0 ? (
            <div className="text-center py-24">
              <Search className="w-14 h-14 text-gray-200 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-400 mb-2">No vendors match your filters</h3>
              <p className="text-gray-400 text-sm mb-4">Try adjusting or clearing your filters</p>
              <button
                onClick={clearAllFilters}
                className="px-5 py-2 bg-purple-600 text-white rounded-xl text-sm font-semibold hover:bg-purple-700"
              >
                Clear All Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
              {filtered.map((vendor) => (
                <VendorCard
                  key={vendor.id}
                  vendor={vendor}
                  userType={userType}
                  onBook={setBookedVendor}
                  onSignup={() => setShowVendorSignup(true)}
                  onViewProfile={onViewProfile}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* ── Mobile Filters Drawer ──────────────────────────────────────── */}
      {showMobileFilters && (
        <div className="fixed inset-0 z-50 flex">
          <div className="absolute inset-0 bg-black/50" onClick={() => setShowMobileFilters(false)} />
          <div className="relative ml-auto w-80 max-w-full h-full bg-white shadow-2xl overflow-y-auto p-5">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-bold text-gray-900 text-lg">Filters</h2>
              <button onClick={() => setShowMobileFilters(false)}>
                <X className="w-5 h-5 text-gray-500" />
              </button>
            </div>
            <SidebarContent />
            <button
              onClick={() => setShowMobileFilters(false)}
              className="w-full mt-4 py-3 bg-purple-600 text-white rounded-xl font-semibold"
            >
              Show {filtered.length} Results
            </button>
          </div>
        </div>
      )}

      {/* ── Booking Confirmation Modal ─────────────────────────────────── */}
      {bookedVendor && (
        <div
          className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 backdrop-blur-sm"
          onClick={() => setBookedVendor(null)}
        >
          <div
            className="bg-white rounded-3xl shadow-2xl max-w-md w-full p-8 text-center"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={bookedVendor.image}
              alt={bookedVendor.name}
              className="w-20 h-20 rounded-full object-cover mx-auto mb-4 shadow-lg"
              style={{ border: '3px solid #9333ea' }}
            />
            <div className="inline-flex items-center gap-1 px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-medium mb-3">
              <BadgeCheck className="w-4 h-4" /> Request Sent!
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Booking Request Sent</h2>
            <p className="text-gray-500 mb-1">
              Your request has been sent to{' '}
              <span className="font-semibold text-gray-800">{bookedVendor.name}</span>.
            </p>
            <p className="text-gray-400 text-sm mb-6">
              They will contact you within 24 hours to confirm availability.
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setBookedVendor(null)}
                className="flex-1 py-3 border border-gray-200 text-gray-600 rounded-xl hover:bg-gray-50 transition-colors font-medium"
              >
                Browse More
              </button>
              <button
                onClick={() => setBookedVendor(null)}
                className="flex-1 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-xl font-semibold hover:from-purple-700 hover:to-pink-700 shadow-md"
              >
                My Bookings
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── Vendor Signup Modal ── */}
      {showVendorSignup && (
        <VendorSignup
          serviceTitle={serviceTitle}
          onClose={() => setShowVendorSignup(false)}
        />
      )}
    </div>
  );
};

export default VendorProfiles;
