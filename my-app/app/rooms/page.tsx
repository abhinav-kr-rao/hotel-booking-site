'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import Footer from '../components/Footer';
import BookingForm from '../components/BookingForm';
import {
    StarIcon,
    CheckIcon
} from '@heroicons/react/24/solid';
import { Room } from '../types';
import { supabase } from '../utils/supabase/client';

// const roomsData = [
//     {
//         id: 1,
//         name: 'Standard Room',
//         description: 'Comfortable and elegant room perfect for business travelers and couples',
//         longDescription: 'Our Standard Rooms offer the perfect blend of comfort and style. Each room features contemporary furnishings, modern amenities, and thoughtful touches that ensure a memorable stay.',
//         price: 149,
//         originalPrice: 179,
//         size: '25 sqm',
//         max_guests: 2,
//         bed_type: 'Queen Bed',
//         view: 'City View',
//         images: [
//             'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
//             'https://images.unsplash.com/photo-1566665797739-1674de7a421a?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
//             'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80'
//         ],
//         amenities: [
//             'Free WiFi',
//             'Air Conditioning',
//             'Flat-screen TV',
//             'Mini Refrigerator',
//             'Coffee/Tea Maker',
//             'Room Service',
//             'Daily Housekeeping',
//             'Safe',
//             'Hair Dryer',
//             'Iron & Ironing Board'
//         ],
//         available: true,
//         rating: 4.5
//     },
//     {
//         id: 2,
//         name: 'Deluxe Room',
//         description: 'Spacious room with enhanced amenities and stunning city views',
//         longDescription: 'Step into luxury with our Deluxe Rooms. These spacious accommodations feature premium furnishings, enhanced amenities, and panoramic city views that will take your breath away.',
//         price: 199,
//         originalPrice: 239,
//         size: '35 sqm',
//         max_guests: 3,
//         bed_type: 'King Bed + Sofa Bed',
//         view: 'Premium City View',
//         images: [
//             'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
//             'https://images.unsplash.com/photo-1566665797739-1674de7a421a?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
//             'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80'
//         ],
//         amenities: [
//             'Free Premium WiFi',
//             'Smart Air Conditioning',
//             '55" Smart TV',
//             'Mini Bar',
//             'Nespresso Machine',
//             '24/7 Room Service',
//             'Turndown Service',
//             'In-room Safe',
//             'Premium Toiletries',
//             'Bathrobe & Slippers',
//             'Work Desk',
//             'Seating Area'
//         ],
//         available: true,
//         rating: 4.7
//     },
//     {
//         id: 3,
//         name: 'Executive Suite',
//         description: 'Luxurious suite with separate living area and premium services',
//         longDescription: 'Experience ultimate comfort in our Executive Suites. These magnificent suites feature separate living and sleeping areas, premium amenities, and access to exclusive executive privileges.',
//         price: 399,
//         originalPrice: 479,
//         size: '65 sqm',
//         max_guests: 4,
//         bed_type: 'King Bed + Living Room',
//         view: 'Panoramic City View',
//         images: [
//             'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
//             'https://images.unsplash.com/photo-1566665797739-1674de7a421a?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
//             'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80'
//         ],
//         amenities: [
//             'Free Premium WiFi',
//             'Smart Climate Control',
//             '65" Smart TV + Living Room TV',
//             'Full Mini Bar',
//             'Nespresso & Tea Station',
//             'Butler Service',
//             'Executive Lounge Access',
//             'In-room Safe',
//             'Luxury Toiletries',
//             'Bathrobe & Slippers',
//             'Work Desk & Meeting Table',
//             'Separate Living Area',
//             'Marble Bathroom',
//             'Welcome Amenities'
//         ],
//         available: true,
//         rating: 4.8
//     },
//     {
//         id: 4,
//         name: 'Presidential Suite',
//         description: 'The ultimate luxury experience with panoramic views',
//         longDescription: 'Indulge in the pinnacle of luxury with our Presidential Suite. This expansive accommodation offers unparalleled comfort, exclusive services, and breathtaking panoramic views of the city.',
//         price: 799,
//         originalPrice: 999,
//         size: '120 sqm',
//         max_guests: 6,
//         bed_type: 'King Bed + 2 Queen Beds',
//         view: '360° Panoramic View',
//         images: [
//             'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
//             'https://images.unsplash.com/photo-1566665797739-1674de7a421a?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
//             'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80'
//         ],
//         amenities: [
//             'Complimentary High-Speed WiFi',
//             'Smart Home Automation',
//             'Multiple 75" Smart TVs',
//             'Full Premium Bar',
//             'Private Chef Service',
//             'Personal Butler',
//             'Private Terrace',
//             'Executive Lounge Access',
//             'In-suite Safe',
//             'Luxury Spa Toiletries',
//             'Premium Linens & Amenities',
//             'Private Dining Area',
//             'Home Theater System',
//             'Limousine Service',
//             'Private Jacuzzi',
//             'Concierge Service'
//         ],
//         available: true,
//         rating: 5.0
//     }
// ];

