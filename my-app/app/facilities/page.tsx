'use client';

import Image from 'next/image';
import Link from 'next/link';
import {
    HeartIcon,
    SparklesIcon,
    BuildingOfficeIcon,
    TruckIcon,
    WifiIcon,
    ShieldCheckIcon,
    ClockIcon,
    AcademicCapIcon
} from '@heroicons/react/24/solid';

const facilities = [
    {
        id: 1,
        name: 'Spa & Wellness Center',
        description: 'Indulge in ultimate relaxation at our world-class spa featuring therapeutic treatments, massage therapy, and wellness programs.',
        longDescription: 'Our award-winning spa offers a sanctuary of tranquility with treatment rooms, relaxation lounges, steam rooms, and a variety of wellness services designed to rejuvenate your body and mind.',
        image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
        icon: HeartIcon,
        features: [
            'Massage Therapy',
            'Facial Treatments',
            'Body Wraps',
            'Steam & Sauna',
            'Relaxation Lounge',
            'Meditation Room'
        ],
        hours: '8:00 AM - 9:00 PM',
        location: '2nd Floor',
        contact: 'spa@grandpalacehotel.com'
    },
    {
        id: 2,
        name: 'Fitness Center',
        description: 'Stay active with our state-of-the-art fitness center equipped with the latest exercise equipment and personal training services.',
        longDescription: 'Our 24/7 fitness center features premium cardio and strength training equipment, group fitness classes, and personal training services to help you maintain your fitness routine while traveling.',
        image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
        icon: SparklesIcon,
        features: [
            'Cardio Equipment',
            'Weight Training',
            'Group Classes',
            'Personal Training',
            'Yoga Studio',
            'Locker Rooms'
        ],
        hours: '24/7',
        location: '3rd Floor',
        contact: 'fitness@grandpalacehotel.com'
    },
    {
        id: 3,
        name: 'Business Center',
        description: 'Conduct business seamlessly with our fully equipped business center and meeting facilities.',
        longDescription: 'Our comprehensive business center provides everything you need for productive meetings and events, from intimate boardrooms to large conference halls with cutting-edge technology.',
        image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
        icon: BuildingOfficeIcon,
        features: [
            'Meeting Rooms',
            'Conference Halls',
            'Business Lounge',
            'High-Speed Internet',
            'Printing Services',
            'Secretarial Support'
        ],
        hours: '6:00 AM - 10:00 PM',
        location: '1st Floor',
        contact: 'business@grandpalacehotel.com'
    },
    {
        id: 4,
        name: 'Rooftop Pool',
        description: 'Enjoy breathtaking city views while relaxing by our stunning rooftop pool and bar.',
        longDescription: 'Our rooftop oasis features a heated infinity pool, comfortable lounging areas, poolside service, and panoramic views of the city skyline.',
        image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
        icon: WifiIcon,
        features: [
            'Infinity Pool',
            'Pool Bar',
            'Cabanas',
            'Lounging Areas',
            'City Views',
            'Poolside Service'
        ],
        hours: '6:00 AM - 11:00 PM',
        location: 'Rooftop',
        contact: 'pool@grandpalacehotel.com'
    },
    {
        id: 5,
        name: 'Concierge Services',
        description: 'Let our experienced concierge team help you discover the best of the city and arrange personalized experiences.',
        longDescription: 'Our knowledgeable concierge team is available to assist with restaurant reservations, entertainment bookings, transportation arrangements, and local recommendations.',
        image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
        icon: ShieldCheckIcon,
        features: [
            'Local Recommendations',
            'Restaurant Reservations',
            'Event Tickets',
            'Transportation',
            'Tour Bookings',
            'Personal Shopping'
        ],
        hours: '6:00 AM - 12:00 AM',
        location: 'Lobby',
        contact: 'concierge@grandpalacehotel.com'
    },
    {
        id: 6,
        name: 'Valet & Transportation',
        description: 'Convenient valet parking and luxury transportation services for effortless travel.',
        longDescription: 'We offer comprehensive transportation services including valet parking, airport transfers, and luxury car rental to ensure your travel experience is seamless.',
        image: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
        icon: TruckIcon,
        features: [
            'Valet Parking',
            'Airport Shuttle',
            'Luxury Car Rental',
            'Private Transfers',
            'City Tours',
            'Self-Parking'
        ],
        hours: '24/7',
        location: 'Ground Level',
        contact: 'transport@grandpalacehotel.com'
    }
];

const additionalServices = [
    {
        name: 'Room Service',
        description: '24/7 in-room dining service',
        icon: ClockIcon
    },
    {
        name: 'Laundry & Dry Cleaning',
        description: 'Same-day service available',
        icon: SparklesIcon
    },
    {
        name: 'Child Care Services',
        description: 'Professional babysitting available',
        icon: AcademicCapIcon
    },
    {
        name: 'Pet Services',
        description: 'Pet-friendly amenities and care',
        icon: HeartIcon
    }
];

