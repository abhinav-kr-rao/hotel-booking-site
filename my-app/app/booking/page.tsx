'use client';

import { useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Image from 'next/image';
import {
    CalendarIcon,
    UserGroupIcon,
    CheckIcon,
    XMarkIcon,
    PlusIcon,
    MinusIcon,
    CreditCardIcon,
    LockClosedIcon
} from '@heroicons/react/24/outline';

interface Room {
    id: number;
    name: string;
    price: number;
    maxGuests: number;
    image: string;
    amenities: string[];
}

interface SelectedRoom {
    room: Room;
    quantity: number;
}

interface GuestInfo {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    address: string;
    city: string;
    country: string;
    zipCode: string;
    specialRequests: string;
}

const availableRooms: Room[] = [
    {
        id: 1,
        name: 'Standard Room',
        price: 149,
        maxGuests: 2,
        image: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
        amenities: ['Free WiFi', 'Air Conditioning', 'Mini Bar', 'Room Service']
    },
    {
        id: 2,
        name: 'Deluxe Room',
        price: 199,
        maxGuests: 3,
        image: 'https://images.unsplash.com/photo-1566665797739-1674de7a421a?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
        amenities: ['Free WiFi', 'Balcony', 'Mini Bar', 'Room Service', 'City View']
    },
    {
        id: 3,
        name: 'Executive Suite',
        price: 399,
        maxGuests: 4,
        image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
        amenities: ['Free WiFi', 'Living Area', 'Jacuzzi', 'Butler Service', 'Premium View']
    },
    {
        id: 4,
        name: 'Presidential Suite',
        price: 799,
        maxGuests: 6,
        image: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
        amenities: ['Free WiFi', 'Private Terrace', 'Personal Chef', 'Limousine Service']
    }
];

function BookingContent() {
    const searchParams = useSearchParams();
    const [currentStep, setCurrentStep] = useState(1);
    const [bookingData, setBookingData] = useState({
        checkIn: searchParams.get('checkIn') || '',
        checkOut: searchParams.get('checkOut') || '',
        guests: parseInt(searchParams.get('guests') || '1'),
        rooms: parseInt(searchParams.get('rooms') || '1')
    });

    const [selectedRooms, setSelectedRooms] = useState<SelectedRoom[]>([]);
    const [guestInfo, setGuestInfo] = useState<GuestInfo>({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        address: '',
        city: '',
        country: '',
        zipCode: '',
        specialRequests: ''
    });

    const [paymentInfo, setPaymentInfo] = useState({
        cardNumber: '',
        expiryDate: '',
        cvv: '',
        cardName: ''
    });

    const calculateNights = () => {
        if (bookingData.checkIn && bookingData.checkOut) {
            const checkIn = new Date(bookingData.checkIn);
            const checkOut = new Date(bookingData.checkOut);
            const diffTime = Math.abs(checkOut.getTime() - checkIn.getTime());
            return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        }
        return 1;
    };

    const calculateTotal = () => {
        const nights = calculateNights();
        const roomTotal = selectedRooms.reduce((total, selectedRoom) => {
            return total + (selectedRoom.room.price * selectedRoom.quantity * nights);
        }, 0);
        const tax = roomTotal * 0.12; // 12% tax
        const serviceFee = 25;
        return {
            subtotal: roomTotal,
            tax: tax,
            serviceFee: serviceFee,
            total: roomTotal + tax + serviceFee
        };
    };

    const addRoom = (room: Room) => {
        const existing = selectedRooms.find(sr => sr.room.id === room.id);
        if (existing) {
            setSelectedRooms(selectedRooms.map(sr =>
                sr.room.id === room.id
                    ? { ...sr, quantity: sr.quantity + 1 }
                    : sr
            ));
        } else {
            setSelectedRooms([...selectedRooms, { room, quantity: 1 }]);
        }
    };

    const removeRoom = (roomId: number) => {
        setSelectedRooms(selectedRooms.filter(sr => sr.room.id !== roomId));
    };

    const updateRoomQuantity = (roomId: number, change: number) => {
        setSelectedRooms(selectedRooms.map(sr => {
            if (sr.room.id === roomId) {
                const newQuantity = sr.quantity + change;
                return newQuantity > 0 ? { ...sr, quantity: newQuantity } : sr;
            }
            return sr;
        }).filter(sr => sr.quantity > 0));
    };

    const handleNext = () => {
        if (currentStep < 3) {
            setCurrentStep(currentStep + 1);
        }
    };

    const handleBack = () => {
        if (currentStep > 1) {
            setCurrentStep(currentStep - 1);
        }
    };

    const handleBooking = () => {
        // In a real app, this would process the payment and create the booking
        alert('Booking confirmed! You will receive a confirmation email shortly.');
    };

    const isStepValid = () => {
        switch (currentStep) {
            case 1:
                return bookingData.checkIn && bookingData.checkOut && selectedRooms.length > 0;
            case 2:
                return guestInfo.firstName && guestInfo.lastName && guestInfo.email && guestInfo.phone;
            case 3:
                return paymentInfo.cardNumber && paymentInfo.expiryDate && paymentInfo.cvv && paymentInfo.cardName;
            default:
                return false;
        }
    };

    return (
        <div className="min-h-screen bg-gray-50">
         

            {/* Progress Steps */}
            <div className="bg-white shadow-sm">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
                    <div className="flex items-center justify-between">
                        {[1, 2, 3].map((step) => (
                            <div key={step} className="flex items-center">
                                <div className={`flex items-center justify-center w-10 h-10 rounded-full ${currentStep >= step ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-600'
                                    }`}>
                                    {currentStep > step ? (
                                        <CheckIcon className="h-6 w-6" />
                                    ) : (
                                        <span>{step}</span>
                                    )}
                                </div>
                                <div className="ml-3">
                                    <div className={`text-sm font-medium ${currentStep >= step ? 'text-blue-600' : 'text-gray-500'
                                        }`}>
                                        {step === 1 && 'Select Rooms'}
                                        {step === 2 && 'Guest Details'}
                                        {step === 3 && 'Payment'}
                                    </div>
                                </div>
                                {step < 3 && (
                                    <div className={`hidden sm:block w-20 h-1 mx-4 ${currentStep > step ? 'bg-blue-600' : 'bg-gray-200'
                                        }`}></div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                    {/* Main Content */}
                    <div className="lg:col-span-2">

                        {/* Step 1: Room Selection */}
                        {currentStep === 1 && (
                            <div className="bg-white rounded-lg shadow-sm p-6">
                                <h2 className="text-2xl font-bold text-gray-900 mb-6">Select Your Rooms</h2>

                                {/* Booking Details */}
                                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8 p-4 bg-gray-50 rounded-lg">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Check-in</label>
                                        <input
                                            type="date"
                                            value={bookingData.checkIn}
                                            onChange={(e) => setBookingData({ ...bookingData, checkIn: e.target.value })}
                                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                            min={new Date().toISOString().split('T')[0]}
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Check-out</label>
                                        <input
                                            type="date"
                                            value={bookingData.checkOut}
                                            onChange={(e) => setBookingData({ ...bookingData, checkOut: e.target.value })}
                                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                            min={bookingData.checkIn}
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Guests</label>
                                        <select
                                            value={bookingData.guests}
                                            onChange={(e) => setBookingData({ ...bookingData, guests: parseInt(e.target.value) })}
                                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                        >
                                            {[1, 2, 3, 4, 5, 6, 7, 8].map(num => (
                                                <option key={num} value={num}>{num} Guest{num > 1 ? 's' : ''}</option>
                                            ))}
                                        </select>
                                    </div>
                                    <div className="flex items-end">
                                        <div className="text-sm text-gray-600">
                                            {calculateNights()} night{calculateNights() > 1 ? 's' : ''}
                                        </div>
                                    </div>
                                </div>

                                {/* Available Rooms */}
                                <div className="space-y-6">
                                    {availableRooms.map((room) => (
                                        <div key={room.id} className="border border-gray-200 rounded-lg p-6">
                                            <div className="flex flex-col md:flex-row gap-6">
                                                <div className="md:w-1/3">
                                                    <Image
                                                        src={room.image}
                                                        alt={room.name}
                                                        width={300}
                                                        height={200}
                                                        className="w-full h-48 object-cover rounded-lg"
                                                    />
                                                </div>
                                                <div className="md:w-2/3">
                                                    <div className="flex justify-between items-start mb-4">
                                                        <div>
                                                            <h3 className="text-xl font-bold text-gray-900">{room.name}</h3>
                                                            <p className="text-gray-600">Up to {room.maxGuests} guests</p>
                                                        </div>
                                                        <div className="text-right">
                                                            <div className="text-2xl font-bold text-gray-900">${room.price}</div>
                                                            <div className="text-sm text-gray-500">per night</div>
                                                        </div>
                                                    </div>

                                                    <div className="mb-4">
                                                        <div className="flex flex-wrap gap-2">
                                                            {room.amenities.map((amenity, index) => (
                                                                <span key={index} className="bg-gray-100 text-gray-700 px-2 py-1 rounded-full text-xs">
                                                                    {amenity}
                                                                </span>
                                                            ))}
                                                        </div>
                                                    </div>

                                                    <div className="flex items-center justify-between">
                                                        <button
                                                            onClick={() => addRoom(room)}
                                                            className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors duration-200"
                                                        >
                                                            Add Room
                                                        </button>

                                                        {selectedRooms.find(sr => sr.room.id === room.id) && (
                                                            <div className="flex items-center space-x-3">
                                                                <button
                                                                    onClick={() => updateRoomQuantity(room.id, -1)}
                                                                    className="w-8 h-8 flex items-center justify-center border border-gray-300 rounded-full hover:bg-gray-50"
                                                                >
                                                                    <MinusIcon className="h-4 w-4" />
                                                                </button>
                                                                <span className="font-medium">
                                                                    {selectedRooms.find(sr => sr.room.id === room.id)?.quantity || 0}
                                                                </span>
                                                                <button
                                                                    onClick={() => updateRoomQuantity(room.id, 1)}
                                                                    className="w-8 h-8 flex items-center justify-center border border-gray-300 rounded-full hover:bg-gray-50"
                                                                >
                                                                    <PlusIcon className="h-4 w-4" />
                                                                </button>
                                                                <button
                                                                    onClick={() => removeRoom(room.id)}
                                                                    className="text-red-600 hover:text-red-700"
                                                                >
                                                                    <XMarkIcon className="h-5 w-5" />
                                                                </button>
                                                            </div>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Step 2: Guest Information */}
                        {currentStep === 2 && (
                            <div className="bg-white rounded-lg shadow-sm p-6">
                                <h2 className="text-2xl font-bold text-gray-900 mb-6">Guest Information</h2>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">First Name *</label>
                                        <input
                                            type="text"
                                            value={guestInfo.firstName}
                                            onChange={(e) => setGuestInfo({ ...guestInfo, firstName: e.target.value })}
                                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                            required
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Last Name *</label>
                                        <input
                                            type="text"
                                            value={guestInfo.lastName}
                                            onChange={(e) => setGuestInfo({ ...guestInfo, lastName: e.target.value })}
                                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                            required
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Email *</label>
                                        <input
                                            type="email"
                                            value={guestInfo.email}
                                            onChange={(e) => setGuestInfo({ ...guestInfo, email: e.target.value })}
                                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                            required
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Phone *</label>
                                        <input
                                            type="tel"
                                            value={guestInfo.phone}
                                            onChange={(e) => setGuestInfo({ ...guestInfo, phone: e.target.value })}
                                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                            required
                                        />
                                    </div>

                                    <div className="md:col-span-2">
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Address</label>
                                        <input
                                            type="text"
                                            value={guestInfo.address}
                                            onChange={(e) => setGuestInfo({ ...guestInfo, address: e.target.value })}
                                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">City</label>
                                        <input
                                            type="text"
                                            value={guestInfo.city}
                                            onChange={(e) => setGuestInfo({ ...guestInfo, city: e.target.value })}
                                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Country</label>
                                        <input
                                            type="text"
                                            value={guestInfo.country}
                                            onChange={(e) => setGuestInfo({ ...guestInfo, country: e.target.value })}
                                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                        />
                                    </div>

                                    <div className="md:col-span-2">
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Special Requests</label>
                                        <textarea
                                            value={guestInfo.specialRequests}
                                            onChange={(e) => setGuestInfo({ ...guestInfo, specialRequests: e.target.value })}
                                            rows={3}
                                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                            placeholder="Any special requests or requirements..."
                                        />
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Step 3: Payment */}
                        {currentStep === 3 && (
                            <div className="bg-white rounded-lg shadow-sm p-6">
                                <h2 className="text-2xl font-bold text-gray-900 mb-6">Payment Information</h2>

                                <div className="mb-6">
                                    <div className="flex items-center space-x-2 text-green-600 mb-4">
                                        <LockClosedIcon className="h-5 w-5" />
                                        <span className="text-sm">Your payment information is secure and encrypted</span>
                                    </div>

                                    <div className="grid grid-cols-1 gap-6">
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-1">Cardholder Name *</label>
                                            <input
                                                type="text"
                                                value={paymentInfo.cardName}
                                                onChange={(e) => setPaymentInfo({ ...paymentInfo, cardName: e.target.value })}
                                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                                required
                                            />
                                        </div>

                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-1">Card Number *</label>
                                            <input
                                                type="text"
                                                value={paymentInfo.cardNumber}
                                                onChange={(e) => setPaymentInfo({ ...paymentInfo, cardNumber: e.target.value })}
                                                placeholder="1234 5678 9012 3456"
                                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                                required
                                            />
                                        </div>

                                        <div className="grid grid-cols-2 gap-4">
                                            <div>
                                                <label className="block text-sm font-medium text-gray-700 mb-1">Expiry Date *</label>
                                                <input
                                                    type="text"
                                                    value={paymentInfo.expiryDate}
                                                    onChange={(e) => setPaymentInfo({ ...paymentInfo, expiryDate: e.target.value })}
                                                    placeholder="MM/YY"
                                                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                                    required
                                                />
                                            </div>

                                            <div>
                                                <label className="block text-sm font-medium text-gray-700 mb-1">CVV *</label>
                                                <input
                                                    type="text"
                                                    value={paymentInfo.cvv}
                                                    onChange={(e) => setPaymentInfo({ ...paymentInfo, cvv: e.target.value })}
                                                    placeholder="123"
                                                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                                    required
                                                />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Navigation Buttons */}
                        <div className="flex justify-between mt-8">
                            <button
                                onClick={handleBack}
                                disabled={currentStep === 1}
                                className={`px-6 py-3 rounded-md font-medium ${currentStep === 1
                                        ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                                        : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                                    }`}
                            >
                                Back
                            </button>

                            {currentStep < 3 ? (
                                <button
                                    onClick={handleNext}
                                    disabled={!isStepValid()}
                                    className={`px-6 py-3 rounded-md font-medium ${isStepValid()
                                            ? 'bg-blue-600 text-white hover:bg-blue-700'
                                            : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                                        }`}
                                >
                                    Continue
                                </button>
                            ) : (
                                <button
                                    onClick={handleBooking}
                                    disabled={!isStepValid()}
                                    className={`px-6 py-3 rounded-md font-medium flex items-center space-x-2 ${isStepValid()
                                            ? 'bg-green-600 text-white hover:bg-green-700'
                                            : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                                        }`}
                                >
                                    <CreditCardIcon className="h-5 w-5" />
                                    <span>Complete Booking</span>
                                </button>
                            )}
                        </div>
                    </div>

                    {/* Booking Summary Sidebar */}
                    <div className="lg:col-span-1">
                        <div className="bg-white rounded-lg shadow-sm p-6 sticky top-4">
                            <h3 className="text-xl font-bold text-gray-900 mb-4">Booking Summary</h3>

                            {/* Dates and Guests */}
                            <div className="border-b border-gray-200 pb-4 mb-4">
                                <div className="flex items-center space-x-2 text-gray-600 mb-2">
                                    <CalendarIcon className="h-5 w-5" />
                                    <span className="text-sm">
                                        {bookingData.checkIn} to {bookingData.checkOut}
                                    </span>
                                </div>
                                <div className="flex items-center space-x-2 text-gray-600 mb-2">
                                    <UserGroupIcon className="h-5 w-5" />
                                    <span className="text-sm">{bookingData.guests} guest{bookingData.guests > 1 ? 's' : ''}</span>
                                </div>
                                <div className="text-sm text-gray-600">
                                    {calculateNights()} night{calculateNights() > 1 ? 's' : ''}
                                </div>
                            </div>

                            {/* Selected Rooms */}
                            {selectedRooms.length > 0 && (
                                <div className="border-b border-gray-200 pb-4 mb-4">
                                    <h4 className="font-semibold text-gray-900 mb-3">Selected Rooms</h4>
                                    {selectedRooms.map((selectedRoom) => (
                                        <div key={selectedRoom.room.id} className="flex justify-between items-center mb-2">
                                            <div>
                                                <div className="font-medium text-gray-900">{selectedRoom.room.name}</div>
                                                <div className="text-sm text-gray-600">Qty: {selectedRoom.quantity}</div>
                                            </div>
                                            <div className="text-right">
                                                <div className="font-medium">
                                                    ${selectedRoom.room.price * selectedRoom.quantity * calculateNights()}
                                                </div>
                                                <div className="text-sm text-gray-600">
                                                    ${selectedRoom.room.price}/night
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}

                            {/* Price Breakdown */}
                            {selectedRooms.length > 0 && (
                                <div className="space-y-2">
                                    <div className="flex justify-between">
                                        <span className="text-gray-600">Subtotal</span>
                                        <span>${calculateTotal().subtotal}</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-gray-600">Taxes & Fees</span>
                                        <span>${calculateTotal().tax.toFixed(2)}</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-gray-600">Service Fee</span>
                                        <span>${calculateTotal().serviceFee}</span>
                                    </div>
                                    <div className="border-t border-gray-200 pt-2">
                                        <div className="flex justify-between font-bold text-lg">
                                            <span>Total</span>
                                            <span>${calculateTotal().total.toFixed(2)}</span>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {selectedRooms.length === 0 && (
                                <div className="text-center text-gray-500 py-8">
                                    No rooms selected yet
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>

        </div>
    );
}

export default function BookingPage() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <BookingContent />
        </Suspense>
    );
}
