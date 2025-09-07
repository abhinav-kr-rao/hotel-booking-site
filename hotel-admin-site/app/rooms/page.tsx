'use client';

import { useState, useEffect } from 'react';
import { PlusIcon, TrashIcon, PencilIcon } from '@heroicons/react/24/outline';
import { supabase } from '../db/supabase/client';
import DashboardLayout from '@/app/components/layout/DashboardLayout';
import { Room } from '../types';

interface RoomData {
    id?: string;
    name: string;
    description: string;
    price: number;
    size: string;
    max_guests: number;
    bed_type: string;
    view: string;
    images: string[];
    amenities: string[];
    available: boolean;
    rating: number;
    created_at?: string;
    updated_at?: string;
}

export default function RoomsPage() {
    const [rooms, setRooms] = useState<RoomData[]>([]);
    const [loading, setLoading] = useState(false);
    const [showModal, setShowModal] = useState(false);
    const [editRoom, setEditRoom] = useState<RoomData | null>(null);
    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const [roomToDelete, setRoomToDelete] = useState<RoomData | null>(null);

    useEffect(() => {
        fetchRooms();
    }, []);

    const fetchRooms = async () => {
        setLoading(true);
        const { data, error } = await supabase.from('rooms').select('*');
        if (!error && data) setRooms(data as RoomData[]);
        else console.error("Error fetching rooms:", error);
        setLoading(false);
    };

    const handleAddRoom = async (roomData: RoomData) => {
        console.log("ADD function ran");
        
        setShowModal(false);
        setEditRoom(null);
         const { id, ...roomDataWithoutId } = roomData;
        const { data, error } = await supabase
            .from('rooms')
            .insert([{ ...roomDataWithoutId }])
            .select().single();

            console.log("Supabse comand");
            
        if (error) {
            console.error("Error adding room", error);
            return;
        }
        if (data) {
            //     const newRoom: Partial<Room>{
            //         name: data.name| '',
            //             description: string,
            //                 price: number,
            //                     maxGuests: number,
            //                         amenities: string[],
            //                             images: string[],
            //                                 size: string,
            //                                     bedType: string,
            //                                         available: boolean,
            //                                             created_at: string,
            //                                                 updated_at: string
            // }
            setRooms(prev => [data, ...prev]);
        }
    };

    const handleEditRoom = (room: RoomData) => {
        setEditRoom(room);
        setShowModal(true);
    };

    const handleUpdateRoom = async (roomData: RoomData) => {
        setShowModal(false);
        setEditRoom(null);
        if (!roomData.id) return;
        const { data, error } = await supabase
            .from('rooms')
            .update({ ...roomData })
            .eq('id', roomData.id)
            .select().single();
        if (error) {
            console.error("Error updating room", error);
            return;
        }
        if (data) {
            setRooms(prev => prev.map(r => r.id === roomData.id ? data : r));
        }
    };

    const handleDeleteRoom = (room: RoomData) => {
        setRoomToDelete(room);
        setShowDeleteModal(true);
    };

    const confirmDeleteRoom = async () => {
        if (!roomToDelete?.id) return;
        const { error } = await supabase
            .from('rooms')
            .delete()
            .eq('id', roomToDelete.id);
        if (error) {
            console.error("Error deleting room", error);
            return;
        }
        setRooms(prev => prev.filter(r => r.id !== roomToDelete.id));
        setShowDeleteModal(false);
        setRoomToDelete(null);
    };

    return (
        <DashboardLayout>
            <div className="max-w-6xl mx-auto p-6">
                <div className="flex justify-between items-center mb-8">
                    <h1 className="text-3xl font-bold text-gray-900">Rooms</h1>
                    <button
                        onClick={() => { setShowModal(true); setEditRoom(null); }}
                        className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                    >
                        <PlusIcon className="h-5 w-5" />
                        Add Room
                    </button>
                </div>
                {loading ? (
                    <div className="text-center py-8 text-gray-500">Loading rooms...</div>
                ) : rooms.length === 0 ? (
                    <div className="text-center py-8 text-gray-500">No rooms found.</div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {rooms.map(room => (
                            <div key={room.id} className="bg-white rounded-lg shadow p-6">
                                <div className="flex items-center gap-4 mb-4">
                                    <img
                                        src={room.images[0] || 'https://via.placeholder.com/120x80'}
                                        alt={room.name}
                                        className="w-32 h-24 object-cover rounded"
                                    />
                                    <div>
                                        <h2 className="text-xl font-semibold">{room.name}</h2>
                                        <div className="text-gray-500">{room.size} • {room.bed_type} • {room.view}</div>
                                        <div className="mt-2 text-blue-600 font-bold">${room.price}/night</div>
                                    </div>
                                </div>
                                <div className="mb-2 text-gray-700">{room.description}</div>
                                <div className="mb-2 text-sm text-gray-500">Max Guests: {room.max_guests}</div>
                                <div className="mb-2 text-sm text-gray-500">Amenities: {room.amenities.join(', ')}</div>
                                <div className="mb-2 text-sm text-gray-500">Rating: {room.rating}</div>
                                <div className="mb-2 text-sm">
                                    <span className={`px-2 py-1 rounded ${room.available ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                                        {room.available ? 'Available' : 'Unavailable'}
                                    </span>
                                </div>
                                <div className="flex gap-2 mt-4">
                                    <button
                                        onClick={() => handleEditRoom(room)}
                                        className="p-2 text-gray-400 hover:text-blue-600"
                                        title="Edit room"
                                    >
                                        <PencilIcon className="h-5 w-5" />
                                    </button>
                                    <button
                                        onClick={() => handleDeleteRoom(room)}
                                        className="p-2 text-gray-400 hover:text-red-600"
                                        title="Delete room"
                                    >
                                        <TrashIcon className="h-5 w-5" />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
                {/* Add/Edit Room Modal */}
                {showModal && (
                    <RoomModal
                        room={editRoom}
                        onSubmit={editRoom ? handleUpdateRoom : handleAddRoom}
                        onClose={() => { setShowModal(false); setEditRoom(null); }}
                    />
                )}
                {/* Delete Confirmation Modal */}
                {showDeleteModal && roomToDelete && (
                    <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50 flex items-center justify-center">
                        <div className="relative p-6 border w-full max-w-md shadow-lg rounded-md bg-white">
                            <h2 className="text-xl font-bold mb-4">Delete Room</h2>
                            <p className="mb-6">Are you sure you want to delete <span className="font-semibold">{roomToDelete.name}</span>? This action cannot be undone.</p>
                            <div className="flex justify-end gap-4">
                                <button
                                    type="button"
                                    onClick={() => setShowDeleteModal(false)}
                                    className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="button"
                                    onClick={confirmDeleteRoom}
                                    className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 font-medium"
                                >
                                    Delete
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </DashboardLayout>
    );
}

function RoomModal({ room, onSubmit, onClose }: { room: RoomData | null; onSubmit: (roomData: RoomData) => void; onClose: () => void }) {
    const [formData, setFormData] = useState<RoomData>(room || {
        name: '',
        description: '',
        price: 0,
        size: '',
        max_guests: 1,
        bed_type: '',
        view: '',
        images: [''],
        amenities: [''],
        available: true,
        rating: 4
    });

    const handleInputChange = (field: keyof RoomData, value: any) => {
        setFormData(prev => ({
            ...prev,
            [field]: value
        }));
    };

    const handleArrayChange = (field: 'images' | 'amenities', index: number, value: string) => {
        const newArray = [...formData[field]];
        newArray[index] = value;
        setFormData(prev => ({
            ...prev,
            [field]: newArray
        }));
    };

    const addArrayItem = (field: 'images' | 'amenities') => {
        setFormData(prev => ({
            ...prev,
            [field]: [...prev[field], '']
        }));
    };

    const removeArrayItem = (field: 'images' | 'amenities', index: number) => {
        const newArray = formData[field].filter((_, i) => i !== index);
        setFormData(prev => ({
            ...prev,
            [field]: newArray
        }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const cleanedData: RoomData = {
            ...formData,
            images: formData.images.filter(img => img.trim() !== ''),
            amenities: formData.amenities.filter(amenity => amenity.trim() !== ''),
            created_at: room?.created_at || new Date().toISOString(),
            updated_at: new Date().toISOString(),
            id: room?.id // preserve id for edit
        };

        onSubmit(cleanedData);
    };

    return (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50 flex items-center justify-center">
            <div className="relative p-6 border w-full max-w-2xl shadow-lg rounded-md bg-white">
                <h2 className="text-2xl font-bold mb-6">{room ? 'Edit Room' : 'Add New Room'}</h2>
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Room Name *</label>
                            <input
                                type="text"
                                required
                                value={formData.name}
                                onChange={(e) => handleInputChange('name', e.target.value)}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
                                placeholder="e.g., Deluxe Suite"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                            <input
                                type="text"
                                value={formData.description}
                                onChange={(e) => handleInputChange('description', e.target.value)}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
                                placeholder="Short description"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Price</label>
                            <input
                                type="number"
                                value={formData.price}
                                onChange={(e) => handleInputChange('price', Number(e.target.value))}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Size</label>
                            <input
                                type="text"
                                value={formData.size}
                                onChange={(e) => handleInputChange('size', e.target.value)}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Bed Type</label>
                            <input
                                type="text"
                                value={formData.bed_type}
                                onChange={(e) => handleInputChange('bed_type', e.target.value)}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Max Guests</label>
                            <input
                                type="number"
                                value={formData.max_guests}
                                onChange={(e) => handleInputChange('max_guests', Number(e.target.value))}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">View</label>
                            <input
                                type="text"
                                value={formData.view}
                                onChange={(e) => handleInputChange('view', e.target.value)}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
                            />
                        </div>
                    </div>

                    {/* Images */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Room Images (URLs) *</label>
                        {formData.images.map((image, index) => (
                            <div key={index} className="flex gap-2 mb-2">
                                <input
                                    type="url"
                                    value={image}
                                    onChange={(e) => handleArrayChange('images', index, e.target.value)}
                                    className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
                                    placeholder="https://example.com/image.jpg"
                                />
                                {formData.images.length > 1 && (
                                    <button
                                        type="button"
                                        onClick={() => removeArrayItem('images', index)}
                                        className="px-3 py-2 text-red-600 hover:bg-red-50 rounded-md"
                                    >
                                        <TrashIcon className="h-5 w-5" />
                                    </button>
                                )}
                            </div>
                        ))}
                        <button
                            type="button"
                            onClick={() => addArrayItem('images')}
                            className="flex items-center gap-2 px-4 py-2 text-blue-600 hover:bg-blue-50 rounded-md"
                        >
                            <PlusIcon className="h-5 w-5" />
                            Add Image
                        </button>
                    </div>

                    {/* Amenities */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Amenities *</label>
                        {formData.amenities.map((amenity, index) => (
                            <div key={index} className="flex gap-2 mb-2">
                                <input
                                    type="text"
                                    value={amenity}
                                    onChange={(e) => handleArrayChange('amenities', index, e.target.value)}
                                    className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
                                    placeholder="e.g., Free WiFi"
                                />
                                {formData.amenities.length > 1 && (
                                    <button
                                        type="button"
                                        onClick={() => removeArrayItem('amenities', index)}
                                        className="px-3 py-2 text-red-600 hover:bg-red-50 rounded-md"
                                    >
                                        <TrashIcon className="h-5 w-5" />
                                    </button>
                                )}
                            </div>
                        ))}
                        <button
                            type="button"
                            onClick={() => addArrayItem('amenities')}
                            className="flex items-center gap-2 px-4 py-2 text-blue-600 hover:bg-blue-50 rounded-md"
                        >
                            <PlusIcon className="h-5 w-5" />
                            Add Amenity
                        </button>
                    </div>

                    {/* Availability */}
                    <div className="flex items-center">
                        <input
                            type="checkbox"
                            id="available"
                            checked={formData.available}
                            onChange={(e) => handleInputChange('available', e.target.checked)}
                            className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                        />
                        <label htmlFor="available" className="ml-2 block text-sm text-gray-700">
                            Room is available for booking
                        </label>
                    </div>

                    <div className="flex justify-end space-x-4">
                        <button
                            type="button"
                            onClick={onClose}
                            className="px-6 py-3 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="px-6 py-3 bg-blue-600 text-white rounded-md hover:bg-blue-700 font-medium"
                        >
                            {room ? 'Update Room' : 'Add Room'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