const filters = [
    { id: 'all', name: 'All Rooms', count: 4 },
    { id: 'standard', name: 'Standard', count: 1 },
    { id: 'deluxe', name: 'Deluxe', count: 1 },
    { id: 'suite', name: 'Suites', count: 2 }
];


export default function RoomsPage() {
    // Use React state instead of const
    const [roomsData, setRoomsData] = useState<Room[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const getRooms = async () => {
        try {
            setLoading(true);
            // Destructure data and error from Supabase response
            const { data, error } = await supabase.from("rooms").select("*");

            if (error) {
                console.log("error getting ", error);
                console.log("USEEFECT");

                throw error;
            }

            // Set the fetched data to state
            setRoomsData(data || []);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Failed to fetch rooms');
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        getRooms();
    }, [])

    const [selectedFilter, setSelectedFilter] = useState('all');
    const [selectedRoom, setSelectedRoom] = useState<string | null>(null);

    const filteredRooms = roomsData.filter(room => {
        if (selectedFilter === 'all') return true;
        if (selectedFilter === 'standard') return room.name === "standard";
        if (selectedFilter === 'deluxe') return room.name === 'deluxe';
        if (selectedFilter === 'suite') return room.name === 'suite';
        return true;
    });

    // Add loading and error handling to your render
    if (loading) {
        return (
            <div className="min-h-screen bg-white">
                <div className="flex justify-center items-center h-64">
                    <p>Loading rooms...</p>
                </div>
                <Footer />
            </div>
        );
    }

    if (error) {
        return (
            <div className="min-h-screen bg-white">
                <div className="flex justify-center items-center h-64">
                    <p className="text-red-600">Error: {error}</p>
                </div>
                <Footer />
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-white">

            {/* Page Header */}
            <section className="relative py-24 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h1 className="text-5xl md:text-6xl font-bold mb-6">
                        Rooms & Suites
                    </h1>
                    <p className="text-xl md:text-2xl mb-8 opacity-90 max-w-3xl mx-auto">
                        Choose from our collection of elegantly designed rooms and suites, each offering unique amenities and stunning views
                    </p>
                </div>
            </section>

            {/* Booking Form */}
            <section className="py-8 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <BookingForm variant="page" />
                </div>
            </section>

            {/* Filters and Rooms */}
            <section className="py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    {/* Filters */}
                    <div className="flex flex-wrap gap-4 mb-12 justify-center">
                        {filters.map((filter) => (
                            <button
                                key={filter.id}
                                onClick={() => setSelectedFilter(filter.id)}
                                className={`px-6 py-3 rounded-full font-medium transition-colors duration-200 ${selectedFilter === filter.id
                                    ? 'bg-blue-600 text-white'
                                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                    }`}
                            >
                                {filter.name} ({filter.count})
                            </button>
                        ))}
                    </div>

                    {/* Rooms Grid */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                        {filteredRooms.map((room) => (
                            <div key={room.id} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
                                {/* Room Images */}
                                <div className="relative h-80">
                                    <Image
                                        src={room.images[0]}
                                        alt={room.name}
                                        width={500}
                                        height={320}
                                        className="w-full h-full object-cover"
                                    />
                                    <div className="absolute top-4 left-4 bg-black/70 text-white px-3 py-1 rounded-full text-sm">
                                        {room.images.length} Photos
                                    </div>
                                    <div className="absolute top-4 right-4 bg-green-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                                        {room.available ? 'Available' : 'Sold Out'}
                                    </div>
                                    <div className="absolute bottom-4 right-4 bg-blue-600 text-white px-4 py-2 rounded-lg">
                                        <div className="text-sm opacity-90">From</div>
                                        <div className="text-xl font-bold">${room.price}/night</div>
                                        {room.price && (
                                            <div className="text-sm line-through opacity-70">${room.price}</div>
                                        )}
                                    </div>
                                </div>

                                {/* Room Details */}
                                <div className="p-8">
                                    <div className="flex justify-between items-start mb-4">
                                        <div>
                                            <h3 className="text-2xl font-bold text-gray-900 mb-2">{room.name}</h3>
                                            <div className="flex items-center space-x-2 mb-2">
                                                <div className="flex items-center">
                                                    {[...Array(5)].map((_, i) => (
                                                        <StarIcon
                                                            key={i}
                                                            className={`h-4 w-4 ${i < Math.floor(room.rating) ? 'text-yellow-400' : 'text-gray-300'}`}
                                                        />
                                                    ))}
                                                </div>
                                                <span className="text-sm text-gray-600">{room.rating}/5</span>
                                            </div>
                                        </div>
                                    </div>

                                    <p className="text-gray-600 mb-6">{room.description}</p>

                                    {/* Room Info */}
                                    <div className="grid grid-cols-2 gap-4 mb-6 text-sm">
                                        <div>
                                            <span className="text-gray-500">Size:</span>
                                            <span className="ml-2 font-medium">{room.size}</span>
                                        </div>
                                        <div>
                                            <span className="text-gray-500">Guests:</span>
                                            <span className="ml-2 font-medium">Up to {room.max_guests}</span>
                                        </div>
                                        <div>
                                            <span className="text-gray-500">Bed:</span>
                                            <span className="ml-2 font-medium">{room.bed_type}</span>
                                        </div>
                                        <div>
                                            <span className="text-gray-500">View:</span>
                                            <span className="ml-2 font-medium">{room.view}</span>
                                        </div>
                                    </div>

                                    {/* Key Amenities */}
                                    <div className="mb-6">
                                        <h4 className="font-semibold text-gray-900 mb-3">Key Amenities</h4>
                                        <div className="grid grid-cols-2 gap-2">
                                            {room.amenities.slice(0, 6).map((amenity, index) => (
                                                <div key={index} className="flex items-center text-sm text-gray-600">
                                                    <CheckIcon className="h-4 w-4 text-green-500 mr-2" />
                                                    {amenity}
                                                </div>
                                            ))}
                                        </div>
                                        {room.amenities.length > 6 && (
                                            <button
                                                onClick={() => setSelectedRoom(selectedRoom === room.id ? null : room.id)}
                                                className="text-blue-600 hover:text-blue-700 text-sm mt-2"
                                            >
                                                {selectedRoom === room.id ? 'Show Less' : `+${room.amenities.length - 6} More Amenities`}
                                            </button>
                                        )}
                                    </div>

                                    {/* Extended Amenities */}
                                    {selectedRoom === room.id && (
                                        <div className="mb-6 p-4 bg-gray-50 rounded-lg">
                                            <h4 className="font-semibold text-gray-900 mb-3">All Amenities</h4>
                                            <div className="grid grid-cols-2 gap-2">
                                                {room.amenities.map((amenity, index) => (
                                                    <div key={index} className="flex items-center text-sm text-gray-600">
                                                        <CheckIcon className="h-4 w-4 text-green-500 mr-2" />
                                                        {amenity}
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    )}

                                    {/* Action Buttons */}
                                    <div className="flex flex-col sm:flex-row gap-3">
                                        <Link
                                            href={`/rooms/${room.id}`}
                                            className="flex-1 text-center border border-blue-600 text-blue-600 px-6 py-3 rounded-md hover:bg-blue-50 transition-colors duration-200 font-medium"
                                        >
                                            View Details
                                        </Link>
                                        <Link
                                            href={`/booking?room=${room.id}`}
                                            className="flex-1 text-center bg-blue-600 text-white px-6 py-3 rounded-md hover:bg-blue-700 transition-colors duration-200 font-medium"
                                        >
                                            Book Now
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Special Offers Section */}
            <section className="py-20 bg-blue-600 text-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-4xl font-bold mb-6">Special Offers</h2>
                    <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
                        Take advantage of our exclusive deals and packages for an unforgettable stay
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
                            <h3 className="text-xl font-bold mb-3">Early Bird Special</h3>
                            <p className="mb-4">Book 30 days in advance and save 20%</p>
                            <div className="text-2xl font-bold text-yellow-400">Save 20%</div>
                        </div>

                        <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
                            <h3 className="text-xl font-bold mb-3">Extended Stay</h3>
                            <p className="mb-4">Stay 3+ nights and get the 4th night free</p>
                            <div className="text-2xl font-bold text-yellow-400">4th Night Free</div>
                        </div>

                        <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
                            <h3 className="text-xl font-bold mb-3">Weekend Getaway</h3>
                            <p className="mb-4">Book weekend package with breakfast included</p>
                            <div className="text-2xl font-bold text-yellow-400">Free Breakfast</div>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
}
