import { createClient } from '@/app/utils/supabase/client';
import { DatabaseRoom, DatabaseBooking, DatabaseReview } from '@/app/types';

const supabase = createClient();

// Room related functions
export async function getRooms(): Promise<DatabaseRoom[]> {
    const { data, error } = await supabase
        .from('rooms')
        .select('*')
        .eq('available', true)
        .order('price', { ascending: true });

    if (error) {
        console.error('Error fetching rooms:', error);
        throw new Error('Failed to fetch rooms');
    }

    return data || [];
}

export async function getRoomById(id: string): Promise<DatabaseRoom | null> {
    const { data, error } = await supabase
        .from('rooms')
        .select('*')
        .eq('id', id)
        .single();

    if (error) {
        console.error('Error fetching room:', error);
        return null;
    }

    return data;
}

export async function searchRooms(
    checkIn: Date,
    checkOut: Date,
    guests: number
): Promise<DatabaseRoom[]> {
    // This is a simplified version - in a real app, you'd need to check for booking conflicts
    const { data, error } = await supabase
        .from('rooms')
        .select('*')
        .eq('available', true)
        .gte('maxGuests', guests)
        .order('price', { ascending: true });

    if (error) {
        console.error('Error searching rooms:', error);
        throw new Error('Failed to search rooms');
    }

    return data || [];
}

// Booking related functions
export async function createBooking(bookingData: Omit<DatabaseBooking, 'id' | 'created_at' | 'updated_at'>): Promise<DatabaseBooking> {
    const { data, error } = await supabase
        .from('bookings')
        .insert({
            ...bookingData,
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString(),
        })
        .select()
        .single();

    if (error) {
        console.error('Error creating booking:', error);
        throw new Error('Failed to create booking');
    }

    return data;
}

export async function getUserBookings(userId: string): Promise<DatabaseBooking[]> {
    const { data, error } = await supabase
        .from('bookings')
        .select(`
            *,
            rooms (
                name,
                images
            )
        `)
        .eq('user_id', userId)
        .order('created_at', { ascending: false });

    if (error) {
        console.error('Error fetching user bookings:', error);
        throw new Error('Failed to fetch bookings');
    }

    return data || [];
}

export async function updateBookingStatus(
    bookingId: string,
    status: 'pending' | 'confirmed' | 'cancelled' | 'completed'
): Promise<void> {
    const { error } = await supabase
        .from('bookings')
        .update({
            status,
            updated_at: new Date().toISOString(),
        })
        .eq('id', bookingId);

    if (error) {
        console.error('Error updating booking status:', error);
        throw new Error('Failed to update booking status');
    }
}

// Review related functions
export async function createReview(review: Omit<DatabaseReview, 'id' | 'created_at' | 'updated_at'>): Promise<DatabaseReview> {
    const { data, error } = await supabase
        .from('reviews')
        .insert({
            ...review,
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString(),
        })
        .select()
        .single();

    if (error) {
        console.error('Error creating review:', error);
        throw new Error('Failed to create review');
    }

    return data;
}

export async function getReviews(limit: number = 10): Promise<DatabaseReview[]> {
    const { data, error } = await supabase
        .from('reviews')
        .select(`
            *,
            profiles!reviews_user_id_fkey (
                first_name,
                last_name
            )
        `)
        .eq('verified', true)
        .order('created_at', { ascending: false })
        .limit(limit);

    if (error) {
        console.error('Error fetching reviews:', error);
        throw new Error('Failed to fetch reviews');
    }

    return data || [];
}

// User profile functions
export async function updateUserProfile(userId: string, profileData: {
    first_name?: string;
    last_name?: string;
    phone?: string;
    avatar_url?: string;
}): Promise<void> {
    const { error } = await supabase
        .from('profiles')
        .update({
            ...profileData,
            updated_at: new Date().toISOString(),
        })
        .eq('id', userId);

    if (error) {
        console.error('Error updating profile:', error);
        throw new Error('Failed to update profile');
    }
}

// Check room availability
export async function checkRoomAvailability(
    roomId: string,
    checkIn: Date,
    checkOut: Date
): Promise<boolean> {
    const { data, error } = await supabase
        .from('bookings')
        .select('id')
        .eq('room_id', roomId)
        .neq('status', 'cancelled')
        .or(`check_in.lte.${checkOut.toISOString()},check_out.gte.${checkIn.toISOString()}`);

    if (error) {
        console.error('Error checking availability:', error);
        return false;
    }

    return data.length === 0; // Room is available if no conflicting bookings
}
