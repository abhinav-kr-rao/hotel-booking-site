export default function RoomsPage() {
    const rooms = [
        {
            id: 1,
            name: 'Standard Room',
            price: 199,
            originalPrice: 249,
            size: '25 sqm',
            maxGuests: 2,
            bedType: 'King Size Bed',
            view: 'City View',
            images: [
                '/api/placeholder/400/300',
                '/api/placeholder/400/300',
                '/api/placeholder/400/300'
            ],
            features: [
                'Free WiFi',
                'Air Conditioning',
                'Mini Bar',
                'Flat Screen TV',
                'Room Service',
                'Safe',
                'Hair Dryer',
                'Coffee/Tea Maker'
            ],
            amenities: [
                'Private Bathroom',
                'Work Desk',
                'Telephone',
                'Daily Housekeeping'
            ],
            description: 'Our Standard Rooms offer comfort and elegance with modern amenities. Perfect for business travelers or couples seeking a comfortable stay in the heart of the city.',
            availability: 'Available'
        },
        {
            id: 2,
            name: 'Deluxe Room',
            price: 299,
            originalPrice: 349,
            size: '35 sqm',
            maxGuests: 3,
            bedType: 'King Size Bed + Sofa Bed',
            view: 'Ocean View',
            images: [
                '/api/placeholder/400/300',
                '/api/placeholder/400/300',
                '/api/placeholder/400/300'
            ],
            features: [
                'Free WiFi',
                'Air Conditioning',
                'Mini Bar',
                'Flat Screen TV',
                'Room Service',
                'Safe',
                'Hair Dryer',
                'Coffee/Tea Maker',
                'Balcony',
                'Bathrobe & Slippers'
            ],
            amenities: [
                'Private Bathroom with Bathtub',
                'Work Desk',
                'Telephone',
                'Daily Housekeeping',
                'Complimentary Bottled Water'
            ],
            description: 'Experience luxury in our Deluxe Rooms with stunning ocean views. Features a private balcony and upgraded amenities for an unforgettable stay.',
            availability: 'Available'
        },
        {
            id: 3,
            name: 'Executive Suite',
            price: 499,
            originalPrice: 599,
            size: '55 sqm',
            maxGuests: 4,
            bedType: 'King Size Bed + Living Area',
            view: 'Ocean View',
            images: [
                '/api/placeholder/400/300',
                '/api/placeholder/400/300',
                '/api/placeholder/400/300'
            ],
            features: [
                'Free WiFi',
                'Air Conditioning',
                'Mini Bar',
                'Flat Screen TV',
                'Room Service',
                'Safe',
                'Hair Dryer',
                'Coffee/Tea Maker',
                'Balcony',
                'Bathrobe & Slippers',
                'Kitchenette',
                'Separate Living Room'
            ],
            amenities: [
                'Marble Bathroom with Bathtub',
                'Work Desk',
                'Telephone',
                'Daily Housekeeping',
                'Complimentary Bottled Water',
                'Executive Lounge Access',
                'Complimentary Breakfast'
            ],
            description: 'Our Executive Suites offer separate living and sleeping areas with premium amenities. Includes access to the executive lounge and complimentary breakfast.',
            availability: 'Limited'
        },
        {
            id: 4,
            name: 'Presidential Suite',
            price: 899,
            originalPrice: 1099,
            size: '85 sqm',
            maxGuests: 6,
            bedType: '2 Bedrooms + Living Area',
            view: 'Panoramic View',
            images: [
                '/api/placeholder/400/300',
                '/api/placeholder/400/300',
                '/api/placeholder/400/300'
            ],
            features: [
                'Free WiFi',
                'Air Conditioning',
                'Mini Bar',
                'Multiple Flat Screen TVs',
                '24/7 Room Service',
                'Safe',
                'Hair Dryer',
                'Coffee/Tea Maker',
                'Private Terrace',
                'Bathrobe & Slippers',
                'Full Kitchen',
                'Dining Area',
                'Master Bedroom',
                'Guest Bedroom'
            ],
            amenities: [
                'Luxury Marble Bathrooms',
                'Work Desk',
                'Multiple Telephones',
                'Daily Housekeeping',
                'Complimentary Bottled Water',
                'Executive Lounge Access',
                'Complimentary Breakfast',
                'Butler Service',
                'Airport Transfer'
            ],
            description: 'The ultimate luxury experience with two bedrooms, full kitchen, private terrace, and dedicated butler service. Perfect for VIP guests and extended stays.',
            availability: 'Available'
        }
    ];

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Header */}
            <div className="bg-white shadow-sm">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <h1 className="text-3xl font-bold text-gray-900">Rooms & Suites</h1>
                            <p className="text-gray-600 mt-1">Choose from our collection of elegantly designed accommodations</p>
                        </div>
                        <div className="flex items-center space-x-4">
                            <select className="border border-gray-300 rounded-md px-3 py-2 text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500">
                                <option>Sort by Price</option>
                                <option>Price: Low to High</option>
                                <option>Price: High to Low</option>
                                <option>Room Size</option>
                            </select>
                            <select className="border border-gray-300 rounded-md px-3 py-2 text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500">
                                <option>All Rooms</option>
                                <option>Available Only</option>
                                <option>City View</option>
                                <option>Ocean View</option>
                            </select>
                        </div>
                    </div>
                </div>
            </div>

            {/* Rooms Grid */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {rooms.map((room) => (
                        <div key={room.id} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
                            {/* Room Image */}
                            <div className="relative h-64 bg-gradient-to-br from-blue-400 to-purple-500">
                                <div className="absolute top-4 right-4">
                                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${room.availability === 'Available'
                                            ? 'bg-green-100 text-green-800'
                                            : 'bg-yellow-100 text-yellow-800'
                                        }`}>
                                        {room.availability}
                                    </span>
                                </div>
                                <div className="absolute bottom-4 left-4">
                                    <div className="bg-black bg-opacity-50 text-white px-3 py-1 rounded-md">
                                        {room.size} • {room.maxGuests} Guests
                                    </div>
                                </div>
                            </div>

                            {/* Room Details */}
                            <div className="p-6">
                                <div className="flex justify-between items-start mb-4">
                                    <div>
                                        <h3 className="text-xl font-bold text-gray-900">{room.name}</h3>
                                        <p className="text-gray-600">{room.bedType} • {room.view}</p>
                                    </div>
                                    <div className="text-right">
                                        <div className="flex items-center space-x-2">
                                            <span className="text-sm text-gray-500 line-through">${room.originalPrice}</span>
                                            <span className="text-2xl font-bold text-blue-600">${room.price}</span>
                                        </div>
                                        <p className="text-sm text-gray-500">per night</p>
                                    </div>
                                </div>

                                <p className="text-gray-600 mb-4">{room.description}</p>

                                {/* Features */}
                                <div className="mb-4">
                                    <h4 className="text-sm font-semibold text-gray-900 mb-2">Room Features</h4>
                                    <div className="grid grid-cols-2 gap-2">
                                        {room.features.slice(0, 6).map((feature, index) => (
                                            <div key={index} className="flex items-center text-sm text-gray-600">
                                                <svg className="w-4 h-4 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                                </svg>
                                                {feature}
                                            </div>
                                        ))}
                                    </div>
                                    {room.features.length > 6 && (
                                        <button className="text-blue-600 text-sm mt-2 hover:underline">
                                            + {room.features.length - 6} more features
                                        </button>
                                    )}
                                </div>

                                {/* Amenities */}
                                <div className="mb-6">
                                    <h4 className="text-sm font-semibold text-gray-900 mb-2">Amenities</h4>
                                    <div className="flex flex-wrap gap-2">
                                        {room.amenities.map((amenity, index) => (
                                            <span key={index} className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">
                                                {amenity}
                                            </span>
                                        ))}
                                    </div>
                                </div>

                                {/* Action Buttons */}
                                <div className="flex space-x-3">
                                    <button className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 font-medium transition-colors">
                                        Book Now
                                    </button>
                                    <button className="flex-1 border border-blue-600 text-blue-600 py-2 px-4 rounded-md hover:bg-blue-50 font-medium transition-colors">
                                        View Details
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Quick Booking Section */}
            <div className="bg-blue-600 text-white py-12">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-8">
                        <h3 className="text-2xl font-bold mb-2">Ready to Book Your Perfect Room?</h3>
                        <p className="text-blue-100">Select your dates and book instantly with our best rate guarantee</p>
                    </div>

                    <div className="bg-white rounded-lg shadow-lg p-6 max-w-4xl mx-auto">
                        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                            <div className="flex flex-col">
                                <label className="text-gray-700 text-sm font-medium mb-2">Check-in</label>
                                <input
                                    type="date"
                                    className="border border-gray-300 rounded-md px-3 py-2 text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                />
                            </div>
                            <div className="flex flex-col">
                                <label className="text-gray-700 text-sm font-medium mb-2">Check-out</label>
                                <input
                                    type="date"
                                    className="border border-gray-300 rounded-md px-3 py-2 text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                />
                            </div>
                            <div className="flex flex-col">
                                <label className="text-gray-700 text-sm font-medium mb-2">Guests</label>
                                <select className="border border-gray-300 rounded-md px-3 py-2 text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500">
                                    <option>1 Guest</option>
                                    <option>2 Guests</option>
                                    <option>3 Guests</option>
                                    <option>4+ Guests</option>
                                </select>
                            </div>
                            <div className="flex flex-col">
                                <label className="text-gray-700 text-sm font-medium mb-2 opacity-0">Book</label>
                                <button className="bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 font-medium h-full">
                                    Check Availability
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}