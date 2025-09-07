'use client';

import { useState, useEffect } from 'react';
import DashboardLayout from '@/app/components/layout/DashboardLayout';
import { Booking } from '@/app/types';
import {
    Search,
    Filter,
    Calendar,
    User,
    Clock,
    DollarSign,
    CheckCircle,
    XCircle,
    AlertCircle,
    Plus,
    Eye
} from 'lucide-react';

export default function BookingsPage() {
    const [bookings, setBookings] = useState<Booking[]>([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState<string>('all');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    // Load bookings on mount
    useEffect(() => {
        loadBookings();
    }, []);

    const loadBookings = async () => {
        console.log('BookingsPage: Loading bookings...');
        setIsLoading(true);
        setError(null);

        try {
            // Mock data for development
            const mockBookings: Booking[] = [
                {
                    id: 'booking-1',
                    user_id: 'user-1',
                    room_id: 'room-1',
                    check_in: '2024-03-15',
                    check_out: '2024-03-18',
                    guests: 2,
                    total_price: 450,
                    status: 'confirmed',
                    guest_details: {
                        first_name: 'John',
                        last_name: 'Doe',
                        email: 'john.doe@example.com',
                        phone: '+1 (555) 123-4567',
                        address: '123 Main St',
                        city: 'New York',
                        country: 'USA',
                        zipCode: '10001',
                    },
                    special_requests: 'Late check-in requested',
                    payment_status: 'paid',
                    created_at: '2024-01-15T10:30:00Z',
                    updated_at: '2024-01-15T10:30:00Z',
                },
                {
                    id: 'booking-2',
                    user_id: 'user-2',
                    room_id: 'room-2',
                    check_in: '2024-04-01',
                    check_out: '2024-04-05',
                    guests: 1,
                    total_price: 600,
                    status: 'pending',
                    guest_details: {
                        first_name: 'Jane',
                        last_name: 'Smith',
                        email: 'jane.smith@example.com',
                        phone: '+1 (555) 987-6543',
                        address: '456 Oak Ave',
                        city: 'Los Angeles',
                        country: 'USA',
                        zipCode: '90210',
                    },
                    payment_status: 'pending',
                    created_at: '2024-01-20T14:20:00Z',
                    updated_at: '2024-01-20T14:20:00Z',
                },
                {
                    id: 'booking-3',
                    user_id: 'user-3',
                    room_id: 'room-3',
                    check_in: '2024-02-10',
                    check_out: '2024-02-14',
                    guests: 4,
                    total_price: 800,
                    status: 'completed',
                    guest_details: {
                        first_name: 'Mike',
                        last_name: 'Johnson',
                        email: 'mike.johnson@example.com',
                        phone: '+1 (555) 456-7890',
                        address: '789 Pine St',
                        city: 'Chicago',
                        country: 'USA',
                        zipCode: '60601',
                    },
                    special_requests: 'Extra towels',
                    payment_status: 'paid',
                    created_at: '2024-01-25T16:45:00Z',
                    updated_at: '2024-02-14T11:00:00Z',
                },
                {
                    id: 'booking-4',
                    user_id: 'user-4',
                    room_id: 'room-1',
                    check_in: '2024-03-20',
                    check_out: '2024-03-22',
                    guests: 2,
                    total_price: 300,
                    status: 'cancelled',
                    guest_details: {
                        first_name: 'Sarah',
                        last_name: 'Wilson',
                        email: 'sarah.wilson@example.com',
                        phone: '+1 (555) 234-5678',
                        address: '321 Elm St',
                        city: 'Miami',
                        country: 'USA',
                        zipCode: '33101',
                    },
                    payment_status: 'refunded',
                    created_at: '2024-02-01T09:15:00Z',
                    updated_at: '2024-02-15T14:30:00Z',
                },
            ];

            setBookings(mockBookings);
            console.log('BookingsPage: Bookings loaded successfully');
        } catch (error) {
            console.error('BookingsPage: Error loading bookings:', error);
            setError('Failed to load bookings');
        } finally {
            setIsLoading(false);
        }
    };

    const filteredBookings = bookings.filter(booking => {
        const guestName = `${booking.guest_details.first_name} ${booking.guest_details.last_name}`;
        const matchesSearch =
            guestName.toLowerCase().includes(searchTerm.toLowerCase()) ||
            booking.guest_details.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
            booking.id.toLowerCase().includes(searchTerm.toLowerCase());

        const matchesStatus = statusFilter === 'all' || booking.status === statusFilter;

        return matchesSearch && matchesStatus;
    });

    const updateBookingStatus = async (bookingId: string, newStatus: Booking['status']) => {
        console.log('BookingsPage: Updating booking status:', bookingId, newStatus);

        try {
            setBookings(prev =>
                prev.map(booking =>
                    booking.id === bookingId
                        ? { ...booking, status: newStatus, updated_at: new Date().toISOString() }
                        : booking
                )
            );
        } catch (error) {
            console.error('BookingsPage: Error updating booking status:', error);
            setError('Failed to update booking status');
        }
    };

    const getStatusIcon = (status: Booking['status']) => {
        switch (status) {
            case 'confirmed':
                return <CheckCircle className="h-5 w-5 text-green-500" />;
            case 'pending':
                return <AlertCircle className="h-5 w-5 text-yellow-500" />;
            case 'cancelled':
                return <XCircle className="h-5 w-5 text-red-500" />;
            case 'completed':
                return <CheckCircle className="h-5 w-5 text-blue-500" />;
            default:
                return <AlertCircle className="h-5 w-5 text-gray-500" />;
        }
    };

    const getStatusColor = (status: Booking['status']) => {
        switch (status) {
            case 'confirmed':
                return 'bg-green-100 text-green-800';
            case 'pending':
                return 'bg-yellow-100 text-yellow-800';
            case 'cancelled':
                return 'bg-red-100 text-red-800';
            case 'completed':
                return 'bg-blue-100 text-blue-800';
            default:
                return 'bg-gray-100 text-gray-800';
        }
    };

    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric'
        });
    };

    const calculateNights = (checkIn: string, checkOut: string) => {
        const start = new Date(checkIn);
        const end = new Date(checkOut);
        return Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
    };

    return (
        <DashboardLayout>
            <div className="flex-1 overflow-auto">
                <div className="p-8">
                    {/* Header */}
                    <div className="mb-8">
                        <h1 className="text-3xl font-bold text-gray-900">Bookings</h1>
                        <p className="mt-2 text-gray-600">Manage hotel reservations and guest bookings</p>
                    </div>

                    {/* Search and Filters */}
                    <div className="mb-6 flex flex-col sm:flex-row gap-4">
                        <div className="relative flex-1">
                            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                            <input
                                type="text"
                                placeholder="Search bookings..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            />
                        </div>
                        <div className="flex items-center gap-2">
                            <Filter className="h-5 w-5 text-gray-400" />
                            <select
                                value={statusFilter}
                                onChange={(e) => setStatusFilter(e.target.value)}
                                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            >
                                <option value="all">All Status</option>
                                <option value="pending">Pending</option>
                                <option value="confirmed">Confirmed</option>
                                <option value="completed">Completed</option>
                                <option value="cancelled">Cancelled</option>
                            </select>
                        </div>
                        <button
                            onClick={() => {
                                // Add new booking logic
                                console.log('Add new booking clicked');
                            }}
                            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center gap-2"
                        >
                            <Plus className="h-4 w-4" />
                            Add Booking
                        </button>
                    </div>

                    {/* Error Display */}
                    {error && (
                        <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
                            <p className="text-red-800">{error}</p>
                        </div>
                    )}

                    {/* Stats Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
                        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
                            <div className="flex items-center">
                                <Calendar className="h-8 w-8 text-blue-600" />
                                <div className="ml-4">
                                    <p className="text-sm font-medium text-gray-600">Total Bookings</p>
                                    <p className="text-2xl font-bold text-gray-900">{bookings.length}</p>
                                </div>
                            </div>
                        </div>
                        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
                            <div className="flex items-center">
                                <CheckCircle className="h-8 w-8 text-green-600" />
                                <div className="ml-4">
                                    <p className="text-sm font-medium text-gray-600">Confirmed</p>
                                    <p className="text-2xl font-bold text-gray-900">
                                        {bookings.filter(b => b.status === 'confirmed').length}
                                    </p>
                                </div>
                            </div>
                        </div>
                        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
                            <div className="flex items-center">
                                <AlertCircle className="h-8 w-8 text-yellow-600" />
                                <div className="ml-4">
                                    <p className="text-sm font-medium text-gray-600">Pending</p>
                                    <p className="text-2xl font-bold text-gray-900">
                                        {bookings.filter(b => b.status === 'pending').length}
                                    </p>
                                </div>
                            </div>
                        </div>
                        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
                            <div className="flex items-center">
                                <DollarSign className="h-8 w-8 text-purple-600" />
                                <div className="ml-4">
                                    <p className="text-sm font-medium text-gray-600">Total Revenue</p>
                                    <p className="text-2xl font-bold text-gray-900">
                                        ${bookings.filter(b => b.status === 'completed' || b.status === 'confirmed')
                                            .reduce((sum, b) => sum + b.total_price, 0).toLocaleString()}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Bookings Table */}
                    {isLoading ? (
                        <div className="text-center py-12">
                            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
                            <p className="mt-4 text-gray-600">Loading bookings...</p>
                        </div>
                    ) : filteredBookings.length === 0 ? (
                        <div className="text-center py-12">
                            <Calendar className="mx-auto h-12 w-12 text-gray-400" />
                            <h3 className="mt-2 text-sm font-medium text-gray-900">No bookings found</h3>
                            <p className="mt-1 text-sm text-gray-500">
                                {searchTerm || statusFilter !== 'all'
                                    ? 'Try adjusting your search or filters.'
                                    : 'Get started by adding a new booking.'}
                            </p>
                        </div>
                    ) : (
                        <div className="bg-white shadow-sm rounded-lg border border-gray-200 overflow-hidden">
                            <div className="overflow-x-auto">
                                <table className="min-w-full divide-y divide-gray-200">
                                    <thead className="bg-gray-50">
                                        <tr>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                                Booking
                                            </th>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                                Guest
                                            </th>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                                Dates
                                            </th>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                                Details
                                            </th>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                                Status
                                            </th>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                                Amount
                                            </th>
                                            <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                                                Actions
                                            </th>
                                        </tr>
                                    </thead>
                                    <tbody className="bg-white divide-y divide-gray-200">
                                        {filteredBookings.map((booking) => (
                                            <tr key={booking.id} className="hover:bg-gray-50">
                                                <td className="px-6 py-4 whitespace-nowrap">
                                                    <div className="flex items-center">
                                                        {getStatusIcon(booking.status)}
                                                        <div className="ml-3">
                                                            <p className="text-sm font-medium text-gray-900">#{booking.id}</p>
                                                            <p className="text-sm text-gray-500">
                                                                {formatDate(booking.created_at)}
                                                            </p>
                                                        </div>
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap">
                                                    <div className="flex items-center">
                                                        <div className="h-10 w-10 rounded-full bg-gray-200 flex items-center justify-center">
                                                            <User className="h-5 w-5 text-gray-500" />
                                                        </div>
                                                        <div className="ml-3">
                                                            <p className="text-sm font-medium text-gray-900">
                                                                {booking.guest_details.first_name} {booking.guest_details.last_name}
                                                            </p>
                                                            <p className="text-sm text-gray-500">{booking.guest_details.email}</p>
                                                        </div>
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap">
                                                    <div className="text-sm text-gray-900">
                                                        <div className="flex items-center gap-1">
                                                            <Calendar className="h-4 w-4" />
                                                            {formatDate(booking.check_in)}
                                                        </div>
                                                        <div className="flex items-center gap-1 mt-1">
                                                            <Clock className="h-4 w-4" />
                                                            {formatDate(booking.check_out)}
                                                        </div>
                                                        <p className="text-xs text-gray-500 mt-1">
                                                            {calculateNights(booking.check_in, booking.check_out)} nights
                                                        </p>
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                                    <div>
                                                        <p>{booking.guests} guests</p>
                                                        <p className="text-xs">Room #{booking.room_id}</p>
                                                        {booking.special_requests && (
                                                            <p className="text-xs mt-1 italic">{booking.special_requests}</p>
                                                        )}
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap">
                                                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium capitalize ${getStatusColor(booking.status)}`}>
                                                        {booking.status}
                                                    </span>
                                                    <p className="text-xs text-gray-500 mt-1">{booking.payment_status}</p>
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                                                    ${booking.total_price.toLocaleString()}
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                                    <div className="flex items-center justify-end gap-2">
                                                        {booking.status === 'pending' && (
                                                            <>
                                                                <button
                                                                    onClick={() => updateBookingStatus(booking.id, 'confirmed')}
                                                                    className="text-green-600 hover:text-green-900 text-xs px-2 py-1 border border-green-300 rounded"
                                                                >
                                                                    Confirm
                                                                </button>
                                                                <button
                                                                    onClick={() => updateBookingStatus(booking.id, 'cancelled')}
                                                                    className="text-red-600 hover:text-red-900 text-xs px-2 py-1 border border-red-300 rounded"
                                                                >
                                                                    Cancel
                                                                </button>
                                                            </>
                                                        )}
                                                        {booking.status === 'confirmed' && (
                                                            <button
                                                                onClick={() => updateBookingStatus(booking.id, 'completed')}
                                                                className="text-blue-600 hover:text-blue-900 text-xs px-2 py-1 border border-blue-300 rounded"
                                                            >
                                                                Complete
                                                            </button>
                                                        )}
                                                        <button className="text-gray-600 hover:text-gray-900">
                                                            <Eye className="h-4 w-4" />
                                                        </button>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </DashboardLayout>
    );
}