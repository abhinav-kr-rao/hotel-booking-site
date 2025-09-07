'use client';

import { useState, useEffect } from 'react';
import DashboardLayout from '@/app/components/layout/DashboardLayout';
import {
    Settings as SettingsIcon,
    Save,
    Bell,
    Shield,
    Database,
    Globe,
    Users,
    Calendar
} from 'lucide-react';

interface SettingsData {
    general: {
        hotelName: string;
        hotelEmail: string;
        hotelPhone: string;
        hotelAddress: string;
        currency: string;
        timezone: string;
    };
    booking: {
        maxAdvanceBooking: number;
        minStayLength: number;
        maxStayLength: number;
        checkInTime: string;
        checkOutTime: string;
        cancellationPolicy: string;
    };
    notifications: {
        emailNotifications: boolean;
        smsNotifications: boolean;
        bookingConfirmations: boolean;
        cancellationAlerts: boolean;
        paymentNotifications: boolean;
    };
    system: {
        maintenanceMode: boolean;
        debugMode: boolean;
        backupFrequency: string;
        dataRetention: number;
    };
}

export default function SettingsPage() {
    const [activeTab, setActiveTab] = useState('general');
    const [settings, setSettings] = useState<SettingsData>({
        general: {
            hotelName: 'Grand Hotel & Spa',
            hotelEmail: 'info@grandhotel.com',
            hotelPhone: '+1 (555) 123-4567',
            hotelAddress: '123 Luxury Avenue, City, State 12345',
            currency: 'USD',
            timezone: 'America/New_York',
        },
        booking: {
            maxAdvanceBooking: 365,
            minStayLength: 1,
            maxStayLength: 30,
            checkInTime: '15:00',
            checkOutTime: '11:00',
            cancellationPolicy: '24 hours before check-in',
        },
        notifications: {
            emailNotifications: true,
            smsNotifications: false,
            bookingConfirmations: true,
            cancellationAlerts: true,
            paymentNotifications: true,
        },
        system: {
            maintenanceMode: false,
            debugMode: false,
            backupFrequency: 'daily',
            dataRetention: 365,
        },
    });
    const [isLoading, setIsLoading] = useState(false);
    const [saveMessage, setSaveMessage] = useState('');

    const tabs = [
        { id: 'general', label: 'General', icon: Globe },
        { id: 'booking', label: 'Booking', icon: Calendar },
        { id: 'notifications', label: 'Notifications', icon: Bell },
        { id: 'system', label: 'System', icon: Database },
    ];

    const handleSave = async () => {
        setIsLoading(true);
        setSaveMessage('');

        try {
            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 1000));
            setSaveMessage('Settings saved successfully!');
            setTimeout(() => setSaveMessage(''), 3000);
            console.log('Settings saved:', settings);
        } catch (error) {
            console.error('Error saving settings:', error);
            setSaveMessage('Error saving settings');
        } finally {
            setIsLoading(false);
        }
    };

    const updateSettings = (tab: keyof SettingsData, field: string, value: any) => {
        setSettings(prev => ({
            ...prev,
            [tab]: {
                ...prev[tab],
                [field]: value,
            },
        }));
    };

    return (
        <DashboardLayout>
            <div className="flex-1 overflow-auto">
                <div className="p-8">
                    {/* Header */}
                    <div className="mb-8">
                        <h1 className="text-3xl font-bold text-gray-900">Settings</h1>
                        <p className="mt-2 text-gray-600">Manage your hotel configuration and preferences</p>
                    </div>

                    {/* Save Message */}
                    {saveMessage && (
                        <div className={`mb-6 p-4 rounded-lg ${saveMessage.includes('Error') ? 'bg-red-50 text-red-800' : 'bg-green-50 text-green-800'
                            }`}>
                            {saveMessage}
                        </div>
                    )}

                    <div className="bg-white shadow-sm rounded-lg border border-gray-200">
                        {/* Tabs */}
                        <div className="border-b border-gray-200">
                            <nav className="flex space-x-8 px-6" aria-label="Tabs">
                                {tabs.map((tab) => {
                                    const Icon = tab.icon;
                                    return (
                                        <button
                                            key={tab.id}
                                            onClick={() => setActiveTab(tab.id)}
                                            className={`${activeTab === tab.id
                                                ? 'border-blue-500 text-blue-600'
                                                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                                                } whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm flex items-center gap-2`}
                                        >
                                            <Icon className="h-4 w-4" />
                                            {tab.label}
                                        </button>
                                    );
                                })}
                            </nav>
                        </div>

                        {/* Tab Content */}
                        <div className="p-6">
                            {/* General Settings */}
                            {activeTab === 'general' && (
                                <div className="space-y-6">
                                    <h3 className="text-lg font-medium text-gray-900">General Settings</h3>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                                Hotel Name
                                            </label>
                                            <input
                                                type="text"
                                                value={settings.general.hotelName}
                                                onChange={(e) => updateSettings('general', 'hotelName', e.target.value)}
                                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                                Email Address
                                            </label>
                                            <input
                                                type="email"
                                                value={settings.general.hotelEmail}
                                                onChange={(e) => updateSettings('general', 'hotelEmail', e.target.value)}
                                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                                Phone Number
                                            </label>
                                            <input
                                                type="tel"
                                                value={settings.general.hotelPhone}
                                                onChange={(e) => updateSettings('general', 'hotelPhone', e.target.value)}
                                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                                Currency
                                            </label>
                                            <select
                                                value={settings.general.currency}
                                                onChange={(e) => updateSettings('general', 'currency', e.target.value)}
                                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                            >
                                                <option value="USD">USD - US Dollar</option>
                                                <option value="EUR">EUR - Euro</option>
                                                <option value="GBP">GBP - British Pound</option>
                                                <option value="CAD">CAD - Canadian Dollar</option>
                                            </select>
                                        </div>
                                        <div className="md:col-span-2">
                                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                                Address
                                            </label>
                                            <textarea
                                                value={settings.general.hotelAddress}
                                                onChange={(e) => updateSettings('general', 'hotelAddress', e.target.value)}
                                                rows={3}
                                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                            />
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* Booking Settings */}
                            {activeTab === 'booking' && (
                                <div className="space-y-6">
                                    <h3 className="text-lg font-medium text-gray-900">Booking Settings</h3>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                                Check-in Time
                                            </label>
                                            <input
                                                type="time"
                                                value={settings.booking.checkInTime}
                                                onChange={(e) => updateSettings('booking', 'checkInTime', e.target.value)}
                                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                                Check-out Time
                                            </label>
                                            <input
                                                type="time"
                                                value={settings.booking.checkOutTime}
                                                onChange={(e) => updateSettings('booking', 'checkOutTime', e.target.value)}
                                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                                Max Advance Booking (days)
                                            </label>
                                            <input
                                                type="number"
                                                value={settings.booking.maxAdvanceBooking}
                                                onChange={(e) => updateSettings('booking', 'maxAdvanceBooking', parseInt(e.target.value))}
                                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                                Minimum Stay (nights)
                                            </label>
                                            <input
                                                type="number"
                                                value={settings.booking.minStayLength}
                                                onChange={(e) => updateSettings('booking', 'minStayLength', parseInt(e.target.value))}
                                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                            />
                                        </div>
                                        <div className="md:col-span-2">
                                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                                Cancellation Policy
                                            </label>
                                            <textarea
                                                value={settings.booking.cancellationPolicy}
                                                onChange={(e) => updateSettings('booking', 'cancellationPolicy', e.target.value)}
                                                rows={3}
                                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                            />
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* Notification Settings */}
                            {activeTab === 'notifications' && (
                                <div className="space-y-6">
                                    <h3 className="text-lg font-medium text-gray-900">Notification Settings</h3>
                                    <div className="space-y-4">
                                        {Object.entries(settings.notifications).map(([key, value]) => (
                                            <div key={key} className="flex items-center justify-between">
                                                <div>
                                                    <h4 className="text-sm font-medium text-gray-900 capitalize">
                                                        {key.replace(/([A-Z])/g, ' $1').trim()}
                                                    </h4>
                                                    <p className="text-sm text-gray-500">
                                                        {key === 'emailNotifications' && 'Receive notifications via email'}
                                                        {key === 'smsNotifications' && 'Receive notifications via SMS'}
                                                        {key === 'bookingConfirmations' && 'Send confirmation emails to guests'}
                                                        {key === 'cancellationAlerts' && 'Get notified when bookings are cancelled'}
                                                        {key === 'paymentNotifications' && 'Receive payment status updates'}
                                                    </p>
                                                </div>
                                                <label className="relative inline-flex items-center cursor-pointer">
                                                    <input
                                                        type="checkbox"
                                                        checked={value}
                                                        onChange={(e) => updateSettings('notifications', key, e.target.checked)}
                                                        className="sr-only peer"
                                                    />
                                                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                                                </label>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* System Settings */}
                            {activeTab === 'system' && (
                                <div className="space-y-6">
                                    <h3 className="text-lg font-medium text-gray-900">System Settings</h3>
                                    <div className="space-y-6">
                                        <div className="flex items-center justify-between">
                                            <div>
                                                <h4 className="text-sm font-medium text-gray-900">Maintenance Mode</h4>
                                                <p className="text-sm text-gray-500">
                                                    Enable maintenance mode to prevent new bookings
                                                </p>
                                            </div>
                                            <label className="relative inline-flex items-center cursor-pointer">
                                                <input
                                                    type="checkbox"
                                                    checked={settings.system.maintenanceMode}
                                                    onChange={(e) => updateSettings('system', 'maintenanceMode', e.target.checked)}
                                                    className="sr-only peer"
                                                />
                                                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                                            </label>
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                                Data Retention (days)
                                            </label>
                                            <input
                                                type="number"
                                                value={settings.system.dataRetention}
                                                onChange={(e) => updateSettings('system', 'dataRetention', parseInt(e.target.value))}
                                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent max-w-xs"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                                Backup Frequency
                                            </label>
                                            <select
                                                value={settings.system.backupFrequency}
                                                onChange={(e) => updateSettings('system', 'backupFrequency', e.target.value)}
                                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent max-w-xs"
                                            >
                                                <option value="hourly">Hourly</option>
                                                <option value="daily">Daily</option>
                                                <option value="weekly">Weekly</option>
                                                <option value="monthly">Monthly</option>
                                            </select>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* Save Button */}
                            <div className="mt-8 pt-6 border-t border-gray-200">
                                <button
                                    onClick={handleSave}
                                    disabled={isLoading}
                                    className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    <Save className="h-4 w-4 mr-2" />
                                    {isLoading ? 'Saving...' : 'Save Settings'}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </DashboardLayout>
    );
}
