'use client';

import { useState } from 'react';
import Image from 'next/image';
import {
    ClockIcon,
    PhoneIcon,
    StarIcon,
    CalendarIcon,
    CheckCircleIcon
} from '@heroicons/react/24/solid';

const restaurants = [
    {
        id: 1,
        name: 'The Grand Dining Room',
        cuisine: 'International Fine Dining',
        description: 'An elegant dining experience featuring international cuisine crafted by our award-winning chefs.',
        longDescription: 'Experience culinary excellence in our flagship restaurant, where innovative techniques meet classic flavors. Our seasonal menu features the finest ingredients sourced from local and international suppliers.',
        image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
        hours: {
            breakfast: '6:30 AM - 10:30 AM',
            lunch: '12:00 PM - 3:00 PM',
            dinner: '6:00 PM - 11:00 PM'
        },
        dresscode: 'Smart Casual',
        rating: 4.8,
        priceRange: '$$$',
        specialties: ['Wagyu Beef', 'Fresh Seafood', 'Seasonal Vegetables', 'Artisan Desserts'],
        availableForBooking: true
    },
    {
        id: 2,
        name: 'Sky Bar & Lounge',
        cuisine: 'Cocktails & Light Bites',
        description: 'Sophisticated rooftop bar offering craft cocktails and panoramic city views.',
        longDescription: 'Elevate your evening at our rooftop bar, featuring expertly crafted cocktails, premium spirits, and light appetizers. Perfect for sunset drinks or late-night socializing.',
        image: 'https://images.unsplash.com/photo-1551218808-94e220e084d2?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
        hours: {
            daily: '4:00 PM - 2:00 AM'
        },
        dresscode: 'Smart Casual',
        rating: 4.6,
        priceRange: '$$',
        specialties: ['Signature Cocktails', 'Premium Spirits', 'Tapas', 'City Views'],
        availableForBooking: true
    },
    {
        id: 3,
        name: 'Café Boutique',
        cuisine: 'Coffee & Pastries',
        description: 'Artisanal coffee shop serving gourmet coffee, fresh pastries, and light meals.',
        longDescription: 'Start your day right with our selection of premium coffees, fresh-baked pastries, and healthy breakfast options. Perfect for business meetings or casual dining.',
        image: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
        hours: {
            daily: '6:00 AM - 6:00 PM'
        },
        dresscode: 'Casual',
        rating: 4.4,
        priceRange: '$',
        specialties: ['Artisan Coffee', 'Fresh Pastries', 'Sandwiches', 'Salads'],
        availableForBooking: false
    }
];

const menuHighlights = [
    {
        name: 'Wagyu Beef Tenderloin',
        description: 'Premium wagyu beef with truffle sauce and seasonal vegetables',
        price: '$89',
        restaurant: 'The Grand Dining Room'
    },
    {
        name: 'Pan-Seared Lobster',
        description: 'Fresh Atlantic lobster with saffron risotto and caviar',
        price: '$76',
        restaurant: 'The Grand Dining Room'
    },
    {
        name: 'Grand Palace Signature Cocktail',
        description: 'House special with premium gin, elderflower, and champagne',
        price: '$18',
        restaurant: 'Sky Bar & Lounge'
    },
    {
        name: 'Artisan Coffee Selection',
        description: 'Single-origin coffee beans freshly roasted daily',
        price: '$6',
        restaurant: 'Café Boutique'
    }
];

const timeSlots = [
    '12:00 PM', '12:30 PM', '1:00 PM', '1:30 PM', '2:00 PM', '2:30 PM',
    '6:00 PM', '6:30 PM', '7:00 PM', '7:30 PM', '8:00 PM', '8:30 PM', '9:00 PM', '9:30 PM'
];

