import React, { useState } from 'react';
import {
  X,
  ChevronRight,
  ChevronLeft,
  User,
  Mail,
  Phone,
  Building2,
  MapPin,
  Briefcase,
  IndianRupee,
  Tag,
  FileText,
  CheckCircle2,
  Upload,
  Star,
} from 'lucide-react';

interface VendorSignupProps {
  serviceTitle: string;
  onClose: () => void;
}

const INDIAN_STATES = [
  'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh',
  'Delhi (NCR)', 'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh',
  'Jharkhand', 'Karnataka', 'Kerala', 'Madhya Pradesh', 'Maharashtra',
  'Manipur', 'Meghalaya', 'Mizoram', 'Nagaland', 'Odisha',
  'Punjab', 'Rajasthan', 'Sikkim', 'Tamil Nadu', 'Telangana',
  'Tripura', 'Uttar Pradesh', 'Uttarakhand', 'West Bengal',
];

const SPECIALTIES_BY_SERVICE: Record<string, string[]> = {
  'Photography & Videography': ['Wedding Photography', 'Pre-wedding Shoots', 'Cinematic Films', 'Drone Shots', 'Candid', 'Portraits', '4K Video', 'Baby Shoots'],
  'Catering': ['North Indian', 'South Indian', 'Multi-cuisine', 'Mughlai', 'Continental', 'Live Counters', 'Buffet', 'Sweets & Snacks'],
  'Decoration': ['Floral Design', 'Fairy Lights', 'Mandap', 'Theme Decor', 'Balloon Art', 'Stage Design', 'Floral Walls', 'Royal Themes'],
  'Function Halls': ['Weddings', 'Corporate Events', 'Garden Lawn', 'Poolside', 'Outdoor', 'Banquet', 'Budget Friendly', 'Luxury'],
  'Beauty Services': ['Bridal Makeup', 'Airbrush', 'HD Makeup', 'Mehndi', 'Hairstyling', 'Saree Draping', 'Home Service', 'Pre-bridal Package'],
  'Others': ['DJ & Sound', 'Transportation', 'Fireworks', 'Invitations', 'Return Gifts', 'Anchor/Emcee', 'Photography', 'Event Management'],
};

const PRICE_OPTIONS = [
  'Below ₹5,000', '₹5,000 – ₹15,000', '₹15,000 – ₹50,000',
  '₹50,000 – ₹1,00,000', '₹1,00,000 – ₹5,00,000', 'Above ₹5,00,000',
];

const EXPERIENCE_OPTIONS = ['Less than 1 year', '1–3 years', '3–5 years', '5–10 years', '10–15 years', '15+ years'];

