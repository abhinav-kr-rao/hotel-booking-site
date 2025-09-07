'use client';

import { useState } from 'react';
import Image from 'next/image';
import { XMarkIcon, ChevronLeftIcon, ChevronRightIcon } from '@heroicons/react/24/outline';

interface GalleryImage {
    id: number;
    src: string;
    title: string;
    category: string;
    description: string;
}

const galleryImages: GalleryImage[] = [
    // Hotel Exterior
    {
        id: 1,
        src: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
        title: 'Hotel Exterior',
        category: 'exterior',
        description: 'Grand Palace Hotel stunning architecture and entrance'
    },
    {
        id: 2,
        src: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
        title: 'Evening View',
        category: 'exterior',
        description: 'Beautiful evening illumination of the hotel'
    },

    // Rooms
    {
        id: 3,
        src: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
        title: 'Deluxe Room',
        category: 'rooms',
        description: 'Spacious deluxe room with modern amenities'
    },
    {
        id: 4,
        src: 'https://images.unsplash.com/photo-1566665797739-1674de7a421a?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
        title: 'Executive Suite Living Area',
        category: 'rooms',
        description: 'Elegant living area in our executive suite'
    },
    {
        id: 5,
        src: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
        title: 'Presidential Suite Bedroom',
        category: 'rooms',
        description: 'Luxurious presidential suite with city views'
    },
    {
        id: 6,
        src: 'https://images.unsplash.com/photo-1540518614846-7eded85cb7e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
        title: 'Bathroom',
        category: 'rooms',
        description: 'Marble bathroom with premium fixtures'
    },

    // Dining
    {
        id: 7,
        src: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
        title: 'Main Restaurant',
        category: 'dining',
        description: 'Elegant dining room with panoramic city views'
    },
    {
        id: 8,
        src: 'https://images.unsplash.com/photo-1551218808-94e220e084d2?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
        title: 'Bar & Lounge',
        category: 'dining',
        description: 'Sophisticated bar with craft cocktails'
    },
    {
        id: 9,
        src: 'https://images.unsplash.com/photo-1578474846511-04ba529f0b88?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
        title: 'Private Dining',
        category: 'dining',
        description: 'Intimate private dining room for special occasions'
    },

    // Facilities
    {
        id: 10,
        src: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
        title: 'Fitness Center',
        category: 'facilities',
        description: 'State-of-the-art fitness equipment'
    },
    {
        id: 11,
        src: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
        title: 'Spa Treatment Room',
        category: 'facilities',
        description: 'Tranquil spa treatment room'
    },
    {
        id: 12,
        src: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
        title: 'Swimming Pool',
        category: 'facilities',
        description: 'Rooftop infinity pool with city views'
    },
    {
        id: 13,
        src: 'https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
        title: 'Business Center',
        category: 'facilities',
        description: 'Modern business center and meeting rooms'
    },

    // Events
    {
        id: 14,
        src: 'https://images.unsplash.com/photo-1519167758481-83f29c7c8e8e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
        title: 'Ballroom',
        category: 'events',
        description: 'Grand ballroom for weddings and events'
    },
    {
        id: 15,
        src: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
        title: 'Conference Hall',
        category: 'events',
        description: 'Modern conference facilities'
    },
    {
        id: 16,
        src: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
        title: 'Outdoor Terrace',
        category: 'events',
        description: 'Beautiful outdoor terrace for events'
    }
];

const categories = [
    { id: 'all', name: 'All Photos', count: galleryImages.length },
    { id: 'exterior', name: 'Hotel Exterior', count: galleryImages.filter(img => img.category === 'exterior').length },
    { id: 'rooms', name: 'Rooms & Suites', count: galleryImages.filter(img => img.category === 'rooms').length },
    { id: 'dining', name: 'Dining', count: galleryImages.filter(img => img.category === 'dining').length },
    { id: 'facilities', name: 'Facilities', count: galleryImages.filter(img => img.category === 'facilities').length },
    { id: 'events', name: 'Events', count: galleryImages.filter(img => img.category === 'events').length }
];

