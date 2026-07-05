import React, { useState } from 'react';
import {
  ArrowLeft,
  Star,
  MapPin,
  Clock,
  BadgeCheck,
  Flame,
  CalendarCheck,
  Phone,
  MessageCircle,
  Heart,
  Share2,
  ChevronLeft,
  ChevronRight,
  X,
  Check,
  Tag,
  IndianRupee,
  Award,
} from 'lucide-react';
import { VendorProfile } from '../data/vendorData';
import { UserType } from '../types';
import VendorSignup from './VendorSignup';

interface VendorDetailProps {
  vendor: VendorProfile;
  serviceTitle: string;
  userType: UserType;
  onBack: () => void;
}

const StarRating: React.FC<{ rating: number }> = ({ rating }) => (
  <div className="flex items-center gap-0.5">
    {[1, 2, 3, 4, 5].map((s) => (
      <Star
        key={s}
        className={`w-4 h-4 ${s <= Math.floor(rating) ? 'text-yellow-400 fill-yellow-400' : 'text-gray-200 fill-gray-200'}`}
      />
    ))}
  </div>
);

const VendorDetail: React.FC<VendorDetailProps> = ({ vendor, serviceTitle, userType, onBack }) => {
  const [activeTab, setActiveTab] = useState<'portfolio' | 'packages' | 'reviews'>('portfolio');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [wishlist, setWishlist] = useState(false);
  const [showSignup, setShowSignup] = useState(false);
  const [showBooking, setShowBooking] = useState(false);
  const [selectedPackage, setSelectedPackage] = useState<string | null>(null);

  const portfolio = vendor.portfolio ?? [];
  const reviews = vendor.reviews ?? [];
  const packages = vendor.packages ?? [];

  const openLightbox = (idx: number) => setLightboxIndex(idx);
  const closeLightbox = () => setLightboxIndex(null);
  const prevImage = () => setLightboxIndex((i) => (i !== null ? (i - 1 + portfolio.length) % portfolio.length : 0));
  const nextImage = () => setLightboxIndex((i) => (i !== null ? (i + 1) % portfolio.length : 0));

  const handlePrimaryAction = () => {
    if (userType === 'vendor') {
      setShowSignup(true);
    } else {
      setShowBooking(true);
    }
  };

  const tabs = [
    { key: 'portfolio', label: `Portfolio (${portfolio.length})` },
    { key: 'packages', label: `Packages (${packages.length})` },
    { key: 'reviews', label: `Reviews (${reviews.length})` },
  ] as const;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* ── Cover Hero ─────────────────────────────────────────────────── */}
      <div className="relative h-72 sm:h-96 overflow-hidden">
        <img
          src={vendor.coverImage}
          alt={vendor.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

        {/* Top actions */}
        <div className="absolute top-4 left-4 right-4 flex justify-between items-center">
          <button
            onClick={onBack}
            className="flex items-center gap-1.5 px-4 py-2 bg-black/40 hover:bg-black/60 text-white rounded-full backdrop-blur-sm transition-all"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="text-sm font-medium">Back</span>
          </button>
          <div className="flex gap-2">
            <button
              onClick={() => setWishlist(!wishlist)}
              className={`w-9 h-9 rounded-full flex items-center justify-center backdrop-blur-sm transition-all ${wishlist ? 'bg-red-500 text-white' : 'bg-black/40 text-white hover:bg-black/60'}`}
            >
              <Heart className={`w-4 h-4 ${wishlist ? 'fill-white' : ''}`} />
            </button>
            <button className="w-9 h-9 rounded-full flex items-center justify-center bg-black/40 hover:bg-black/60 text-white backdrop-blur-sm transition-all">
              <Share2 className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Vendor badge */}
        <div className="absolute bottom-6 left-4 right-4 flex items-end gap-4">
          <img
            src={vendor.image}
            alt={vendor.name}
            className="w-20 h-20 rounded-2xl object-cover shadow-xl flex-shrink-0"
            style={{ border: '3px solid white' }}
          />
          <div className="flex-1 min-w-0 pb-1">
            <div className="flex items-center gap-2 mb-1 flex-wrap">
              {vendor.featured && (
                <span className="flex items-center gap-1 px-2 py-0.5 bg-gradient-to-r from-amber-400 to-orange-500 text-white text-xs font-bold rounded-full">
                  <Flame className="w-3 h-3" /> Featured
                </span>
              )}
              {vendor.verified && (
                <span className="flex items-center gap-1 px-2 py-0.5 bg-purple-600 text-white text-xs font-bold rounded-full">
                  <BadgeCheck className="w-3 h-3" /> Verified
                </span>
              )}
            </div>
            <h1 className="text-white font-bold text-xl sm:text-2xl leading-tight drop-shadow">{vendor.name}</h1>
            <p className="text-gray-300 text-sm">{vendor.tagline}</p>
          </div>
        </div>
      </div>

      {/* ── Quick Stats Strip ──────────────────────────────────────────── */}
      <div className="bg-white border-b border-gray-100 shadow-sm">
        <div className="max-w-4xl mx-auto px-4 py-3 flex items-center gap-6 overflow-x-auto scrollbar-hide">
          <div className="flex items-center gap-1.5 flex-shrink-0">
            <StarRating rating={vendor.rating} />
            <span className="font-bold text-gray-900">{vendor.rating.toFixed(1)}</span>
            <span className="text-gray-400 text-sm">({vendor.reviewCount} reviews)</span>
          </div>
          <div className="w-px h-5 bg-gray-200 flex-shrink-0" />
          <div className="flex items-center gap-1.5 text-gray-600 text-sm flex-shrink-0">
            <MapPin className="w-4 h-4 text-purple-400" />
            {vendor.location}
          </div>
          <div className="w-px h-5 bg-gray-200 flex-shrink-0" />
          <div className="flex items-center gap-1.5 text-gray-600 text-sm flex-shrink-0">
            <Clock className="w-4 h-4 text-purple-400" />
            {vendor.experience} experience
          </div>
          <div className="w-px h-5 bg-gray-200 flex-shrink-0" />
          <div className="flex items-center gap-1.5 text-purple-700 font-semibold text-sm flex-shrink-0">
            <IndianRupee className="w-4 h-4" />
            {vendor.priceRange}
          </div>
          <div className="w-px h-5 bg-gray-200 flex-shrink-0" />
          <div className="flex items-center gap-1.5 text-gray-600 text-sm flex-shrink-0">
            <CalendarCheck className="w-4 h-4 text-green-500" />
            {vendor.bookingsThisMonth} bookings this month
          </div>
        </div>
      </div>

      {/* ── Main Content ───────────────────────────────────────────────── */}
      <div className="max-w-4xl mx-auto px-4 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

          {/* Left column */}
          <div className="lg:col-span-2 space-y-5">
            {/* About */}
            {vendor.about && (
              <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
                <h2 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
                  <Award className="w-5 h-5 text-purple-500" /> About
                </h2>
                <p className="text-gray-600 text-sm leading-relaxed">{vendor.about}</p>
              </div>
            )}

            {/* Specialties */}
            <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
              <h2 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
                <Tag className="w-5 h-5 text-purple-500" /> Specialties
              </h2>
              <div className="flex flex-wrap gap-2">
                {vendor.specialties.map((s) => (
                  <span
                    key={s}
                    className="px-3 py-1.5 bg-purple-50 text-purple-700 text-sm font-medium rounded-full border border-purple-100"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>

            {/* Tabs */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="flex border-b border-gray-100">
                {tabs.map((tab) => (
                  <button
                    key={tab.key}
                    onClick={() => setActiveTab(tab.key)}
                    className={`flex-1 py-3.5 text-sm font-semibold transition-all ${
                      activeTab === tab.key
                        ? 'text-purple-700 border-b-2 border-purple-600 bg-purple-50/50'
                        : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              <div className="p-5">
                {/* Portfolio Grid */}
                {activeTab === 'portfolio' && (
                  <>
                    {portfolio.length === 0 ? (
                      <p className="text-gray-400 text-center py-8">No portfolio items yet.</p>
                    ) : (
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                        {portfolio.map((item, idx) => (
                          <div
                            key={item.id}
                            onClick={() => openLightbox(idx)}
                            className="group relative rounded-xl overflow-hidden cursor-pointer aspect-square shadow-sm hover:shadow-lg transition-all"
                          >
                            <img
                              src={item.image}
                              alt={item.title}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                            <div className="absolute bottom-0 left-0 right-0 p-2 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                              <p className="text-white font-semibold text-xs leading-tight">{item.title}</p>
                              <span className="text-purple-300 text-xs">{item.category}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </>
                )}

                {/* Packages */}
                {activeTab === 'packages' && (
                  <>
                    {packages.length === 0 ? (
                      <p className="text-gray-400 text-center py-8">No packages listed yet.</p>
                    ) : (
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        {packages.map((pkg, idx) => (
                          <div
                            key={pkg.name}
                            onClick={() => setSelectedPackage(pkg.name)}
                            className={`rounded-2xl border-2 p-4 cursor-pointer transition-all ${
                              idx === 1
                                ? 'border-purple-400 bg-gradient-to-b from-purple-50 to-white shadow-lg'
                                : 'border-gray-100 bg-white hover:border-purple-200'
                            } ${selectedPackage === pkg.name ? 'ring-2 ring-purple-400' : ''}`}
                          >
                            {idx === 1 && (
                              <div className="text-xs font-bold text-purple-600 bg-purple-100 rounded-full px-2 py-0.5 inline-block mb-2">
                                Most Popular
                              </div>
                            )}
                            <h3 className="font-bold text-gray-900 text-base">{pkg.name}</h3>
                            <p className="text-purple-700 font-bold text-lg mt-1 mb-3">{pkg.price}</p>
                            <ul className="space-y-1.5">
                              {pkg.includes.map((item) => (
                                <li key={item} className="flex items-start gap-1.5 text-xs text-gray-600">
                                  <Check className="w-3.5 h-3.5 text-green-500 mt-0.5 flex-shrink-0" />
                                  {item}
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    )}
                  </>
                )}

                {/* Reviews */}
                {activeTab === 'reviews' && (
                  <>
                    {reviews.length === 0 ? (
                      <p className="text-gray-400 text-center py-8">No reviews yet.</p>
                    ) : (
                      <div className="space-y-4">
                        {reviews.map((rev, idx) => (
                          <div key={idx} className="flex gap-3 pb-4 border-b border-gray-50 last:border-0">
                            <img
                              src={rev.avatar}
                              alt={rev.name}
                              className="w-10 h-10 rounded-full object-cover flex-shrink-0"
                            />
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center justify-between mb-1">
                                <div>
                                  <span className="font-semibold text-gray-900 text-sm">{rev.name}</span>
                                  <span className="text-xs text-gray-400 ml-2">— {rev.event}</span>
                                </div>
                                <span className="text-xs text-gray-400">{rev.date}</span>
                              </div>
                              <div className="flex items-center gap-0.5 mb-1.5">
                                {[1,2,3,4,5].map((s) => (
                                  <Star key={s} className={`w-3 h-3 ${s <= rev.rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-200 fill-gray-200'}`} />
                                ))}
                              </div>
                              <p className="text-gray-600 text-sm leading-relaxed">{rev.comment}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </>
                )}
              </div>
            </div>
          </div>

          {/* Right column — Sticky CTA */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 sticky top-[90px]">
              <div className="text-center mb-4">
                <p className="text-gray-500 text-xs mb-0.5">Starting from</p>
                <p className="text-2xl font-bold text-purple-700">{vendor.priceRange}</p>
              </div>

              <button
                onClick={handlePrimaryAction}
                className="w-full py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold rounded-xl hover:from-purple-700 hover:to-pink-700 transition-all shadow-md hover:shadow-lg mb-3 text-sm"
              >
                {userType === 'customer' ? '📅 Book Now' : '🚀 Offer This Service'}
              </button>

              <div className="flex gap-2 mb-4">
                <button className="flex-1 py-2.5 flex items-center justify-center gap-1.5 border border-gray-200 text-gray-600 rounded-xl hover:bg-gray-50 transition-colors text-sm">
                  <Phone className="w-4 h-4" /> Call
                </button>
                <button className="flex-1 py-2.5 flex items-center justify-center gap-1.5 border border-gray-200 text-gray-600 rounded-xl hover:bg-gray-50 transition-colors text-sm">
                  <MessageCircle className="w-4 h-4" /> Chat
                </button>
              </div>

              <div className="space-y-2 text-xs text-gray-500">
                <div className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-green-500" />
                  Free consultation included
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-green-500" />
                  Responds within 24 hours
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-green-500" />
                  Secure booking & payment
                </div>
                {vendor.verified && (
                  <div className="flex items-center gap-2">
                    <BadgeCheck className="w-3.5 h-3.5 text-purple-500" />
                    Verified professional
                  </div>
                )}
              </div>

              <div className="mt-4 pt-4 border-t border-gray-100">
                <div className="flex justify-between text-xs text-gray-500 mb-1">
                  <span>Response rate</span>
                  <span className="font-semibold text-green-600">98%</span>
                </div>
                <div className="flex justify-between text-xs text-gray-500">
                  <span>Repeat customers</span>
                  <span className="font-semibold text-purple-600">72%</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── Lightbox ──────────────────────────────────────────────────── */}
      {lightboxIndex !== null && portfolio[lightboxIndex] && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          onClick={closeLightbox}
        >
          <button onClick={closeLightbox} className="absolute top-4 right-4 w-9 h-9 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center text-white">
            <X className="w-5 h-5" />
          </button>

          {portfolio.length > 1 && (
            <>
              <button
                onClick={(e) => { e.stopPropagation(); prevImage(); }}
                className="absolute left-4 w-10 h-10 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center text-white"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={(e) => { e.stopPropagation(); nextImage(); }}
                className="absolute right-4 w-10 h-10 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center text-white"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </>
          )}

          <div className="max-w-3xl w-full" onClick={(e) => e.stopPropagation()}>
            <img
              src={portfolio[lightboxIndex].image}
              alt={portfolio[lightboxIndex].title}
              className="w-full max-h-[70vh] object-contain rounded-xl"
            />
            <div className="mt-3 text-center">
              <p className="text-white font-semibold">{portfolio[lightboxIndex].title}</p>
              <p className="text-gray-400 text-sm">{portfolio[lightboxIndex].description}</p>
              <p className="text-purple-400 text-xs mt-1">{lightboxIndex + 1} / {portfolio.length}</p>
            </div>
          </div>
        </div>
      )}

      {/* ── Booking Modal ──────────────────────────────────────────────── */}
      {showBooking && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4 backdrop-blur-sm" onClick={() => setShowBooking(false)}>
          <div className="bg-white rounded-3xl shadow-2xl max-w-md w-full p-8 text-center" onClick={(e) => e.stopPropagation()}>
            <img src={vendor.image} alt={vendor.name} className="w-20 h-20 rounded-full object-cover mx-auto mb-4 shadow-lg" style={{ border: '3px solid #9333ea' }} />
            <div className="inline-flex items-center gap-1 px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-medium mb-3">
              <BadgeCheck className="w-4 h-4" /> Request Sent!
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Booking Request Sent</h2>
            <p className="text-gray-500 mb-1">
              Your request has been sent to <span className="font-semibold text-gray-800">{vendor.name}</span>.
            </p>
            {selectedPackage && (
              <p className="text-purple-600 text-sm font-medium mb-2">Package: {selectedPackage}</p>
            )}
            <p className="text-gray-400 text-sm mb-6">They will contact you within 24 hours.</p>
            <button onClick={() => setShowBooking(false)} className="w-full py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-xl font-semibold hover:from-purple-700 hover:to-pink-700">
              Done
            </button>
          </div>
        </div>
      )}

      {/* ── Vendor Signup ─────────────────────────────────────────────── */}
      {showSignup && (
        <VendorSignup serviceTitle={serviceTitle} onClose={() => setShowSignup(false)} />
      )}
    </div>
  );
};

export default VendorDetail;
