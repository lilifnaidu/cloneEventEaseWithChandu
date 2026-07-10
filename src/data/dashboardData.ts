// ─── Customer Dashboard Mock Data ─────────────────────────────────────────────

export interface CustomerBooking {
  id: string;
  vendorName: string;
  vendorImage: string;
  service: string;
  package: string;
  eventDate: string;
  eventType: string;
  location: string;
  amount: string;
  status: 'confirmed' | 'pending' | 'completed' | 'cancelled';
  bookedOn: string;
}

export interface SavedVendor {
  id: string;
  name: string;
  image: string;
  coverImage: string;
  service: string;
  rating: number;
  reviewCount: number;
  priceRange: string;
  location: string;
  verified: boolean;
}

export interface CustomerProfile {
  name: string;
  email: string;
  phone: string;
  city: string;
  avatar: string;
  memberSince: string;
  upcomingEvents: number;
  completedEvents: number;
  totalSpent: string;
}

export const customerProfile: CustomerProfile = {
  name: 'Priya Sharma',
  email: 'priya.sharma@gmail.com',
  phone: '+91 98765 43210',
  city: 'Mumbai, Maharashtra',
  avatar: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=200',
  memberSince: 'January 2023',
  upcomingEvents: 2,
  completedEvents: 5,
  totalSpent: '₹3,45,000',
};

export const customerBookings: CustomerBooking[] = [
  {
    id: 'bk-001',
    vendorName: 'Arjun Kapoor Studios',
    vendorImage: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=200',
    service: 'Photography & Videography',
    package: 'Platinum Package',
    eventDate: '2026-08-15',
    eventType: 'Wedding',
    location: 'Mumbai, Maharashtra',
    amount: '₹1,50,000',
    status: 'confirmed',
    bookedOn: '2026-06-10',
  },
  {
    id: 'bk-002',
    vendorName: 'Royal Decor Events',
    vendorImage: 'https://images.pexels.com/photos/1190297/pexels-photo-1190297.jpeg?auto=compress&cs=tinysrgb&w=200',
    service: 'Decoration & Floral',
    package: 'Grand Package',
    eventDate: '2026-08-15',
    eventType: 'Wedding',
    location: 'Mumbai, Maharashtra',
    amount: '₹85,000',
    status: 'pending',
    bookedOn: '2026-06-15',
  },
  {
    id: 'bk-003',
    vendorName: 'Spice Garden Catering',
    vendorImage: 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=200',
    service: 'Catering & Food',
    package: 'Premium Veg Menu',
    eventDate: '2026-09-20',
    eventType: 'Birthday Party',
    location: 'Pune, Maharashtra',
    amount: '₹45,000',
    status: 'pending',
    bookedOn: '2026-07-01',
  },
  {
    id: 'bk-004',
    vendorName: 'Melody Makers Band',
    vendorImage: 'https://images.pexels.com/photos/167636/pexels-photo-167636.jpeg?auto=compress&cs=tinysrgb&w=200',
    service: 'Music & Entertainment',
    package: 'Full Evening Show',
    eventDate: '2025-12-31',
    eventType: 'Corporate Party',
    location: 'Delhi, NCR',
    amount: '₹60,000',
    status: 'completed',
    bookedOn: '2025-11-01',
  },
  {
    id: 'bk-005',
    vendorName: 'Priya Lens Works',
    vendorImage: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=200',
    service: 'Photography & Videography',
    package: 'Gold Package',
    eventDate: '2025-10-05',
    eventType: 'Engagement',
    location: 'Mumbai, Maharashtra',
    amount: '₹55,000',
    status: 'completed',
    bookedOn: '2025-09-01',
  },
];

export const savedVendors: SavedVendor[] = [
  {
    id: 'sv-1',
    name: 'Arjun Kapoor Studios',
    image: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=200',
    coverImage: 'https://images.pexels.com/photos/1616403/pexels-photo-1616403.jpeg?auto=compress&cs=tinysrgb&w=600',
    service: 'Photography & Videography',
    rating: 4.9,
    reviewCount: 342,
    priceRange: '₹40,000 – ₹1,50,000',
    location: 'Mumbai, Maharashtra',
    verified: true,
  },
  {
    id: 'sv-2',
    name: 'Dream Decor Studio',
    image: 'https://images.pexels.com/photos/1036623/pexels-photo-1036623.jpeg?auto=compress&cs=tinysrgb&w=200',
    coverImage: 'https://images.pexels.com/photos/1729931/pexels-photo-1729931.jpeg?auto=compress&cs=tinysrgb&w=600',
    service: 'Decoration & Floral',
    rating: 4.7,
    reviewCount: 218,
    priceRange: '₹25,000 – ₹90,000',
    location: 'Delhi, NCR',
    verified: true,
  },
  {
    id: 'sv-3',
    name: 'Flavours of India',
    image: 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=200',
    coverImage: 'https://images.pexels.com/photos/958545/pexels-photo-958545.jpeg?auto=compress&cs=tinysrgb&w=600',
    service: 'Catering & Food',
    rating: 4.8,
    reviewCount: 195,
    priceRange: '₹15,000 – ₹80,000',
    location: 'Bangalore, Karnataka',
    verified: false,
  },
];

