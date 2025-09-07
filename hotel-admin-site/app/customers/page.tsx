'use client';

import { useState, useEffect } from 'react';
import DashboardLayout from '@/app/components/layout/DashboardLayout';
import { User, Booking } from '@/app/types';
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
import { supabase } from '../db/supabase/client';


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
                    first_name: 'John',
                    last_name: 'Doe',
                    phone: '+1 (555) 123-4567',
                    role: 'guest' as 'guest',
                    created_at: '2024-01-15T10:30:00Z',
                    updated_at: '2024-01-15T10:30:00Z',
                },
                {
                    id: '2',
                    email: 'jane.smith@example.com',
                    first_name: 'Jane',
                    last_name: 'Smith',
                    phone: '+1 (555) 987-6543',
                    role: 'guest' as 'guest',
                    created_at: '2024-01-20T14:20:00Z',
                    updated_at: '2024-01-20T14:20:00Z',
                },
                {
                    id: '3',
                    email: 'mike.johnson@example.com',
                    first_name: 'Mike',
                    last_name: 'Johnson',
                    phone: '+1 (555) 456-7890',
                    role: 'guest' as 'guest',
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
                            first_name: 'John',
                            last_name: 'Doe',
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
                ],
            };


            const { error, data } = await supabase.from("users").select("*");
            if (error) {
                console.log("Error fetching data ", error);
            }
            if (data)
                setCustomers(data);
            else {
                console.log("data is empty", data);
            }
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
        `${customer.first_name} ${customer.last_name}`.toLowerCase().includes(searchTerm.toLowerCase()) ||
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
            const { error, data } = await supabase.from("users").delete().eq("id", customerToDelete.id)
            if (error) {
                console.log("error deleting ", error);

            }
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
                                                    {customer.first_name} {customer.last_name}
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
                                    Are you sure you want to delete {customerToDelete.first_name} {customerToDelete.last_name}?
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

            {/* Add/Edit Customer Modal */}
            {showModal && (
                <CustomerModal
                    customer={selectedCustomer}
                    onSave={async (customerData) => {
                        if (selectedCustomer) {
                            // Edit existing customer in Supabase
                            const { error } = await supabase
                                .from('users')
                                .update({
                                    ...customerData,
                                    updated_at: new Date().toISOString(),
                                })
                                .eq('id', selectedCustomer.id);

                            if (!error) {
                                setCustomers(customers.map(c =>
                                    c.id === selectedCustomer.id ? { ...c, ...customerData, updated_at: new Date().toISOString() } : c
                                ));
                            }
                        } else {
                            // Add new customer to Supabase
                            const newCustomer: Partial<User> = {
                                email: customerData.email || '',
                                first_name: customerData.first_name || '',
                                last_name: customerData.last_name || '',
                                phone: customerData.phone || '',
                                role: customerData.role === 'admin' ? 'admin' : 'guest',
                                created_at: new Date().toISOString(),
                                updated_at: new Date().toISOString(),
                            }
                            const { data, error } = await supabase
                                .from('users')
                                .insert(newCustomer)
                                .select()
                                .single();
                            if (error) {
                                console.log("Error adding ", error);

                            }

                            if (!error && data) {
                                setCustomers([data, ...customers]);
                            }
                        }
                        setShowModal(false);
                        setSelectedCustomer(null);
                    }}
                    onClose={() => {
                        setShowModal(false);
                        setSelectedCustomer(null);
                    }}
                />
            )}
        </DashboardLayout>
    );
}

// Customer Modal Component
interface CustomerModalProps {
    customer: User | null;
    onSave: (customerData: Partial<User>) => void;
    onClose: () => void;
}

function CustomerModal({ customer, onSave, onClose }: CustomerModalProps) {
    const [formData, setFormData] = useState<{
        first_name: string;
        last_name: string;
        email: string;
        phone: string;
        role: 'guest' | 'admin';
    }>({
        first_name: customer?.first_name || '',
        last_name: customer?.last_name || '',
        email: customer?.email || '',
        phone: customer?.phone || '',
        role: (customer?.role === 'admin' ? 'admin' : 'guest'),
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSave(formData);
    };

    return (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
            <div className="relative top-8 mx-auto p-5 border w-full max-w-md shadow-lg rounded-md bg-white mb-8">
                <div className="flex justify-between items-center mb-6">
                    <h3 className="text-lg leading-6 font-medium text-gray-900">
                        {customer ? 'Edit Customer' : 'Add New Customer'}
                    </h3>
                    <button
                        onClick={onClose}
                        className="text-gray-400 hover:text-gray-600 text-2xl font-bold"
                    >
                        ×
                    </button>
                </div>
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">First Name</label>
                        <input
                            type="text"
                            value={formData.first_name}
                            onChange={e => setFormData(prev => ({ ...prev, first_name: e.target.value }))}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            required
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Last Name</label>
                        <input
                            type="text"
                            value={formData.last_name}
                            onChange={e => setFormData(prev => ({ ...prev, last_name: e.target.value }))}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            required
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                        <input
                            type="email"
                            value={formData.email}
                            onChange={e => setFormData(prev => ({ ...prev, email: e.target.value }))}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            required
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Phone</label>
                        <input
                            type="text"
                            value={formData.phone}
                            onChange={e => setFormData(prev => ({ ...prev, phone: e.target.value }))}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                    </div>
                    <div className="flex justify-end space-x-3 pt-6 border-t">
                        <button
                            type="button"
                            onClick={onClose}
                            className="px-4 py-2 bg-gray-300 text-gray-700 rounded-md hover:bg-gray-400 transition-colors"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
                        >
                            {customer ? 'Update Customer' : 'Add Customer'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
