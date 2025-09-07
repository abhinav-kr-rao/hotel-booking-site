'use client';

import Link from 'next/link';
import Image from 'next/image';
import {
    StarIcon,
    HeartIcon,
    ShieldCheckIcon,
    ClockIcon,
    BuildingOfficeIcon
} from '@heroicons/react/24/solid';
import BookingForm from './BookingForm';

const rooms = [
    {
        id: 1,
        name: 'Deluxe Room',
        description: 'Spacious room with city view and modern amenities',
        price: 199,
        amenities: ['Free WiFi', 'Air Conditioning', 'Mini Bar', 'Room Service'],
        maxGuests: 2
    },
    {
        id: 2,
        name: 'Executive Suite',
        description: 'Luxurious suite with separate living area and premium services',
        price: 399,
        amenities: ['Free WiFi', 'Balcony', 'Jacuzzi', 'Butler Service'],
        maxGuests: 4
    },
    {
        id: 3,
        name: 'Presidential Suite',
        description: 'The ultimate luxury experience with panoramic views',
        price: 799,
        amenities: ['Free WiFi', 'Private Terrace', 'Personal Chef', 'Limousine Service'],
        maxGuests: 6
    }
];

const facilities = [
    {
        name: 'Spa & Wellness',
        description: 'Rejuvenate your body and mind',
        icon: HeartIcon
    },
    {
        name: 'Fitness Center',
        description: '24/7 state-of-the-art equipment',
        icon: ClockIcon
    },
    {
        name: 'Business Center',
        description: 'Modern meeting rooms and services',
        icon: BuildingOfficeIcon
    },
    {
        name: 'Concierge Service',
        description: 'Personalized assistance 24/7',
        icon: ShieldCheckIcon
    }
];

const reviews = [
    {
        id: 1,
        name: 'Sarah Johnson',
        rating: 5,
        comment: 'Absolutely wonderful stay! The service was impeccable and the room was stunning.',
        date: '2025-01-15'
    },
    {
        id: 2,
        name: 'Michael Chen',
        rating: 5,
        comment: 'Perfect location and amazing amenities. Will definitely be back!',
        date: '2025-01-10'
    },
    {
        id: 3,
        name: 'Emily Davis',
        rating: 4,
        comment: 'Great hotel with excellent facilities. The spa was incredibly relaxing.',
        date: '2025-01-08'
    }
];