export default function FacilitiesPage() {
    return (
        <div className="min-h-screen bg-white">
          

            {/* Hero Section */}
            <section className="relative py-24 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h1 className="text-5xl md:text-6xl font-bold mb-6">
                        World-Class Facilities
                    </h1>
                    <p className="text-xl md:text-2xl mb-8 opacity-90 max-w-3xl mx-auto">
                        Discover our comprehensive range of premium amenities and services designed to enhance your stay
                    </p>
                </div>
            </section>

            {/* Main Facilities */}
            <section className="py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-bold text-gray-900 mb-4">Premium Amenities</h2>
                        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                            Experience luxury at every turn with our carefully curated facilities and services
                        </p>
                    </div>

                    <div className="space-y-20">
                        {facilities.map((facility, index) => {
                            const Icon = facility.icon;
                            const isEven = index % 2 === 0;

                            return (
                                <div key={facility.id} className={`flex flex-col ${isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'} items-center gap-12`}>
                                    {/* Image */}
                                    <div className="flex-1">
                                        <div className="relative">
                                            <Image
                                                src={facility.image}
                                                alt={facility.name}
                                                width={600}
                                                height={400}
                                                className="w-full h-96 object-cover rounded-lg shadow-lg"
                                            />
                                            <div className="absolute top-6 left-6 bg-white p-3 rounded-full shadow-lg">
                                                <Icon className="h-8 w-8 text-blue-600" />
                                            </div>
                                        </div>
                                    </div>

                                    {/* Content */}
                                    <div className="flex-1">
                                        <h3 className="text-3xl font-bold text-gray-900 mb-4">{facility.name}</h3>
                                        <p className="text-lg text-gray-600 mb-6">{facility.longDescription}</p>

                                        {/* Features Grid */}
                                        <div className="grid grid-cols-2 gap-3 mb-6">
                                            {facility.features.map((feature, featureIndex) => (
                                                <div key={featureIndex} className="flex items-center text-gray-700">
                                                    <div className="w-2 h-2 bg-blue-600 rounded-full mr-3"></div>
                                                    <span className="text-sm">{feature}</span>
                                                </div>
                                            ))}
                                        </div>

                                        {/* Facility Info */}
                                        <div className="bg-gray-50 rounded-lg p-4 space-y-2">
                                            <div className="flex justify-between items-center">
                                                <span className="text-sm font-medium text-gray-700">Hours:</span>
                                                <span className="text-sm text-gray-600">{facility.hours}</span>
                                            </div>
                                            <div className="flex justify-between items-center">
                                                <span className="text-sm font-medium text-gray-700">Location:</span>
                                                <span className="text-sm text-gray-600">{facility.location}</span>
                                            </div>
                                            <div className="flex justify-between items-center">
                                                <span className="text-sm font-medium text-gray-700">Contact:</span>
                                                <a href={`mailto:${facility.contact}`} className="text-sm text-blue-600 hover:text-blue-700">
                                                    {facility.contact}
                                                </a>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* Additional Services */}
            <section className="py-20 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-bold text-gray-900 mb-4">Additional Services</h2>
                        <p className="text-xl text-gray-600">
                            Comprehensive services to make your stay comfortable and convenient
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {additionalServices.map((service, index) => {
                            const Icon = service.icon;
                            return (
                                <div key={index} className="bg-white p-6 rounded-lg shadow-sm text-center hover:shadow-md transition-shadow duration-300">
                                    <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-4">
                                        <Icon className="h-8 w-8 text-blue-600" />
                                    </div>
                                    <h3 className="text-lg font-semibold text-gray-900 mb-2">{service.name}</h3>
                                    <p className="text-gray-600 text-sm">{service.description}</p>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* Policies Section */}
            <section className="py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-bold text-gray-900 mb-4">Facility Policies</h2>
                        <p className="text-xl text-gray-600">
                            Please review our facility guidelines to ensure the best experience for all guests
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        <div className="bg-white p-6 rounded-lg shadow-sm border-l-4 border-blue-600">
                            <h3 className="text-lg font-semibold text-gray-900 mb-3">Pool & Spa</h3>
                            <ul className="text-gray-600 text-sm space-y-2">
                                <li>• Children must be supervised at all times</li>
                                <li>• No glass containers in pool area</li>
                                <li>• Spa treatments require advance booking</li>
                                <li>• Quiet hours: 10 PM - 8 AM</li>
                            </ul>
                        </div>

                        <div className="bg-white p-6 rounded-lg shadow-sm border-l-4 border-green-600">
                            <h3 className="text-lg font-semibold text-gray-900 mb-3">Fitness Center</h3>
                            <ul className="text-gray-600 text-sm space-y-2">
                                <li>• Minimum age 16 years</li>
                                <li>• Proper athletic attire required</li>
                                <li>• Towels provided</li>
                                <li>• Personal training by appointment</li>
                            </ul>
                        </div>

                        <div className="bg-white p-6 rounded-lg shadow-sm border-l-4 border-purple-600">
                            <h3 className="text-lg font-semibold text-gray-900 mb-3">Business Center</h3>
                            <ul className="text-gray-600 text-sm space-y-2">
                                <li>• Meeting rooms require reservation</li>
                                <li>• A/V equipment available</li>
                                <li>• Catering can be arranged</li>
                                <li>• Technical support provided</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-20 bg-blue-600 text-white">
                <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
                    <h2 className="text-4xl font-bold mb-6">Experience Our Facilities</h2>
                    <p className="text-xl mb-8 opacity-90">
                        Book your stay today and enjoy access to all our premium amenities and services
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
                            Learn More
                        </Link>
                    </div>
                </div>
            </section>

        </div>
    );
}
