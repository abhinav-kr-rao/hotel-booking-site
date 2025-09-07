import Link from 'next/link';
import { MapPinIcon, PhoneIcon, EnvelopeIcon } from '@heroicons/react/24/outline';

export default function Footer() {
    return (
        <footer className="bg-gray-900 text-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {/* Hotel Info */}
                    <div>
                        <div className="flex items-center space-x-2 mb-4">
                            <div className="h-10 w-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                                <span className="text-white font-bold text-lg">GP</span>
                            </div>
                            <span className="text-xl font-bold">Grand Palace Hotel</span>
                        </div>
                        <p className="text-gray-300 mb-4">
                            Experience luxury and comfort in the heart of the city. Your perfect getaway awaits.
                        </p>
                        <div className="flex space-x-4">
                            <a href="#" className="text-gray-300 hover:text-white transition-colors">
                                <span className="sr-only">Facebook</span>
                                <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
                                </svg>
                            </a>
                            <a href="#" className="text-gray-300 hover:text-white transition-colors">
                                <span className="sr-only">Instagram</span>
                                <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 6.62 5.367 11.987 11.988 11.987c6.62 0 11.987-5.367 11.987-11.987C23.975 5.367 18.608.029 12.017.029zM15.629 18.056H8.353V8.294h7.276v9.762zm-3.641-11.094c-1.211 0-2.194-.983-2.194-2.194s.983-2.194 2.194-2.194 2.194.983 2.194 2.194-.983 2.194-2.194 2.194z" />
                                </svg>
                            </a>
                            <a href="#" className="text-gray-300 hover:text-white transition-colors">
                                <span className="sr-only">Twitter</span>
                                <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84" />
                                </svg>
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
                        <ul className="space-y-2">
                            <li><Link href="/rooms" className="text-gray-300 hover:text-white transition-colors">Rooms & Suites</Link></li>
                            <li><Link href="/facilities" className="text-gray-300 hover:text-white transition-colors">Facilities</Link></li>
                            <li><Link href="/dining" className="text-gray-300 hover:text-white transition-colors">Dining</Link></li>
                            <li><Link href="/gallery" className="text-gray-300 hover:text-white transition-colors">Gallery</Link></li>
                            <li><Link href="/contact" className="text-gray-300 hover:text-white transition-colors">Contact Us</Link></li>
                        </ul>
                    </div>

                    {/* Services */}
                    <div>
                        <h3 className="text-lg font-semibold mb-4">Services</h3>
                        <ul className="space-y-2">
                            <li><span className="text-gray-300">Room Service</span></li>
                            <li><span className="text-gray-300">Concierge</span></li>
                            <li><span className="text-gray-300">Spa & Wellness</span></li>
                            <li><span className="text-gray-300">Fitness Center</span></li>
                            <li><span className="text-gray-300">Business Center</span></li>
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h3 className="text-lg font-semibold mb-4">Contact Information</h3>
                        <div className="space-y-3">
                            <div className="flex items-start space-x-3">
                                <MapPinIcon className="h-5 w-5 text-blue-400 mt-1 flex-shrink-0" />
                                <span className="text-gray-300">
                                    123 Luxury Avenue,<br />
                                    Downtown District,<br />
                                    New York, NY 10001
                                </span>
                            </div>
                            <div className="flex items-center space-x-3">
                                <PhoneIcon className="h-5 w-5 text-blue-400 flex-shrink-0" />
                                <span className="text-gray-300">+1 (234) 567-890</span>
                            </div>
                            <div className="flex items-center space-x-3">
                                <EnvelopeIcon className="h-5 w-5 text-blue-400 flex-shrink-0" />
                                <span className="text-gray-300">info@grandpalacehotel.com</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="border-t border-gray-800 mt-8 pt-8 text-center">
                    <p className="text-gray-400">
                        © 2025 Grand Palace Hotel. All rights reserved. |
                        <Link href="/privacy" className="hover:text-white ml-1">Privacy Policy</Link> |
                        <Link href="/terms" className="hover:text-white ml-1">Terms of Service</Link>
                    </p>
                </div>
            </div>
        </footer>
    );
}