export default function HomePage() {
    return (
        <div className="">
            {/* Hero Section */}
            <section className="relative h-screen flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-black/50 to-black/30 z-10"></div>
                <div
                    className="absolute inset-0 bg-cover bg-center transition-all duration-1000"
                    style={{
                        backgroundImage: `url('https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80')`
                    }}
                ></div>

                <div className="relative z-20 text-center text-white max-w-4xl mx-auto px-4">
                    <h1 className="text-5xl md:text-7xl font-bold mb-6">
                        Grand Palace Hotel
                    </h1>
                    <p className="text-xl md:text-2xl mb-8 opacity-90">
                        Experience luxury and comfort in the heart of the city
                    </p>
                    <div className="flex flex-col items-center space-y-4">
                        <div className="flex items-center space-x-2 mb-4">
                            {[...Array(5)].map((_, i) => (
                                <StarIcon key={i} className="h-6 w-6 text-yellow-400" />
                            ))}
                            <span className="ml-2 text-lg">4.9/5 Rating</span>
                        </div>
                    </div>
                </div>

                {/* Booking Form Overlay */}
                <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 w-full max-w-6xl px-4 z-20">
                    <BookingForm />
                </div>
            </section>

            {/* Rooms Section */}
            <section id="rooms" className="py-20 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Rooms & Suites</h2>
                        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                            Discover our carefully designed accommodations, each offering unique amenities and stunning views
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {rooms.map((room) => (
                            <div key={room.id} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
                                <div className="relative h-64">
                                    <Image
                                        src="https://images.unsplash.com/photo-1631049307264-da0ec9d70304?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
                                        alt={room.name}
                                        fill
                                        className="object-cover"
                                    />
                                    <div className="absolute top-4 right-4 bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                                        ${room.price}/night
                                    </div>
                                </div>
                                <div className="p-6">
                                    <h3 className="text-2xl font-bold text-gray-900 mb-2">{room.name}</h3>
                                    <p className="text-gray-600 mb-4">{room.description}</p>
                                    <div className="mb-4">
                                        <p className="text-sm text-gray-500 mb-2">Up to {room.maxGuests} guests</p>
                                        <div className="flex flex-wrap gap-2">
                                            {room.amenities.slice(0, 3).map((amenity, index) => (
                                                <span key={index} className="bg-gray-100 text-gray-700 px-2 py-1 rounded-full text-xs">
                                                    {amenity}
                                                </span>
                                            ))}
                                            {room.amenities.length > 3 && (
                                                <span className="bg-gray-100 text-gray-700 px-2 py-1 rounded-full text-xs">
                                                    +{room.amenities.length - 3} more
                                                </span>
                                            )}
                                        </div>
                                    </div>
                                    <div className="flex justify-between items-center">
                                        <Link
                                            href={`/rooms/${room.id}`}
                                            className="text-blue-600 hover:text-blue-700 font-medium"
                                        >
                                            View Details
                                        </Link>
                                        <Link
                                            href="/booking"
                                            className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors duration-200"
                                        >
                                            Book Now
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="text-center mt-12">
                        <Link
                            href="/rooms"
                            className="bg-blue-600 text-white px-8 py-3 rounded-md hover:bg-blue-700 transition-colors duration-200 text-lg font-medium"
                        >
                            View All Rooms
                        </Link>
                    </div>
                </div>
            </section>

            {/* Facilities Section */}
            <section id="facilities" className="py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-bold text-gray-900 mb-4">World-Class Facilities</h2>
                        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                            Enjoy premium amenities designed to make your stay unforgettable
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {facilities.map((facility, index) => {
                            const Icon = facility.icon;
                            return (
                                <div key={index} className="text-center group">
                                    <div className="relative mb-6">
                                        <Image
                                            src="https://images.unsplash.com/photo-1571896349842-33c89424de2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                                            alt={facility.name}
                                            width={800}
                                            height={192}
                                            className="w-full h-48 object-cover rounded-lg group-hover:opacity-90 transition-opacity duration-300"
                                        />
                                        <div className="absolute inset-0 bg-blue-600/20 rounded-lg group-hover:bg-blue-600/30 transition-colors duration-300"></div>
                                        <div className="absolute top-4 left-4 bg-white p-3 rounded-full shadow-lg">
                                            <Icon className="h-6 w-6 text-blue-600" />
                                        </div>
                                    </div>
                                    <h3 className="text-xl font-bold text-gray-900 mb-2">{facility.name}</h3>
                                    <p className="text-gray-600">{facility.description}</p>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* Reviews Section */}
            <section className="py-20 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-bold text-gray-900 mb-4">What Our Guests Say</h2>
                        <p className="text-xl text-gray-600">Read testimonials from our valued guests</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {reviews.map((review) => (
                            <div key={review.id} className="bg-white p-6 rounded-lg shadow-lg">
                                <div className="flex items-center mb-4">
                                    {[...Array(5)].map((_, i) => (
                                        <StarIcon
                                            key={i}
                                            className={`h-5 w-5 ${i < review.rating ? 'text-yellow-400' : 'text-gray-300'}`}
                                        />
                                    ))}
                                </div>
                                <p className="text-gray-700 mb-4">&ldquo;{review.comment}&rdquo;</p>
                                <div className="flex justify-between items-center">
                                    <span className="font-medium text-gray-900">{review.name}</span>
                                    <span className="text-gray-500 text-sm">{review.date}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-20 bg-blue-600 text-white">
                <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
                    <h2 className="text-4xl font-bold mb-4">Ready for Your Perfect Stay?</h2>
                    <p className="text-xl mb-8 opacity-90">
                        Book now and experience luxury like never before
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Link
                            href="/booking"
                            className="bg-white text-blue-600 px-8 py-3 rounded-md hover:bg-gray-100 transition-colors duration-200 text-lg font-medium"
                        >
                            Book Your Stay
                        </Link>
                        <Link
                            href="/contact"
                            className="border-2 border-white text-white px-8 py-3 rounded-md hover:bg-white hover:text-blue-600 transition-colors duration-200 text-lg font-medium"
                        >
                            Contact Us
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
}
