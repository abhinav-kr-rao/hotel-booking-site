'use client';

import { useState, useEffect } from 'react';
import DashboardLayout from '@/app/components/layout/DashboardLayout';
import { User, Booking } from '@/app/utils/types';
import {
    Search,
    Plus,
    Edit,
    Trash2,
    Mail,
    Phone,
    Calendar,
    MapPin,
    User as UserIcon
} from 'lucide-react';

export default function CustomersPage() {
    const [customers, setCustomers] = useState<User[]>([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [selectedCustomer, setSelectedCustomer] = useState<User | null>(null);
    const [showModal, setShowModal] = useState(false);
    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const [customerToDelete, setCustomerToDelete] = useState<User | null>(null);
    const [customerBookings, setCustomerBookings] = useState<Record<string, Booking[]>>({});

    // Load customers on mount
    useEffect(() => {
        loadCustomers();
    }, []);

    const loadCustomers = async () => {
        console.log('CustomersPage: Loading customers...');
        setIsLoading(true);
        setError(null);

        try {
            // Mock data for development
            const mockCustomers: User[] = [
                {
                    id: '1',
                    email: 'john.doe@example.com',
                    firstName: 'John',
                    lastName: 'Doe',
                    phone: '+1 (555) 123-4567',
                    role: 'guest',
                    created_at: '2024-01-15T10:30:00Z',
                    updated_at: '2024-01-15T10:30:00Z',
                },
                {
                    id: '2',
                    email: 'jane.smith@example.com',
                    firstName: 'Jane',
                    lastName: 'Smith',
                    phone: '+1 (555) 987-6543',
                    role: 'guest',
                    created_at: '2024-01-20T14:20:00Z',
                    updated_at: '2024-01-20T14:20:00Z',
                },
                {
                    id: '3',
                    email: 'mike.johnson@example.com',
                    firstName: 'Mike',
                    lastName: 'Johnson',
                    phone: '+1 (555) 456-7890',
                    role: 'guest',
                    created_at: '2024-02-01T09:15:00Z',
                    updated_at: '2024-02-01T09:15:00Z',
                },
            ];

            // Mock bookings data
            const mockBookings: Record<string, Booking[]> = {
                '1': [
                    {
                        id: 'booking-1',
                        user_id: '1',
                        room_id: 'room-1',
                        check_in: '2024-03-15',
                        check_out: '2024-03-18',
                        guests: 2,
                        total_price: 450,
                        status: 'confirmed',
                        guest_details: {
                            firstName: 'John',
                            lastName: 'Doe',
                            email: 'john.doe@example.com',
                            phone: '+1 (555) 123-4567',
                            address: '123 Main St',
                            city: 'New York',
                            country: 'USA',
                            zipCode: '10001',
                        },
                        payment_status: 'paid',
                        created_at: '2024-01-15T10:30:00Z',
                        updated_at: '2024-01-15T10:30:00Z',
                    },
                ],
                '2': [
                    {
                        id: 'booking-2',
                        user_id: '2',
                        room_id: 'room-2',
                        check_in: '2024-04-01',
                        check_out: '2024-04-05',
                        guests: 1,
                        total_price: 600,
                        status: 'pending',
                        guest_details: {
                            firstName: 'Jane',
                            lastName: 'Smith',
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
                ],
            };

            setCustomers(mockCustomers);
            setCustomerBookings(mockBookings);
            console.log('CustomersPage: Customers loaded successfully');
        } catch (error) {
            console.error('CustomersPage: Error loading customers:', error);
            setError('Failed to load customers');
        } finally {
            setIsLoading(false);
        }
    };

    const filteredCustomers = customers.filter(customer =>
        customer.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        `${customer.firstName} ${customer.lastName}`.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (customer.phone && customer.phone.includes(searchTerm))
    );

    const handleEditCustomer = (customer: User) => {
        setSelectedCustomer(customer);
        setShowModal(true);
    };

    const handleDeleteCustomer = (customer: User) => {
        setCustomerToDelete(customer);
        setShowDeleteModal(true);
    };

    const confirmDelete = async () => {
        if (!customerToDelete) return;

        try {
            // In real implementation, make API call to delete customer
            setCustomers(customers.filter(c => c.id !== customerToDelete.id));
            console.log('CustomersPage: Customer deleted:', customerToDelete.email);
        } catch (error) {
            console.error('CustomersPage: Error deleting customer:', error);
            setError('Failed to delete customer');
        } finally {
            setShowDeleteModal(false);
            setCustomerToDelete(null);
        }
    };

    const getCustomerStats = (customerId: string) => {
        const bookings = customerBookings[customerId] || [];
        return {
            totalBookings: bookings.length,
            totalSpent: bookings.reduce((sum, booking) => sum + booking.total_price, 0),
            lastBooking: bookings.length > 0 ? bookings[bookings.length - 1].created_at : null,
        };
    };

    return (
        <DashboardLayout>
            <div className="flex-1 overflow-auto">
                <div className="p-8">
                    {/* Header */}
                    <div className="mb-8">
                        <h1 className="text-3xl font-bold text-gray-900">Customers</h1>
                        <p className="mt-2 text-gray-600">Manage your hotel customers and their information</p>
                    </div>

                    {/* Search and Actions */}
                    <div className="mb-6 flex flex-col sm:flex-row gap-4">
                        <div className="relative flex-1">
                            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                            <input
                                type="text"
                                placeholder="Search customers..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            />
                        </div>
                        <button
                            onClick={() => {
                                setSelectedCustomer(null);
                                setShowModal(true);
                            }}
                            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center gap-2"
                        >
                            <Plus className="h-4 w-4" />
                            Add Customer
                        </button>
                    </div>

                    {/* Error Display */}
                    {error && (
                        <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
                            <p className="text-red-800">{error}</p>
                        </div>
                    )}

                    {/* Customers Grid */}
                    {isLoading ? (
                        <div className="text-center py-12">
                            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
                            <p className="mt-4 text-gray-600">Loading customers...</p>
                        </div>
                    ) : filteredCustomers.length === 0 ? (
                        <div className="text-center py-12">
                            <UserIcon className="mx-auto h-12 w-12 text-gray-400" />
                            <h3 className="mt-2 text-sm font-medium text-gray-900">No customers found</h3>
                            <p className="mt-1 text-sm text-gray-500">
                                {searchTerm ? 'Try adjusting your search terms.' : 'Get started by adding a new customer.'}
                            </p>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {filteredCustomers.map((customer) => {
                                const stats = getCustomerStats(customer.id);
                                return (
                                    <div key={customer.id} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                                        <div className="flex items-start justify-between">
                                            <div className="flex-1">
                                                <h3 className="text-lg font-semibold text-gray-900">
                                                    {customer.firstName} {customer.lastName}
                                                </h3>
                                                <div className="mt-2 space-y-1">
                                                    <div className="flex items-center gap-2 text-sm text-gray-600">
                                                        <Mail className="h-4 w-4" />
                                                        {customer.email}
                                                    </div>
                                                    {customer.phone && (
                                                        <div className="flex items-center gap-2 text-sm text-gray-600">
                                                            <Phone className="h-4 w-4" />
                                                            {customer.phone}
                                                        </div>
                                                    )}
                                                    <div className="flex items-center gap-2 text-sm text-gray-600">
                                                        <Calendar className="h-4 w-4" />
                                                        Joined {new Date(customer.created_at).toLocaleDateString()}
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="flex space-x-2">
                                                <button
                                                    onClick={() => handleEditCustomer(customer)}
                                                    className="p-2 text-gray-400 hover:text-blue-600"
                                                >
                                                    <Edit className="h-4 w-4" />
                                                </button>
                                                <button
                                                    onClick={() => handleDeleteCustomer(customer)}
                                                    className="p-2 text-gray-400 hover:text-red-600"
                                                >
                                                    <Trash2 className="h-4 w-4" />
                                                </button>
                                            </div>
                                        </div>

                                        {/* Customer Stats */}
                                        <div className="mt-4 pt-4 border-t border-gray-200">
                                            <div className="grid grid-cols-3 gap-4 text-center">
                                                <div>
                                                    <p className="text-sm font-semibold text-gray-900">{stats.totalBookings}</p>
                                                    <p className="text-xs text-gray-600">Bookings</p>
                                                </div>
                                                <div>
                                                    <p className="text-sm font-semibold text-gray-900">${stats.totalSpent}</p>
                                                    <p className="text-xs text-gray-600">Total Spent</p>
                                                </div>
                                                <div>
                                                    <p className="text-sm font-semibold text-gray-900">
                                                        {stats.lastBooking ? new Date(stats.lastBooking).toLocaleDateString() : 'None'}
                                                    </p>
                                                    <p className="text-xs text-gray-600">Last Booking</p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    )}
                </div>
            </div>

            {/* Delete Confirmation Modal */}
            {showDeleteModal && customerToDelete && (
                <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
                    <div className="relative top-20 mx-auto p-5 border w-96 shadow-lg rounded-md bg-white">
                        <div className="mt-3 text-center">
                            <h3 className="text-lg font-medium text-gray-900">Delete Customer</h3>
                            <div className="mt-2 px-7 py-3">
                                <p className="text-sm text-gray-500">
                                    Are you sure you want to delete {customerToDelete.firstName} {customerToDelete.lastName}?
                                    This action cannot be undone.
                                </p>
                            </div>
                            <div className="items-center px-4 py-3">
                                <button
                                    onClick={confirmDelete}
                                    className="px-4 py-2 bg-red-600 text-white text-base font-medium rounded-md w-full shadow-sm hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-300"
                                >
                                    Delete
                                </button>
                                <button
                                    onClick={() => setShowDeleteModal(false)}
                                    className="mt-3 px-4 py-2 bg-gray-300 text-gray-800 text-base font-medium rounded-md w-full shadow-sm hover:bg-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-300"
                                >
                                    Cancel
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </DashboardLayout>
    );
}