export default function DiningPage() {
    const [showBookingModal, setShowBookingModal] = useState(false);
    const [selectedRestaurant, setSelectedRestaurant] = useState<typeof restaurants[0] | null>(null);
    const [bookingData, setBookingData] = useState({
        date: '',
        time: '',
        guests: 2,
        name: '',
        email: '',
        phone: '',
        specialRequests: ''
    });
    const [bookingConfirmed, setBookingConfirmed] = useState(false);

    const handleBookingSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setBookingConfirmed(true);
        setTimeout(() => {
            setBookingConfirmed(false);
            setShowBookingModal(false);
            setBookingData({
                date: '',
                time: '',
                guests: 2,
                name: '',
                email: '',
                phone: '',
                specialRequests: ''
            });
        }, 3000);
    };

    const openBookingModal = (restaurant: typeof restaurants[0]) => {
        setSelectedRestaurant(restaurant);
        setShowBookingModal(true);
    };

    return (
        <div className="min-h-screen bg-white">
          

            {/* Hero Section */}
            <section className="relative py-24 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h1 className="text-5xl md:text-6xl font-bold mb-6">
                        Dining & Bars
                    </h1>
                    <p className="text-xl md:text-2xl mb-8 opacity-90 max-w-3xl mx-auto">
                        Discover exceptional culinary experiences crafted by world-renowned chefs
                    </p>
                </div>
            </section>

            {/* Restaurants Section */}
            <section className="py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Restaurants & Bars</h2>
                        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                            From fine dining to casual experiences, discover flavors that will delight your palate
                        </p>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
                        {restaurants.map((restaurant) => (
                            <div key={restaurant.id} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
                                <div className="relative h-64">
                                    <Image
                                        src={restaurant.image}
                                        alt={restaurant.name}
                                        fill
                                        className="object-cover"
                                    />
                                    <div className="absolute top-4 right-4 bg-white rounded-full px-3 py-1 flex items-center">
                                        <StarIcon className="h-4 w-4 text-yellow-400 mr-1" />
                                        <span className="text-sm font-medium">{restaurant.rating}</span>
                                    </div>
                                    <div className="absolute bottom-4 left-4 bg-blue-600 text-white px-3 py-1 rounded-full text-sm">
                                        {restaurant.priceRange}
                                    </div>
                                </div>
                                <div className="p-6">
                                    <h3 className="text-2xl font-bold text-gray-900 mb-2">{restaurant.name}</h3>
                                    <p className="text-blue-600 font-medium mb-3">{restaurant.cuisine}</p>
                                    <p className="text-gray-600 mb-4">{restaurant.description}</p>

                                    <div className="mb-4">
                                        <h4 className="font-semibold text-gray-900 mb-2">Hours:</h4>
                                        {Object.entries(restaurant.hours).map(([period, time]) => (
                                            <div key={period} className="flex items-center text-sm text-gray-600">
                                                <ClockIcon className="h-4 w-4 mr-2" />
                                                <span className="capitalize">{period}: {time}</span>
                                            </div>
                                        ))}
                                    </div>

                                    <div className="mb-4">
                                        <h4 className="font-semibold text-gray-900 mb-2">Specialties:</h4>
                                        <div className="flex flex-wrap gap-2">
                                            {restaurant.specialties.slice(0, 3).map((specialty, index) => (
                                                <span key={index} className="bg-gray-100 text-gray-700 px-2 py-1 rounded-full text-xs">
                                                    {specialty}
                                                </span>
                                            ))}
                                        </div>
                                    </div>

                                    <div className="flex gap-3">
                                        {restaurant.availableForBooking && (
                                            <button
                                                onClick={() => openBookingModal(restaurant)}
                                                className="flex-1 bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors duration-200 flex items-center justify-center"
                                            >
                                                <CalendarIcon className="h-4 w-4 mr-2" />
                                                Book Table
                                            </button>
                                        )}
                                        <button className="flex-1 border border-blue-600 text-blue-600 px-4 py-2 rounded-md hover:bg-blue-50 transition-colors duration-200">
                                            View Menu
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Menu Highlights */}
            <section className="py-20 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-bold text-gray-900 mb-4">Menu Highlights</h2>
                        <p className="text-xl text-gray-600">Signature dishes from our talented chefs</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {menuHighlights.map((item, index) => (
                            <div key={index} className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300">
                                <h3 className="text-lg font-bold text-gray-900 mb-2">{item.name}</h3>
                                <p className="text-sm text-blue-600 mb-2">{item.restaurant}</p>
                                <p className="text-gray-600 text-sm mb-3">{item.description}</p>
                                <p className="text-2xl font-bold text-blue-600">{item.price}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Booking Modal */}
            {showBookingModal && selectedRestaurant && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
                    <div className="bg-white rounded-lg max-w-md w-full p-6">
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="text-2xl font-bold text-gray-900">
                                Book Table - {selectedRestaurant.name}
                            </h3>
                            <button
                                onClick={() => setShowBookingModal(false)}
                                className="text-gray-400 hover:text-gray-600"
                            >
                                ×
                            </button>
                        </div>

                        {bookingConfirmed ? (
                            <div className="text-center py-8">
                                <CheckCircleIcon className="h-16 w-16 text-green-500 mx-auto mb-4" />
                                <h4 className="text-xl font-bold text-gray-900 mb-2">Booking Confirmed!</h4>
                                <p className="text-gray-600">
                                    Your table reservation has been confirmed. You&apos;ll receive an email confirmation shortly.
                                </p>
                            </div>
                        ) : (
                            <form onSubmit={handleBookingSubmit} className="space-y-4">
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">
                                            Date
                                        </label>
                                        <input
                                            type="date"
                                            required
                                            min={new Date().toISOString().split('T')[0]}
                                            value={bookingData.date}
                                            onChange={(e) => setBookingData({ ...bookingData, date: e.target.value })}
                                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">
                                            Time
                                        </label>
                                        <select
                                            required
                                            value={bookingData.time}
                                            onChange={(e) => setBookingData({ ...bookingData, time: e.target.value })}
                                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                        >
                                            <option value="">Select time</option>
                                            {timeSlots.map((time) => (
                                                <option key={time} value={time}>{time}</option>
                                            ))}
                                        </select>
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Number of Guests
                                    </label>
                                    <select
                                        value={bookingData.guests}
                                        onChange={(e) => setBookingData({ ...bookingData, guests: parseInt(e.target.value) })}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    >
                                        {[1, 2, 3, 4, 5, 6, 7, 8].map((num) => (
                                            <option key={num} value={num}>{num} {num === 1 ? 'Guest' : 'Guests'}</option>
                                        ))}
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Name
                                    </label>
                                    <input
                                        type="text"
                                        required
                                        value={bookingData.name}
                                        onChange={(e) => setBookingData({ ...bookingData, name: e.target.value })}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Email
                                    </label>
                                    <input
                                        type="email"
                                        required
                                        value={bookingData.email}
                                        onChange={(e) => setBookingData({ ...bookingData, email: e.target.value })}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Phone
                                    </label>
                                    <input
                                        type="tel"
                                        required
                                        value={bookingData.phone}
                                        onChange={(e) => setBookingData({ ...bookingData, phone: e.target.value })}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Special Requests (Optional)
                                    </label>
                                    <textarea
                                        rows={3}
                                        value={bookingData.specialRequests}
                                        onChange={(e) => setBookingData({ ...bookingData, specialRequests: e.target.value })}
                                        placeholder="Dietary restrictions, celebration, etc."
                                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    ></textarea>
                                </div>

                                <div className="flex gap-3 pt-4">
                                    <button
                                        type="button"
                                        onClick={() => setShowBookingModal(false)}
                                        className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50"
                                    >
                                        Cancel
                                    </button>
                                    <button
                                        type="submit"
                                        className="flex-1 bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700"
                                    >
                                        Confirm Booking
                                    </button>
                                </div>
                            </form>
                        )}
                    </div>
                </div>
            )}

            {/* Contact Section */}
            <section className="py-20 bg-blue-600 text-white">
                <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
                    <h2 className="text-4xl font-bold mb-4">Ready to Dine With Us?</h2>
                    <p className="text-xl mb-8 opacity-90">
                        Reserve your table today or contact us for special events and private dining
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <a
                            href="tel:+1234567890"
                            className="bg-white text-blue-600 px-8 py-3 rounded-md hover:bg-gray-100 transition-colors duration-200 text-lg font-medium flex items-center justify-center"
                        >
                            <PhoneIcon className="h-5 w-5 mr-2" />
                            Call for Reservations
                        </a>
                        <a
                            href="mailto:dining@grandpalacehotel.com"
                            className="border-2 border-white text-white px-8 py-3 rounded-md hover:bg-white hover:text-blue-600 transition-colors duration-200 text-lg font-medium"
                        >
                            Email Us
                        </a>
                    </div>
                </div>
            </section>

        </div>
    );
}