// ─── Vendor Dashboard Mock Data ────────────────────────────────────────────────

export interface VendorBookingRequest {
  id: string;
  customerName: string;
  customerAvatar: string;
  eventType: string;
  eventDate: string;
  location: string;
  packageName: string;
  amount: string;
  status: 'new' | 'confirmed' | 'completed' | 'declined';
  requestedOn: string;
  message?: string;
}

export interface VendorStats {
  totalRevenue: string;
  revenueChange: number;
  bookingsThisMonth: number;
  bookingsChange: number;
  profileViews: number;
  viewsChange: number;
  avgRating: number;
  totalReviews: number;
  responseRate: number;
  repeatCustomers: number;
}

export interface MonthlyData {
  month: string;
  bookings: number;
  revenue: number;
}

export const vendorStats: VendorStats = {
  totalRevenue: '₹8,40,000',
  revenueChange: 18,
  bookingsThisMonth: 18,
  bookingsChange: 12,
  profileViews: 2340,
  viewsChange: 24,
  avgRating: 4.9,
  totalReviews: 342,
  responseRate: 98,
  repeatCustomers: 72,
};

export const vendorBookingRequests: VendorBookingRequest[] = [
  {
    id: 'vbk-001',
    customerName: 'Ananya & Rohit',
    customerAvatar: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=100',
    eventType: 'Wedding',
    eventDate: '2026-11-22',
    location: 'Mumbai, Maharashtra',
    packageName: 'Platinum Package',
    amount: '₹1,50,000',
    status: 'new',
    requestedOn: '2026-07-04',
    message: 'We are looking for a wedding photographer for our 2-day function. Would love to discuss details.',
  },
  {
    id: 'vbk-002',
    customerName: 'Kavya Reddy',
    customerAvatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=100',
    eventType: 'Engagement',
    eventDate: '2026-09-05',
    location: 'Hyderabad, Telangana',
    packageName: 'Gold Package',
    amount: '₹80,000',
    status: 'new',
    requestedOn: '2026-07-03',
    message: 'Looking for pre-wedding and engagement shoot. Please let me know availability.',
  },
  {
    id: 'vbk-003',
    customerName: 'Ravi & Sunita',
    customerAvatar: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=100',
    eventType: 'Anniversary Party',
    eventDate: '2026-08-20',
    location: 'Pune, Maharashtra',
    packageName: 'Silver Package',
    amount: '₹40,000',
    status: 'confirmed',
    requestedOn: '2026-06-28',
  },
  {
    id: 'vbk-004',
    customerName: 'Mehta Family',
    customerAvatar: 'https://images.pexels.com/photos/1036623/pexels-photo-1036623.jpeg?auto=compress&cs=tinysrgb&w=100',
    eventType: 'Wedding',
    eventDate: '2026-08-15',
    location: 'Mumbai, Maharashtra',
    packageName: 'Platinum Package',
    amount: '₹1,50,000',
    status: 'confirmed',
    requestedOn: '2026-06-10',
  },
  {
    id: 'vbk-005',
    customerName: 'Priya Sharma',
    customerAvatar: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=100',
    eventType: 'Corporate Event',
    eventDate: '2025-12-15',
    location: 'Delhi, NCR',
    packageName: 'Gold Package',
    amount: '₹80,000',
    status: 'completed',
    requestedOn: '2025-11-01',
  },
];

export const monthlyData: MonthlyData[] = [
  { month: 'Jan', bookings: 8, revenue: 480000 },
  { month: 'Feb', bookings: 10, revenue: 620000 },
  { month: 'Mar', bookings: 14, revenue: 890000 },
  { month: 'Apr', bookings: 12, revenue: 720000 },
  { month: 'May', bookings: 16, revenue: 980000 },
  { month: 'Jun', bookings: 15, revenue: 860000 },
  { month: 'Jul', bookings: 18, revenue: 1020000 },
];

export const serviceBreakdown = [
  { label: 'Wedding', value: 58, color: '#9333ea' },
  { label: 'Pre-wedding', value: 22, color: '#ec4899' },
  { label: 'Engagement', value: 12, color: '#f59e0b' },
  { label: 'Corporate', value: 8, color: '#10b981' },
];

export const vendorNotifications = [
  { id: 'n1', type: 'booking', text: 'New booking request from Ananya & Rohit', time: '2 hours ago', read: false },
  { id: 'n2', type: 'review', text: 'Priya Sharma left a 5-star review', time: '1 day ago', read: false },
  { id: 'n3', type: 'booking', text: 'Kavya Reddy sent a booking request', time: '1 day ago', read: true },
  { id: 'n4', type: 'payment', text: 'Payment of ₹40,000 received from Ravi & Sunita', time: '3 days ago', read: true },
];
