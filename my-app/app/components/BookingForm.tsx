'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { CalendarIcon, UserGroupIcon, MapPinIcon } from '@heroicons/react/24/outline';

interface BookingFormProps {
    className?: string;
    variant?: 'hero' | 'page';
}

export default function BookingForm({ className = '', variant = 'hero' }: BookingFormProps) {
    const router = useRouter();
    const [formData, setFormData] = useState({
        checkIn: '',
        checkOut: '',
        guests: 1,
        rooms: 1,
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        // Validate form
        if (!formData.checkIn || !formData.checkOut) {
            alert('Please select check-in and check-out dates');
            return;
        }

        // Check if check-out is after check-in
        const checkInDate = new Date(formData.checkIn);
        const checkOutDate = new Date(formData.checkOut);

        if (checkOutDate <= checkInDate) {
            alert('Check-out date must be after check-in date');
            return;
        }

        // Navigate to booking page with search parameters
        const searchParams = new URLSearchParams({
            checkIn: formData.checkIn,
            checkOut: formData.checkOut,
            guests: formData.guests.toString(),
            rooms: formData.rooms.toString(),
        });

        router.push(`/booking?${searchParams.toString()}`);
    };

    const handleInputChange = (field: string, value: string | number) => {
        setFormData(prev => ({
            ...prev,
            [field]: value
        }));
    };

    const baseStyles = variant === 'hero'
        ? 'bg-white rounded-lg shadow-xl p-6'
        : 'bg-gray-50 rounded-lg p-6 border border-gray-200';

    return (
        <div className={`${baseStyles} ${className}`}>
            <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    {/* Check-in Date */}
                    <div className="space-y-2">
                        <label htmlFor="checkIn" className="block text-sm font-medium text-gray-700">
                            Check-in
                        </label>
                        <div className="relative">
                            <input
                                type="date"
                                id="checkIn"
                                value={formData.checkIn}
                                onChange={(e) => handleInputChange('checkIn', e.target.value)}
                                min={new Date().toISOString().split('T')[0]}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                required
                            />
                            <CalendarIcon className="absolute right-3 top-2 h-5 w-5 text-gray-400 pointer-events-none" />
                        </div>
                    </div>

                    {/* Check-out Date */}
                    <div className="space-y-2">
                        <label htmlFor="checkOut" className="block text-sm font-medium text-gray-700">
                            Check-out
                        </label>
                        <div className="relative">
                            <input
                                type="date"
                                id="checkOut"
                                value={formData.checkOut}
                                onChange={(e) => handleInputChange('checkOut', e.target.value)}
                                min={formData.checkIn || new Date().toISOString().split('T')[0]}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                required
                            />
                            <CalendarIcon className="absolute right-3 top-2 h-5 w-5 text-gray-400 pointer-events-none" />
                        </div>
                    </div>

                    {/* Guests */}
                    <div className="space-y-2">
                        <label htmlFor="guests" className="block text-sm font-medium text-gray-700">
                            Guests
                        </label>
                        <div className="relative">
                            <select
                                id="guests"
                                value={formData.guests}
                                onChange={(e) => handleInputChange('guests', parseInt(e.target.value))}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none"
                            >
                                {[1, 2, 3, 4, 5, 6, 7, 8].map(num => (
                                    <option key={num} value={num}>{num} Guest{num > 1 ? 's' : ''}</option>
                                ))}
                            </select>
                            <UserGroupIcon className="absolute right-3 top-2 h-5 w-5 text-gray-400 pointer-events-none" />
                        </div>
                    </div>

                    {/* Rooms */}
                    <div className="space-y-2">
                        <label htmlFor="rooms" className="block text-sm font-medium text-gray-700">
                            Rooms
                        </label>
                        <div className="relative">
                            <select
                                id="rooms"
                                value={formData.rooms}
                                onChange={(e) => handleInputChange('rooms', parseInt(e.target.value))}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none"
                            >
                                {[1, 2, 3, 4, 5].map(num => (
                                    <option key={num} value={num}>{num} Room{num > 1 ? 's' : ''}</option>
                                ))}
                            </select>
                            <MapPinIcon className="absolute right-3 top-2 h-5 w-5 text-gray-400 pointer-events-none" />
                        </div>
                    </div>
                </div>

                <button
                    type="submit"
                    className="w-full bg-blue-600 text-white px-6 py-3 rounded-md hover:bg-blue-700 transition-colors duration-200 font-medium text-lg"
                >
                    Check Availability
                </button>
            </form>
        </div>
    );
}