// Step indicator
const StepIndicator: React.FC<{ current: number; total: number }> = ({ current, total }) => (
  <div className="flex items-center gap-2">
    {Array.from({ length: total }).map((_, i) => (
      <React.Fragment key={i}>
        <div
          className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-all duration-300 ${
            i + 1 < current
              ? 'bg-purple-600 text-white'
              : i + 1 === current
              ? 'bg-gradient-to-br from-purple-600 to-pink-600 text-white shadow-lg shadow-purple-200 scale-110'
              : 'bg-gray-100 text-gray-400'
          }`}
        >
          {i + 1 < current ? <CheckCircle2 className="w-4 h-4" /> : i + 1}
        </div>
        {i < total - 1 && (
          <div className={`flex-1 h-0.5 rounded-full transition-all duration-500 ${i + 1 < current ? 'bg-purple-600' : 'bg-gray-200'}`} />
        )}
      </React.Fragment>
    ))}
  </div>
);

// Input field
const Field: React.FC<{
  label: string;
  icon: React.ReactNode;
  required?: boolean;
  children: React.ReactNode;
  hint?: string;
}> = ({ label, icon, required, children, hint }) => (
  <div>
    <label className="flex items-center gap-1.5 text-sm font-semibold text-gray-700 mb-1.5">
      <span className="text-purple-500">{icon}</span>
      {label}
      {required && <span className="text-pink-500">*</span>}
    </label>
    {children}
    {hint && <p className="text-xs text-gray-400 mt-1">{hint}</p>}
  </div>
);

const inputCls =
  'w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-transparent bg-gray-50 transition-all placeholder:text-gray-300';
const selectCls =
  'w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-transparent bg-gray-50 transition-all appearance-none';

const VendorSignup: React.FC<VendorSignupProps> = ({ serviceTitle, onClose }) => {
  const [step, setStep] = useState(1);
  const totalSteps = 3;

  // Step 1 — Basic Info
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [businessName, setBusinessName] = useState('');

  // Step 2 — Service Details
  const [state, setState] = useState('');
  const [city, setCity] = useState('');
  const [experience, setExperience] = useState('');
  const [priceRange, setPriceRange] = useState('');
  const [selectedSpecs, setSelectedSpecs] = useState<string[]>([]);

  // Step 3 — Profile
  const [bio, setBio] = useState('');
  const [website, setWebsite] = useState('');
  const [agreed, setAgreed] = useState(false);

  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const specialties = SPECIALTIES_BY_SERVICE[serviceTitle] ?? SPECIALTIES_BY_SERVICE['Others'];

  const toggleSpec = (s: string) =>
    setSelectedSpecs((prev) => (prev.includes(s) ? prev.filter((x) => x !== s) : [...prev, s]));

  const validateStep = () => {
    const errs: Record<string, string> = {};
    if (step === 1) {
      if (!name.trim()) errs.name = 'Name is required';
      if (!email.trim() || !/\S+@\S+\.\S+/.test(email)) errs.email = 'Valid email required';
      if (!phone.trim() || phone.length < 10) errs.phone = 'Valid 10-digit phone required';
      if (!businessName.trim()) errs.businessName = 'Business name is required';
    }
    if (step === 2) {
      if (!state) errs.state = 'State is required';
      if (!city.trim()) errs.city = 'City is required';
      if (!experience) errs.experience = 'Experience is required';
      if (!priceRange) errs.priceRange = 'Price range is required';
      if (selectedSpecs.length === 0) errs.specs = 'Select at least one specialty';
    }
    if (step === 3) {
      if (!bio.trim() || bio.length < 30) errs.bio = 'Bio must be at least 30 characters';
      if (!agreed) errs.agreed = 'You must agree to the terms';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleNext = () => {
    if (validateStep()) {
      if (step < totalSteps) setStep((s) => s + 1);
      else setSubmitted(true);
    }
  };

  const stepLabels = ['Basic Info', 'Service Details', 'Profile'];

  if (submitted) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm" onClick={onClose}>
        <div
          className="bg-white rounded-3xl shadow-2xl max-w-md w-full p-10 text-center"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="w-20 h-20 bg-gradient-to-br from-purple-100 to-pink-100 rounded-full flex items-center justify-center mx-auto mb-5">
            <CheckCircle2 className="w-10 h-10 text-purple-600" />
          </div>
          <div className="flex justify-center mb-3">
            {[1,2,3,4,5].map((s) => <Star key={s} className="w-5 h-5 text-yellow-400 fill-yellow-400" />)}
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Welcome to EventEase!</h2>
          <p className="text-gray-500 mb-1">
            <span className="font-semibold text-gray-800">{businessName}</span> is now registered as a{' '}
            <span className="text-purple-600 font-semibold">{serviceTitle}</span> vendor.
          </p>
          <p className="text-gray-400 text-sm mb-6">
            Our team will review your profile and get back to you at{' '}
            <span className="text-gray-700 font-medium">{email}</span> within 24 hours.
          </p>
          <div className="p-4 bg-purple-50 rounded-2xl text-left mb-6">
            <p className="text-xs font-semibold text-purple-700 mb-2">What happens next?</p>
            <ul className="space-y-1.5">
              {['Profile review by our team (24 hrs)', 'Verification call on your registered number', 'Listing goes live on EventEase', 'Start receiving booking requests!'].map((item) => (
                <li key={item} className="flex items-start gap-2 text-xs text-gray-600">
                  <CheckCircle2 className="w-3.5 h-3.5 text-purple-500 mt-0.5 flex-shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <button
            onClick={onClose}
            className="w-full py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-xl font-semibold hover:from-purple-700 hover:to-pink-700 transition-all shadow-md"
          >
            Go to Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm" onClick={onClose}>
      <div
        className="bg-white rounded-3xl shadow-2xl w-full max-w-lg max-h-[90vh] flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-purple-700 to-pink-600 px-6 py-5 text-white flex-shrink-0">
          <div className="flex items-start justify-between mb-4">
            <div>
              <p className="text-white/70 text-xs font-medium uppercase tracking-wider mb-0.5">Vendor Registration</p>
              <h2 className="text-xl font-bold">{serviceTitle}</h2>
            </div>
            <button
              onClick={onClose}
              className="w-8 h-8 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          {/* Step Indicator */}
          <StepIndicator current={step} total={totalSteps} />
          <div className="flex justify-between mt-2">
            {stepLabels.map((label, i) => (
              <span
                key={label}
                className={`text-xs font-medium ${i + 1 === step ? 'text-white' : 'text-white/50'}`}
              >
                {label}
              </span>
            ))}
          </div>
        </div>

        {/* Body */}
        <div className="overflow-y-auto flex-1 px-6 py-5">
          {/* ── Step 1: Basic Info ── */}
          {step === 1 && (
            <div className="space-y-4">
              <p className="text-gray-500 text-sm mb-4">Tell us a little about yourself and your business.</p>

              <Field label="Your Full Name" icon={<User className="w-4 h-4" />} required>
                <input
                  type="text"
                  placeholder="e.g. Arjun Sharma"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className={inputCls}
                />
                {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name}</p>}
              </Field>

              <Field label="Email Address" icon={<Mail className="w-4 h-4" />} required>
                <input
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className={inputCls}
                />
                {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email}</p>}
              </Field>

              <Field label="Mobile Number" icon={<Phone className="w-4 h-4" />} required hint="We'll use this for the verification call">
                <input
                  type="tel"
                  placeholder="10-digit mobile number"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
                  className={inputCls}
                />
                {errors.phone && <p className="text-xs text-red-500 mt-1">{errors.phone}</p>}
              </Field>

              <Field label="Business / Studio Name" icon={<Building2 className="w-4 h-4" />} required>
                <input
                  type="text"
                  placeholder="e.g. Arjun Kapoor Studios"
                  value={businessName}
                  onChange={(e) => setBusinessName(e.target.value)}
                  className={inputCls}
                />
                {errors.businessName && <p className="text-xs text-red-500 mt-1">{errors.businessName}</p>}
              </Field>
            </div>
          )}

          {/* ── Step 2: Service Details ── */}
          {step === 2 && (
            <div className="space-y-4">
              <p className="text-gray-500 text-sm mb-4">Tell us about your services and where you operate.</p>

              <div className="grid grid-cols-2 gap-3">
                <Field label="State" icon={<MapPin className="w-4 h-4" />} required>
                  <select
                    value={state}
                    onChange={(e) => setState(e.target.value)}
                    className={selectCls}
                  >
                    <option value="">Select state</option>
                    {INDIAN_STATES.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                  {errors.state && <p className="text-xs text-red-500 mt-1">{errors.state}</p>}
                </Field>

                <Field label="City" icon={<MapPin className="w-4 h-4" />} required>
                  <input
                    type="text"
                    placeholder="Your city"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className={inputCls}
                  />
                  {errors.city && <p className="text-xs text-red-500 mt-1">{errors.city}</p>}
                </Field>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <Field label="Experience" icon={<Briefcase className="w-4 h-4" />} required>
                  <select
                    value={experience}
                    onChange={(e) => setExperience(e.target.value)}
                    className={selectCls}
                  >
                    <option value="">Select</option>
                    {EXPERIENCE_OPTIONS.map((o) => <option key={o} value={o}>{o}</option>)}
                  </select>
                  {errors.experience && <p className="text-xs text-red-500 mt-1">{errors.experience}</p>}
                </Field>

                <Field label="Starting Price" icon={<IndianRupee className="w-4 h-4" />} required>
                  <select
                    value={priceRange}
                    onChange={(e) => setPriceRange(e.target.value)}
                    className={selectCls}
                  >
                    <option value="">Select</option>
                    {PRICE_OPTIONS.map((o) => <option key={o} value={o}>{o}</option>)}
                  </select>
                  {errors.priceRange && <p className="text-xs text-red-500 mt-1">{errors.priceRange}</p>}
                </Field>
              </div>

              <Field label="Your Specialties" icon={<Tag className="w-4 h-4" />} required hint="Select all that apply (min. 1)">
                <div className="flex flex-wrap gap-2 mt-1">
                  {specialties.map((spec) => (
                    <button
                      key={spec}
                      type="button"
                      onClick={() => toggleSpec(spec)}
                      className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-all ${
                        selectedSpecs.includes(spec)
                          ? 'bg-purple-600 text-white border-purple-600 shadow'
                          : 'bg-white text-gray-600 border-gray-200 hover:border-purple-400 hover:text-purple-700'
                      }`}
                    >
                      {spec}
                    </button>
                  ))}
                </div>
                {errors.specs && <p className="text-xs text-red-500 mt-1">{errors.specs}</p>}
              </Field>
            </div>
          )}

          {/* ── Step 3: Profile Setup ── */}
          {step === 3 && (
            <div className="space-y-4">
              <p className="text-gray-500 text-sm mb-4">Complete your profile to attract clients.</p>

              <Field
                label="About Your Business"
                icon={<FileText className="w-4 h-4" />}
                required
                hint={`${bio.length}/30 characters minimum`}
              >
                <textarea
                  placeholder="Describe your services, experience, and what makes you unique…"
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  rows={4}
                  className={inputCls + ' resize-none'}
                />
                {errors.bio && <p className="text-xs text-red-500 mt-1">{errors.bio}</p>}
              </Field>

              <Field label="Website / Portfolio Link" icon={<FileText className="w-4 h-4" />} hint="Optional — Instagram, portfolio, or website URL">
                <input
                  type="url"
                  placeholder="https://yourwebsite.com"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                  className={inputCls}
                />
              </Field>

              <Field label="Portfolio / Work Samples" icon={<Upload className="w-4 h-4" />} hint="Optional — Upload photos of your past work (max 5 files)">
                <label className="flex flex-col items-center justify-center w-full h-24 border-2 border-dashed border-purple-200 rounded-xl bg-purple-50 hover:bg-purple-100 cursor-pointer transition-colors">
                  <Upload className="w-6 h-6 text-purple-400 mb-1" />
                  <span className="text-xs text-purple-500 font-medium">Click to upload</span>
                  <span className="text-xs text-gray-400">PNG, JPG up to 5MB each</span>
                  <input type="file" className="hidden" multiple accept="image/*" />
                </label>
              </Field>

              {/* Summary card */}
              <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-4 border border-purple-100">
                <p className="text-xs font-bold text-purple-700 mb-3 uppercase tracking-wide">Registration Summary</p>
                <div className="space-y-1.5 text-xs text-gray-600">
                  <div className="flex justify-between"><span className="font-medium">Name:</span><span>{name}</span></div>
                  <div className="flex justify-between"><span className="font-medium">Business:</span><span>{businessName}</span></div>
                  <div className="flex justify-between"><span className="font-medium">Service:</span><span className="text-purple-600 font-semibold">{serviceTitle}</span></div>
                  <div className="flex justify-between"><span className="font-medium">Location:</span><span>{city}{state ? `, ${state}` : ''}</span></div>
                  <div className="flex justify-between"><span className="font-medium">Experience:</span><span>{experience}</span></div>
                  <div className="flex justify-between"><span className="font-medium">Starting Price:</span><span>{priceRange}</span></div>
                </div>
              </div>

              {/* Terms */}
              <label className="flex items-start gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={agreed}
                  onChange={(e) => setAgreed(e.target.checked)}
                  className="mt-0.5 accent-purple-600 w-4 h-4"
                />
                <span className="text-xs text-gray-500 leading-relaxed">
                  I agree to EventEase's{' '}
                  <span className="text-purple-600 underline cursor-pointer">Terms of Service</span> and{' '}
                  <span className="text-purple-600 underline cursor-pointer">Privacy Policy</span>. I confirm
                  all information provided is accurate.
                </span>
              </label>
              {errors.agreed && <p className="text-xs text-red-500">{errors.agreed}</p>}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-gray-100 flex items-center justify-between gap-3 flex-shrink-0 bg-gray-50">
          <button
            onClick={() => step > 1 ? setStep((s) => s - 1) : onClose()}
            className="flex items-center gap-1.5 px-5 py-2.5 text-gray-600 border border-gray-200 rounded-xl hover:bg-white transition-colors text-sm font-medium"
          >
            <ChevronLeft className="w-4 h-4" />
            {step === 1 ? 'Cancel' : 'Back'}
          </button>

          <div className="text-xs text-gray-400">Step {step} of {totalSteps}</div>

          <button
            onClick={handleNext}
            className="flex items-center gap-1.5 px-6 py-2.5 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-xl hover:from-purple-700 hover:to-pink-700 transition-all shadow-md font-semibold text-sm"
          >
            {step === totalSteps ? 'Submit Registration' : 'Next'}
            {step < totalSteps && <ChevronRight className="w-4 h-4" />}
          </button>
        </div>
      </div>
    </div>
  );
};

export default VendorSignup;
