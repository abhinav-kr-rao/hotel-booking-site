export interface Room {
    id: string;
    name: string;
    description: string;
    price: number;
    max_guests: number;
    amenities: string[];
    images: string[];
    size: string;
    bed_type: string;
    available: boolean;
    rating: number;
    view: string;
}

export interface BookingData {
    checkIn: Date;
    checkOut: Date;
    guests: number;
    rooms: SelectedRoom[];
    guestDetails: GuestDetails;
    totalPrice: number;
}

export interface SelectedRoom {
    roomId: string;
    roomName: string;
    quantity: number;
    pricePerNight: number;
}

export interface GuestDetails {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    address: string;
    city: string;
    country: string;
    zipCode: string;
    specialRequests?: string;
}

export interface Facility {
    id: string;
    name: string;
    description: string;
    icon: string;
    image: string;
}

export interface Review {
    id: string;
    guestName: string;
    rating: number;
    comment: string;
    date: string;
    verified: boolean;
}

export interface HotelInfo {
    name: string;
    description: string;
    address: string;
    phone: string;
    email: string;
    checkInTime: string;
    checkOutTime: string;
    amenities: string[];
}

// Authentication Types
export interface User {
    id: string;
    email: string;
    first_name?: string;
    last_name?: string;
    phone?: string;
    avatar?: string;
    role: 'guest' | 'admin';
    created_at: string;
    updated_at: string;
}

export interface AuthState {
    user: User | null;
    loading: boolean;
    error: string | null;
}

// Database Types
export interface DatabaseRoom extends Room {
    created_at: string;
    updated_at: string;
}

export interface DatabaseBooking {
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
}

export interface DatabaseReview extends Review {
    user_id: string;
    booking_id: string;
    created_at: string;
    updated_at: string;
}

// API Response Types
export interface ApiResponse<T> {
    data?: T;
    error?: string;
    message?: string;
}

export interface PaginatedResponse<T> {
    data: T[];
    count: number;
    page: number;
    limit: number;
    hasMore: boolean;
}

// Form Types
export interface LoginForm {
    email: string;
    password: string;
}

export interface RegisterForm {
    email: string;
    password: string;
    confirmPassword: string;
    firstName: string;
    lastName: string;
    phone?: string;
}

export interface ProfileUpdateForm {
    firstName: string;
    lastName: string;
    phone?: string;
    avatar?: File;
}
