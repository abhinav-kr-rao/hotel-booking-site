'use client';

import { useState, useEffect } from 'react';
import DashboardLayout from '@/app/components/layout/DashboardLayout';
import {
    FileText,
    Image as ImageIcon,
    Plus,
    Edit,
    Trash2,
    Search,
    Upload,
    Eye,
    Calendar
} from 'lucide-react';
import Image from 'next/image';
import { supabase } from '../db/supabase/client';

interface ContentItem {
    id: string;
    title: string;
    content: string;
    type: 'page' | 'image' | 'document';
    status: 'published' | 'draft';
    created_at: string;
    updated_at: string;
    image_url?: string;
    file_size?: number;
}

export default function ContentPage() {
    const [contentItems, setContentItems] = useState<ContentItem[]>([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [typeFilter, setTypeFilter] = useState<string>('all');
    const [isLoading, setIsLoading] = useState(false);
    const [showModal, setShowModal] = useState(false);
    const [selectedItem, setSelectedItem] = useState<ContentItem | null>(null);
    const [isEditing, setIsEditing] = useState(false);

    // Load content on mount
    useEffect(() => {
        loadContent();
    }, []);

    const loadContent = async () => {
        console.log('ContentPage: Loading content...');
        setIsLoading(true);

        try {
            // Mock data for development
            const mockContent: ContentItem[] = [
                {
                    id: '1',
                    title: 'Welcome Message',
                    content: 'Welcome to our luxury hotel! Experience comfort and elegance.',
                    type: 'page',
                    status: 'published',
                    created_at: '2024-01-15T10:30:00Z',
                    updated_at: '2024-01-15T10:30:00Z',
                },
                {
                    id: '2',
                    title: 'Hotel Exterior',
                    content: 'Beautiful exterior view of our hotel',
                    type: 'image',
                    status: 'published',
                    created_at: '2024-01-20T14:20:00Z',
                    updated_at: '2024-01-20T14:20:00Z',
                    image_url: '/api/placeholder/400/300',
                    file_size: 245760, // 240KB
                },
                {
                    id: '3',
                    title: 'Amenities Guide',
                    content: 'Complete guide to all hotel amenities and services',
                    type: 'document',
                    status: 'published',
                    created_at: '2024-02-01T09:15:00Z',
                    updated_at: '2024-02-01T09:15:00Z',
                    file_size: 1048576, // 1MB
                },
                {
                    id: '4',
                    title: 'Privacy Policy',
                    content: 'Our commitment to protecting your privacy and personal information.',
                    type: 'page',
                    status: 'draft',
                    created_at: '2024-02-10T16:45:00Z',
                    updated_at: '2024-02-10T16:45:00Z',
                },
                {
                    id: '5',
                    title: 'Spa Interior',
                    content: 'Relaxing spa facilities',
                    type: 'image',
                    status: 'published',
                    created_at: '2024-02-15T11:30:00Z',
                    updated_at: '2024-02-15T11:30:00Z',
                    image_url: '/api/placeholder/400/300',
                    file_size: 567890, // ~550KB
                },
            ];

            const { error, data } = await supabase.from("content_items").select("*");
            if (error) {
                console.log("Error fetching content ", error);
                return;
            }
            if (data) {
                console.log("Data is ", data);

            }
            else {
                console.log("Data not right");
            }

            setContentItems(data);
            console.log('ContentPage: Content loaded successfully');
        } catch (error) {
            console.error('ContentPage: Error loading content:', error);
        } finally {
            setIsLoading(false);
        }
    };

    const filteredContent = contentItems.filter(item => {
        const matchesSearch =
            item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            item.content.toLowerCase().includes(searchTerm.toLowerCase());

        const matchesType = typeFilter === 'all' || item.type === typeFilter;

        return matchesSearch && matchesType;
    });

    const handleEdit = (item: ContentItem) => {
        setSelectedItem(item);
        setIsEditing(true);
        setShowModal(true);
    };

    const handleDelete = async (itemId: string) => {
        if (confirm('Are you sure you want to delete this content item?')) {
            try {
                const { error } = await supabase.from("content_items").delete().eq("id", itemId);
                if (error) {
                    console.log("Error deleting");
                    return;
                }
                else {
                    console.log("Deleted successfully");
                }
                setContentItems(prev => prev.filter(item => item.id !== itemId));
                console.log('ContentPage: Item deleted:', itemId);
            } catch (error) {
                console.error('ContentPage: Error deleting item:', error);
            }
        }
    };

    const handleSave = async (itemData: Partial<ContentItem>) => {
        try {
            if (isEditing && selectedItem) {
                // Update existing item

                const updatedItem = {
                    ...selectedItem,
                    ...itemData,
                    updated_at: new Date().toISOString(),
                };

                const { error } = await supabase
                    .from("content_items")
                    .update(updatedItem)
                    .eq("id", selectedItem.id);

                if (error) {
                    console.error("Error updating content:", error);
                    return;
                }
                setContentItems(prev => prev.map(item =>
                    item.id === selectedItem.id
                        ? updatedItem
                        : item
                ));
            } else {
                // Create new item
                const newItem = {
                    title: itemData.title || '',
                    content: itemData.content || '',
                    type: itemData.type || 'page',
                    status: itemData.status || 'draft',
                    created_at: new Date().toISOString(),
                    updated_at: new Date().toISOString(),
                    image_url: itemData.image_url || null,
                    file_size: itemData.file_size || null,
                };

                const { data, error } = await supabase
                    .from("content_items")
                    .insert(newItem)
                    .select()
                    .single();

                if (error) {
                    console.error("Error adding content:", error);
                    return;
                }

                setContentItems(prev => [data, ...prev]);

            }

            setShowModal(false);
            setSelectedItem(null);
            setIsEditing(false);
        } catch (error) {
            console.error('ContentPage: Error saving item:', error);
        }
    };

    const formatFileSize = (bytes: number) => {
        if (bytes === 0) return '0 Bytes';
        const k = 1024;
        const sizes = ['Bytes', 'KB', 'MB', 'GB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
    };

    const getTypeIcon = (type: ContentItem['type']) => {
        switch (type) {
            case 'image':
                return <ImageIcon className="h-5 w-5 text-green-600" />;
            case 'document':
                return <FileText className="h-5 w-5 text-blue-600" />;
            default:
                return <FileText className="h-5 w-5 text-gray-600" />;
        }
    };

    const getStatusColor = (status: ContentItem['status']) => {
        return status === 'published'
            ? 'bg-green-100 text-green-800'
            : 'bg-yellow-100 text-yellow-800';
    };

    return (
        <DashboardLayout>
            <div className="flex-1 overflow-auto">
                <div className="p-8">
                    {/* Header */}
                    <div className="mb-8">
                        <h1 className="text-3xl font-bold text-gray-900">Content Management</h1>
                        <p className="mt-2 text-gray-600">Manage pages, images, and documents for your hotel website</p>
                    </div>

                    {/* Search and Filters */}
                    <div className="mb-6 flex flex-col sm:flex-row gap-4">
                        <div className="relative flex-1">
                            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                            <input
                                type="text"
                                placeholder="Search content..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            />
                        </div>
                        <select
                            value={typeFilter}
                            onChange={(e) => setTypeFilter(e.target.value)}
                            className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        >
                            <option value="all">All Types</option>
                            <option value="page">Pages</option>
                            <option value="image">Images</option>
                            <option value="document">Documents</option>
                        </select>
                        <button
                            onClick={() => {
                                setSelectedItem(null);
                                setIsEditing(false);
                                setShowModal(true);
                            }}
                            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center gap-2"
                        >
                            <Plus className="h-4 w-4" />
                            Add Content
                        </button>
                    </div>

                    {/* Stats */}
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
                        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
                            <div className="flex items-center">
                                <FileText className="h-8 w-8 text-blue-600" />
                                <div className="ml-4">
                                    <p className="text-sm font-medium text-gray-600">Total Items</p>
                                    <p className="text-2xl font-bold text-gray-900">{contentItems.length}</p>
                                </div>
                            </div>
                        </div>
                        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
                            <div className="flex items-center">
                                <FileText className="h-8 w-8 text-green-600" />
                                <div className="ml-4">
                                    <p className="text-sm font-medium text-gray-600">Published</p>
                                    <p className="text-2xl font-bold text-gray-900">
                                        {contentItems.filter(item => item.status === 'published').length}
                                    </p>
                                </div>
                            </div>
                        </div>
                        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
                            <div className="flex items-center">
                                <ImageIcon className="h-8 w-8 text-purple-600" />
                                <div className="ml-4">
                                    <p className="text-sm font-medium text-gray-600">Images</p>
                                    <p className="text-2xl font-bold text-gray-900">
                                        {contentItems.filter(item => item.type === 'image').length}
                                    </p>
                                </div>
                            </div>
                        </div>
                        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
                            <div className="flex items-center">
                                <FileText className="h-8 w-8 text-orange-600" />
                                <div className="ml-4">
                                    <p className="text-sm font-medium text-gray-600">Documents</p>
                                    <p className="text-2xl font-bold text-gray-900">
                                        {contentItems.filter(item => item.type === 'document').length}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Content Grid */}
                    {isLoading ? (
                        <div className="text-center py-12">
                            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
                            <p className="mt-4 text-gray-600">Loading content...</p>
                        </div>
                    ) : filteredContent.length === 0 ? (
                        <div className="text-center py-12">
                            <FileText className="mx-auto h-12 w-12 text-gray-400" />
                            <h3 className="mt-2 text-sm font-medium text-gray-900">No content found</h3>
                            <p className="mt-1 text-sm text-gray-500">
                                {searchTerm || typeFilter !== 'all'
                                    ? 'Try adjusting your search or filters.'
                                    : 'Get started by adding new content.'}
                            </p>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {filteredContent.map((item) => (
                                <div key={item.id} className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
                                    {item.type === 'image' && item.image_url && (
                                        <div className="h-48 bg-gray-200 relative">
                                            <Image
                                                src={item.image_url}
                                                alt={item.title}
                                                fill
                                                className="object-cover"
                                            />
                                        </div>
                                    )}
                                    <div className="p-6">
                                        <div className="flex items-start justify-between mb-3">
                                            <div className="flex items-center gap-2">
                                                {getTypeIcon(item.type)}
                                                <h3 className="text-lg font-semibold text-gray-900 truncate">
                                                    {item.title}
                                                </h3>
                                            </div>
                                            <span className={`px-2 py-1 text-xs font-medium rounded-full capitalize ${getStatusColor(item.status)}`}>
                                                {item.status}
                                            </span>
                                        </div>

                                        <p className="text-sm text-gray-600 mb-4 line-clamp-3">
                                            {item.content}
                                        </p>

                                        {item.file_size && (
                                            <p className="text-xs text-gray-500 mb-4">
                                                Size: {formatFileSize(item.file_size)}
                                            </p>
                                        )}

                                        <div className="flex items-center justify-between text-xs text-gray-500 mb-4">
                                            <span className="flex items-center gap-1">
                                                <Calendar className="h-3 w-3" />
                                                {new Date(item.updated_at).toLocaleDateString()}
                                            </span>
                                            <span className="capitalize">{item.type}</span>
                                        </div>

                                        <div className="flex justify-end space-x-2">
                                            <button
                                                onClick={() => handleEdit(item)}
                                                className="p-2 text-gray-400 hover:text-blue-600"
                                            >
                                                <Edit className="h-4 w-4" />
                                            </button>
                                            <button
                                                onClick={() => handleDelete(item.id)}
                                                className="p-2 text-gray-400 hover:text-red-600"
                                            >
                                                <Trash2 className="h-4 w-4" />
                                            </button>
                                            <button className="p-2 text-gray-400 hover:text-green-600">
                                                <Eye className="h-4 w-4" />
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>

            {/* Modal for Add/Edit Content */}
            {showModal && (
                <ContentModal
                    item={selectedItem}
                    isEditing={isEditing}
                    onSave={handleSave}
                    onClose={() => {
                        setShowModal(false);
                        setSelectedItem(null);
                        setIsEditing(false);
                    }}
                />
            )}
        </DashboardLayout>
    );
}

// Content Modal Component
function ContentModal({
    item,
    isEditing,
    onSave,
    onClose
}: {
    item: ContentItem | null;
    isEditing: boolean;
    onSave: (data: Partial<ContentItem>) => void;
    onClose: () => void;
}) {
    const [formData, setFormData] = useState({
        title: item?.title || '',
        content: item?.content || '',
        type: item?.type || 'page' as ContentItem['type'],
        status: item?.status || 'draft' as ContentItem['status'],
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSave(formData);
    };

    return (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
            <div className="relative top-20 mx-auto p-5 border w-full max-w-2xl shadow-lg rounded-md bg-white">
                <form onSubmit={handleSubmit}>
                    <div className="mb-4">
                        <h3 className="text-lg font-medium text-gray-900">
                            {isEditing ? 'Edit Content' : 'Add New Content'}
                        </h3>
                    </div>

                    <div className="mb-4">
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Title
                        </label>
                        <input
                            type="text"
                            value={formData.title}
                            onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            required
                        />
                    </div>

                    <div className="mb-4">
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Content
                        </label>
                        <textarea
                            value={formData.content}
                            onChange={(e) => setFormData(prev => ({ ...prev, content: e.target.value }))}
                            rows={4}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            required
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-4 mb-6">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Type
                            </label>
                            <select
                                value={formData.type}
                                onChange={(e) => setFormData(prev => ({ ...prev, type: e.target.value as ContentItem['type'] }))}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            >
                                <option value="page">Page</option>
                                <option value="image">Image</option>
                                <option value="document">Document</option>
                            </select>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Status
                            </label>
                            <select
                                value={formData.status}
                                onChange={(e) => setFormData(prev => ({ ...prev, status: e.target.value as ContentItem['status'] }))}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            >
                                <option value="draft">Draft</option>
                                <option value="published">Published</option>
                            </select>
                        </div>
                    </div>

                    <div className="flex justify-end space-x-3">
                        <button
                            type="button"
                            onClick={onClose}
                            className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                        >
                            {isEditing ? 'Update' : 'Create'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
