// Core User Types
type UserRole = 'guest' | 'admin';

export interface User {
    id: string;
    email: string;
    first_name?: string;
    last_name?: string;
    phone?: string;
    avatar?: string;
    role: UserRole;
    created_at: string;
    updated_at: string;
}

// Room Types
export interface Room {
    id: string;
    name: string;
    description: string;
    price: number;
    maxGuests: number;
    amenities: string[];
    images: string[];
    size: string;
    bedType: string;
    available: boolean;
    created_at: string;
    updated_at: string;
}

// Guest Details
export interface GuestDetails {
    first_name: string;
    last_name: string;
    email: string;
    phone: string;
    address: string;
    city: string;
    country: string;
    zipCode: string;
    specialRequests?: string;
}

// Booking Types
export interface Booking {
    id: string;
    user_id: string;
    room_id: string;
    check_in: string;
    check_out: string;
    guests: number;
    total_price: number;
    status: 'pending' | 'confirmed' | 'cancelled' | 'completed';
    guest_details: GuestDetails;
    special_requests?: string;
    payment_status: 'pending' | 'paid' | 'failed' | 'refunded';
    payment_intent_id?: string;
    created_at: string;
    updated_at: string;
    // Relations
    user?: User;
    room?: Room;
}

// Content Management Types
export interface ContentItem {
    id: string;
    title: string;
    content: string;
    type: 'page' | 'image' | 'document';
    status: 'published' | 'draft';
    image_url?: string;
    file_size?: number;
    created_at: string;
    updated_at: string;
}

// Settings Types
export interface SettingsData {
    general: {
        hotelName: string;
        hotelEmail: string;
        hotelPhone: string;
        hotelAddress: string;
        currency: string;
        timezone: string;
    };
    booking: {
        maxAdvanceBooking: number;
        minStayLength: number;
        maxStayLength: number;
        checkInTime: string;
        checkOutTime: string;
        cancellationPolicy: string;
    };
    notifications: {
        emailNotifications: boolean;
        smsNotifications: boolean;
        bookingConfirmations: boolean;
        cancellationAlerts: boolean;
        paymentNotifications: boolean;
    };
    system: {
        maintenanceMode: boolean;
        debugMode: boolean;
        backupFrequency: string;
        dataRetention: number;
    };
}

// Review Types
export interface Review {
    id: string;
    user_id: string;
    booking_id: string;
    guest_name: string;
    rating: number;
    comment: string;
    date: string;
    verified: boolean;
    created_at: string;
    updated_at: string;
    // Relations
    user?: User;
    booking?: Booking;
}

// Admin Dashboard Analytics
export interface AdminDashboardStats {
    totalBookings: number;
    totalRevenue: number;
    occupancyRate: number;
    averageRating: number;
    newBookingsThisMonth: number;
    revenueThisMonth: number;
    totalGuests: number;
    availableRooms: number;
}

export interface BookingAnalytics {
    date: string;
    bookings: number;
    revenue: number;
    occupancy: number;
}

export interface RoomAnalytics {
    room_id: string;
    room_name: string;
    bookings_count: number;
    revenue: number;
    occupancy_rate: number;
    average_rating: number;
}

// API Response Types
export interface ApiResponse<T> {
    data?: T;
    error?: string;
    message?: string;
    success: boolean;
}

export interface PaginatedResponse<T> {
    data: T[];
    total: number;
    page: number;
    limit: number;
    totalPages: number;
}

// Form Types
export interface BookingForm {
    room_id: string;
    check_in: string;
    check_out: string;
    guests: number;
    guest_details: GuestDetails;
    special_requests?: string;
}

export interface CustomerForm {
    first_name: string;
    last_name: string;
    email: string;
    phone?: string;
}

// Filter and Search Types
export interface BookingFilters {
    status?: Booking['status'];
    dateFrom?: string;
    dateTo?: string;
    guestName?: string;
    roomId?: string;
}

export interface CustomerFilters {
    search?: string;
    role?: User['role'];
    dateFrom?: string;
    dateTo?: string;
}

export interface ContentFilters {
    type?: ContentItem['type'];
    status?: ContentItem['status'];
    search?: string;
}

// Navigation Types
export interface NavItem {
    name: string;
    href: string;
    icon: any; // Lucide React icon component
    badge?: number;
}

// Modal and UI State Types
export interface ModalState {
    isOpen: boolean;
    type?: 'create' | 'edit' | 'delete' | 'view';
    data?: any;
}

export interface LoadingState {
    isLoading: boolean;
    message?: string;
}

export interface ErrorState {
    hasError: boolean;
    message?: string;
    code?: string;
}

// File Upload Types
export interface FileUpload {
    file: File;
    progress: number;
    status: 'pending' | 'uploading' | 'success' | 'error';
    url?: string;
    error?: string;
}

// Notification Types
export interface Notification {
    id: string;
    type: 'success' | 'error' | 'warning' | 'info';
    title: string;
    message: string;
    timestamp: string;
    read: boolean;
}

// Calendar/Date Types
export interface DateRange {
    from: Date;
    to: Date;
}

export interface CalendarEvent {
    id: string;
    title: string;
    start: Date;
    end: Date;
    type: 'booking' | 'maintenance' | 'event';
    status?: string;
    color?: string;
}

// Payment Types (for future use)
export interface PaymentIntent {
    id: string;
    amount: number;
    currency: string;
    status: 'pending' | 'processing' | 'succeeded' | 'failed';
    client_secret: string;
}

export interface PaymentMethod {
    id: string;
    type: 'card' | 'bank_transfer';
    last4?: string;
    brand?: string;
    exp_month?: number;
    exp_year?: number;
}

// Audit Log Types
export interface AuditLog {
    id: string;
    user_id: string;
    action: string;
    resource: string;
    resource_id: string;
    details: Record<string, any>;
    ip_address?: string;
    user_agent?: string;
    created_at: string;
}

// System Status Types
export interface SystemStatus {
    database: 'healthy' | 'degraded' | 'down';
    storage: 'healthy' | 'degraded' | 'down';
    email: 'healthy' | 'degraded' | 'down';
    payments: 'healthy' | 'degraded' | 'down';
    overall: 'operational' | 'degraded' | 'down';
    last_updated: string;
}

// Job Opening Types
export interface JobOpening {
    id: string;
    title: string;
    department: string;
    type: 'full-time' | 'part-time' | 'contract' | 'internship';
    location: string;
    salary_range?: string;
    description: string;
    requirements: string[];
    responsibilities: string[];
    benefits: string[];
    status: 'active' | 'closed' | 'draft';
    posted_date: string;
    closing_date?: string;
    created_at: string;
    updated_at: string;
}

export interface JobApplication {
    id: string;
    job_id: string;
    applicant_name: string;
    applicant_email: string;
    applicant_phone: string;
    resume_url: string;
    cover_letter: string;
    status: 'submitted' | 'reviewing' | 'interview' | 'rejected' | 'hired';
    applied_date: string;
    notes?: string;
}