export default function GalleryPage() {
    const [selectedCategory, setSelectedCategory] = useState('all');
    const [selectedImage, setSelectedImage] = useState<GalleryImage | null>(null);
    const [currentImageIndex, setCurrentImageIndex] = useState(0);

    const filteredImages = selectedCategory === 'all'
        ? galleryImages
        : galleryImages.filter(img => img.category === selectedCategory);

    const openLightbox = (image: GalleryImage) => {
        setSelectedImage(image);
        setCurrentImageIndex(filteredImages.findIndex(img => img.id === image.id));
    };

    const closeLightbox = () => {
        setSelectedImage(null);
    };

    const nextImage = () => {
        const nextIndex = (currentImageIndex + 1) % filteredImages.length;
        setCurrentImageIndex(nextIndex);
        setSelectedImage(filteredImages[nextIndex]);
    };

    const prevImage = () => {
        const prevIndex = currentImageIndex === 0 ? filteredImages.length - 1 : currentImageIndex - 1;
        setCurrentImageIndex(prevIndex);
        setSelectedImage(filteredImages[prevIndex]);
    };

    return (
        <div className="min-h-screen bg-white">
           
            {/* Hero Section */}
            <section className="relative py-24 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h1 className="text-5xl md:text-6xl font-bold mb-6">
                        Photo Gallery
                    </h1>
                    <p className="text-xl md:text-2xl mb-8 opacity-90 max-w-3xl mx-auto">
                        Explore our stunning hotel through our curated collection of photography showcasing luxury and elegance
                    </p>
                </div>
            </section>

            {/* Category Filters */}
            <section className="py-12 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-wrap justify-center gap-4">
                        {categories.map((category) => (
                            <button
                                key={category.id}
                                onClick={() => setSelectedCategory(category.id)}
                                className={`px-6 py-3 rounded-full font-medium transition-colors duration-200 ${selectedCategory === category.id
                                    ? 'bg-blue-600 text-white'
                                    : 'bg-white text-gray-700 hover:bg-gray-100 shadow-sm'
                                    }`}
                            >
                                {category.name} ({category.count})
                            </button>
                        ))}
                    </div>
                </div>
            </section>

            {/* Gallery Grid */}
            <section className="py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {filteredImages.map((image) => (
                            <div
                                key={image.id}
                                className="group relative bg-white rounded-lg shadow-sm overflow-hidden hover:shadow-lg transition-shadow duration-300 cursor-pointer"
                                onClick={() => openLightbox(image)}
                            >
                                <div className="aspect-square relative overflow-hidden">
                                    <Image
                                        src={image.src}
                                        alt={image.title}
                                        fill
                                        className="object-cover group-hover:scale-105 transition-transform duration-300"
                                    />
                                    <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-opacity duration-300 flex items-center justify-center">
                                        <div className="text-white text-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                            <h3 className="text-lg font-semibold mb-1">{image.title}</h3>
                                            <p className="text-sm opacity-90">Click to view</p>
                                        </div>
                                    </div>
                                </div>
                                <div className="p-4">
                                    <h3 className="font-semibold text-gray-900 mb-1">{image.title}</h3>
                                    <p className="text-sm text-gray-600">{image.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Lightbox Modal */}
            {selectedImage && (
                <div className="fixed inset-0 bg-black bg-opacity-90 z-50 flex items-center justify-center p-4">
                    <div className="relative max-w-6xl w-full h-full flex items-center justify-center">
                        {/* Close Button */}
                        <button
                            onClick={closeLightbox}
                            className="absolute top-4 right-4 text-white hover:text-gray-300 z-10"
                        >
                            <XMarkIcon className="h-8 w-8" />
                        </button>

                        {/* Previous Button */}
                        <button
                            onClick={prevImage}
                            className="absolute left-4 text-white hover:text-gray-300 z-10"
                        >
                            <ChevronLeftIcon className="h-12 w-12" />
                        </button>

                        {/* Next Button */}
                        <button
                            onClick={nextImage}
                            className="absolute right-4 text-white hover:text-gray-300 z-10"
                        >
                            <ChevronRightIcon className="h-12 w-12" />
                        </button>

                        {/* Image */}
                        <div className="relative max-h-full max-w-full">
                            <Image
                                src={selectedImage.src}
                                alt={selectedImage.title}
                                width={1200}
                                height={800}
                                className="max-h-full max-w-full object-contain"
                            />

                            {/* Image Info */}
                            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent p-6">
                                <h3 className="text-white text-2xl font-bold mb-2">{selectedImage.title}</h3>
                                <p className="text-gray-300">{selectedImage.description}</p>
                            </div>
                        </div>

                        {/* Image Counter */}
                        <div className="absolute top-4 left-4 text-white text-sm">
                            {currentImageIndex + 1} / {filteredImages.length}
                        </div>
                    </div>
                </div>
            )}

            {/* CTA Section */}
            <section className="py-20 bg-blue-600 text-white">
                <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
                    <h2 className="text-4xl font-bold mb-6">Experience the Luxury Yourself</h2>
                    <p className="text-xl mb-8 opacity-90">
                        These photos only tell part of the story. Book your stay and experience the Grand Palace Hotel in person.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <a
                            href="/booking"
                            className="bg-white text-blue-600 px-8 py-3 rounded-md hover:bg-gray-100 transition-colors duration-200 text-lg font-medium"
                        >
                            Book Your Stay
                        </a>
                        <a
                            href="/rooms"
                            className="border-2 border-white text-white px-8 py-3 rounded-md hover:bg-white hover:text-blue-600 transition-colors duration-200 text-lg font-medium"
                        >
                            View Rooms
                        </a>
                    </div>
                </div>
            </section>

        </div>
    );
}
