'use client';

import { useState, useEffect } from 'react';
import DashboardLayout from '@/app/components/layout/DashboardLayout';
import { JobOpening } from '@/app/utils/types';
import {
    Search,
    Plus,
    Edit,
    Trash2,
    Eye,
    MapPin,
    DollarSign,
    Clock,
    Users,
    Filter,
    Calendar,
    Briefcase
} from 'lucide-react';

export default function CareersPage() {
    const [jobOpenings, setJobOpenings] = useState<JobOpening[]>([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState<string>('all');
    const [departmentFilter, setDepartmentFilter] = useState<string>('all');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [showModal, setShowModal] = useState(false);
    const [selectedJob, setSelectedJob] = useState<JobOpening | null>(null);
    const [isEditing, setIsEditing] = useState(false);
    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const [jobToDelete, setJobToDelete] = useState<JobOpening | null>(null);

    // Load job openings on mount
    useEffect(() => {
        loadJobOpenings();
    }, []);

    const loadJobOpenings = async () => {
        console.log('CareersPage: Loading job openings...');
        setIsLoading(true);
        setError(null);

        try {
            // Mock data for development
            const mockJobs: JobOpening[] = [
                {
                    id: '1',
                    title: 'Front Desk Manager',
                    department: 'Front Office',
                    type: 'full-time',
                    location: 'New York, NY',
                    salary_range: '$45,000 - $55,000',
                    description: 'We are seeking an experienced Front Desk Manager to oversee our front office operations and ensure exceptional guest service.',
                    requirements: [
                        'Bachelor\'s degree in Hospitality Management or related field',
                        '3+ years of experience in hotel front office operations',
                        'Strong leadership and communication skills',
                        'Proficiency in hotel management systems',
                        'Excellent customer service skills'
                    ],
                    responsibilities: [
                        'Manage daily front desk operations',
                        'Supervise front desk staff',
                        'Handle guest complaints and special requests',
                        'Ensure accurate room inventory management',
                        'Train new front desk employees'
                    ],
                    benefits: [
                        'Health insurance',
                        'Paid time off',
                        '401(k) retirement plan',
                        'Employee discounts',
                        'Professional development opportunities'
                    ],
                    status: 'active',
                    posted_date: '2024-01-15',
                    closing_date: '2024-02-15',
                    created_at: '2024-01-15T10:00:00Z',
                    updated_at: '2024-01-15T10:00:00Z'
                },
                {
                    id: '2',
                    title: 'Executive Chef',
                    department: 'Food & Beverage',
                    type: 'full-time',
                    location: 'New York, NY',
                    salary_range: '$70,000 - $85,000',
                    description: 'Join our culinary team as Executive Chef and lead the kitchen operations for our fine dining restaurant.',
                    requirements: [
                        'Culinary degree or equivalent experience',
                        '5+ years of experience as a chef in fine dining',
                        'Strong leadership and menu development skills',
                        'Knowledge of food safety regulations',
                        'Creative and innovative approach to cuisine'
                    ],
                    responsibilities: [
                        'Develop and execute seasonal menus',
                        'Manage kitchen staff and operations',
                        'Ensure food quality and presentation standards',
                        'Control food costs and inventory',
                        'Maintain kitchen safety and sanitation'
                    ],
                    benefits: [
                        'Competitive salary',
                        'Health and dental insurance',
                        'Paid vacation',
                        'Professional development budget',
                        'Creative freedom in menu development'
                    ],
                    status: 'active',
                    posted_date: '2024-01-10',
                    closing_date: '2024-02-10',
                    created_at: '2024-01-10T09:00:00Z',
                    updated_at: '2024-01-10T09:00:00Z'
                },
                {
                    id: '3',
                    title: 'Housekeeping Supervisor',
                    department: 'Housekeeping',
                    type: 'full-time',
                    location: 'New York, NY',
                    salary_range: '$35,000 - $42,000',
                    description: 'We are looking for a detail-oriented Housekeeping Supervisor to maintain our high standards of cleanliness and guest satisfaction.',
                    requirements: [
                        'High school diploma or equivalent',
                        '2+ years of housekeeping experience in hospitality',
                        'Strong attention to detail',
                        'Ability to work in a fast-paced environment',
                        'Basic computer skills'
                    ],
                    responsibilities: [
                        'Supervise housekeeping staff',
                        'Ensure rooms meet quality standards',
                        'Manage housekeeping schedules',
                        'Coordinate with front desk for room status',
                        'Maintain inventory of cleaning supplies'
                    ],
                    benefits: [
                        'Health insurance',
                        'Paid time off',
                        'Employee meals',
                        'Flexible scheduling',
                        'Career advancement opportunities'
                    ],
                    status: 'active',
                    posted_date: '2024-01-20',
                    closing_date: '2024-02-20',
                    created_at: '2024-01-20T11:00:00Z',
                    updated_at: '2024-01-20T11:00:00Z'
                },
                {
                    id: '4',
                    title: 'Marketing Coordinator',
                    department: 'Marketing',
                    type: 'full-time',
                    location: 'New York, NY',
                    salary_range: '$40,000 - $50,000',
                    description: 'Join our marketing team to help promote our hotel brand and drive bookings through various marketing channels.',
                    requirements: [
                        'Bachelor\'s degree in Marketing or related field',
                        '1-3 years of marketing experience',
                        'Knowledge of digital marketing and social media',
                        'Strong writing and communication skills',
                        'Experience with marketing analytics tools'
                    ],
                    responsibilities: [
                        'Develop and execute marketing campaigns',
                        'Manage social media accounts',
                        'Create marketing content and materials',
                        'Analyze marketing performance metrics',
                        'Coordinate with external vendors and agencies'
                    ],
                    benefits: [
                        'Competitive salary',
                        'Health insurance',
                        'Professional development opportunities',
                        'Flexible work arrangements',
                        'Creative work environment'
                    ],
                    status: 'draft',
                    posted_date: '2024-01-25',
                    created_at: '2024-01-25T14:00:00Z',
                    updated_at: '2024-01-25T14:00:00Z'
                }
            ];

            setJobOpenings(mockJobs);
            console.log('CareersPage: Loaded', mockJobs.length, 'job openings');
        } catch (error) {
            console.error('CareersPage: Error loading job openings:', error);
            setError('Failed to load job openings');
        } finally {
            setIsLoading(false);
        }
    };

    const handleAddJob = () => {
        setSelectedJob(null);
        setIsEditing(false);
        setShowModal(true);
    };

    const handleEditJob = (job: JobOpening) => {
        setSelectedJob(job);
        setIsEditing(true);
        setShowModal(true);
    };

    const handleDeleteJob = (job: JobOpening) => {
        setJobToDelete(job);
        setShowDeleteModal(true);
    };

    const confirmDeleteJob = async () => {
        if (!jobToDelete) return;

        try {
            // In a real app, this would make an API call
            setJobOpenings(prev => prev.filter(job => job.id !== jobToDelete.id));
            setShowDeleteModal(false);
            setJobToDelete(null);
            console.log('CareersPage: Job deleted:', jobToDelete.title);
        } catch (error) {
            console.error('CareersPage: Error deleting job:', error);
            setError('Failed to delete job opening');
        }
    };

    const handleSaveJob = async (jobData: Partial<JobOpening>) => {
        try {
            if (isEditing && selectedJob) {
                // Update existing job
                const updatedJob = {
                    ...selectedJob,
                    ...jobData,
                    updated_at: new Date().toISOString()
                };
                setJobOpenings(prev => prev.map(job =>
                    job.id === selectedJob.id ? updatedJob : job
                ));
                console.log('CareersPage: Job updated:', updatedJob.title);
            } else {
                // Create new job
                const newJob: JobOpening = {
                    id: Date.now().toString(),
                    title: jobData.title || '',
                    department: jobData.department || '',
                    type: jobData.type || 'full-time',
                    location: jobData.location || '',
                    salary_range: jobData.salary_range,
                    description: jobData.description || '',
                    requirements: jobData.requirements || [],
                    responsibilities: jobData.responsibilities || [],
                    benefits: jobData.benefits || [],
                    status: jobData.status || 'draft',
                    posted_date: new Date().toISOString().split('T')[0],
                    closing_date: jobData.closing_date,
                    created_at: new Date().toISOString(),
                    updated_at: new Date().toISOString()
                };
                setJobOpenings(prev => [newJob, ...prev]);
                console.log('CareersPage: New job created:', newJob.title);
            }
            setShowModal(false);
            setSelectedJob(null);
        } catch (error) {
            console.error('CareersPage: Error saving job:', error);
            setError('Failed to save job opening');
        }
    };

    // Filter jobs based on search and filters
    const filteredJobs = jobOpenings.filter(job => {
        const matchesSearch = job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            job.department.toLowerCase().includes(searchTerm.toLowerCase()) ||
            job.location.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesStatus = statusFilter === 'all' || job.status === statusFilter;
        const matchesDepartment = departmentFilter === 'all' || job.department === departmentFilter;

        return matchesSearch && matchesStatus && matchesDepartment;
    });

    // Get unique departments for filter
    const departments = Array.from(new Set(jobOpenings.map(job => job.department)));

    const getStatusColor = (status: JobOpening['status']) => {
        switch (status) {
            case 'active':
                return 'bg-green-100 text-green-800';
            case 'closed':
                return 'bg-red-100 text-red-800';
            case 'draft':
                return 'bg-yellow-100 text-yellow-800';
            default:
                return 'bg-gray-100 text-gray-800';
        }
    };

    const getTypeColor = (type: JobOpening['type']) => {
        switch (type) {
            case 'full-time':
                return 'bg-blue-100 text-blue-800';
            case 'part-time':
                return 'bg-purple-100 text-purple-800';
            case 'contract':
                return 'bg-orange-100 text-orange-800';
            case 'internship':
                return 'bg-pink-100 text-pink-800';
            default:
                return 'bg-gray-100 text-gray-800';
        }
    };

    return (
        <DashboardLayout>
            <div className="flex-1 overflow-auto">
                <div className="p-8">
                    {/* Header */}
                    <div className="mb-8">
                        <h1 className="text-3xl font-bold text-gray-900">Job Openings</h1>
                        <p className="mt-2 text-gray-600">Manage career opportunities at your hotel</p>
                    </div>

                    {/* Controls */}
                    <div className="mb-6 flex flex-col sm:flex-row gap-4">
                        {/* Search */}
                        <div className="relative flex-1">
                            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                            <input
                                type="text"
                                placeholder="Search jobs by title, department, or location..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            />
                        </div>

                        {/* Filters */}
                        <div className="flex gap-3">
                            <select
                                value={statusFilter}
                                onChange={(e) => setStatusFilter(e.target.value)}
                                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            >
                                <option value="all">All Status</option>
                                <option value="active">Active</option>
                                <option value="draft">Draft</option>
                                <option value="closed">Closed</option>
                            </select>

                            <select
                                value={departmentFilter}
                                onChange={(e) => setDepartmentFilter(e.target.value)}
                                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            >
                                <option value="all">All Departments</option>
                                {departments.map(dept => (
                                    <option key={dept} value={dept}>{dept}</option>
                                ))}
                            </select>
                        </div>

                        {/* Add Job Button */}
                        <button
                            onClick={handleAddJob}
                            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2"
                        >
                            <Plus className="h-5 w-5" />
                            Add Job Opening
                        </button>
                    </div>

                    {/* Error Message */}
                    {error && (
                        <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
                            <p className="text-red-600">{error}</p>
                        </div>
                    )}

                    {/* Loading State */}
                    {isLoading ? (
                        <div className="flex items-center justify-center py-12">
                            <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
                        </div>
                    ) : (
                        <>
                            {/* Stats */}
                            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                                <div className="bg-white p-6 rounded-lg shadow border">
                                    <div className="flex items-center">
                                        <div className="p-2 bg-blue-100 rounded-lg">
                                            <Briefcase className="h-6 w-6 text-blue-600" />
                                        </div>
                                        <div className="ml-4">
                                            <p className="text-sm font-medium text-gray-600">Total Jobs</p>
                                            <p className="text-2xl font-bold text-gray-900">{jobOpenings.length}</p>
                                        </div>
                                    </div>
                                </div>

                                <div className="bg-white p-6 rounded-lg shadow border">
                                    <div className="flex items-center">
                                        <div className="p-2 bg-green-100 rounded-lg">
                                            <Clock className="h-6 w-6 text-green-600" />
                                        </div>
                                        <div className="ml-4">
                                            <p className="text-sm font-medium text-gray-600">Active Jobs</p>
                                            <p className="text-2xl font-bold text-gray-900">
                                                {jobOpenings.filter(job => job.status === 'active').length}
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                <div className="bg-white p-6 rounded-lg shadow border">
                                    <div className="flex items-center">
                                        <div className="p-2 bg-yellow-100 rounded-lg">
                                            <Edit className="h-6 w-6 text-yellow-600" />
                                        </div>
                                        <div className="ml-4">
                                            <p className="text-sm font-medium text-gray-600">Draft Jobs</p>
                                            <p className="text-2xl font-bold text-gray-900">
                                                {jobOpenings.filter(job => job.status === 'draft').length}
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                <div className="bg-white p-6 rounded-lg shadow border">
                                    <div className="flex items-center">
                                        <div className="p-2 bg-purple-100 rounded-lg">
                                            <Users className="h-6 w-6 text-purple-600" />
                                        </div>
                                        <div className="ml-4">
                                            <p className="text-sm font-medium text-gray-600">Departments</p>
                                            <p className="text-2xl font-bold text-gray-900">{departments.length}</p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Jobs List */}
                            <div className="bg-white rounded-lg shadow border">
                                {filteredJobs.length === 0 ? (
                                    <div className="p-8 text-center">
                                        <Briefcase className="mx-auto h-12 w-12 text-gray-400" />
                                        <h3 className="mt-2 text-sm font-medium text-gray-900">No job openings</h3>
                                        <p className="mt-1 text-sm text-gray-500">
                                            Get started by creating a new job opening.
                                        </p>
                                        <div className="mt-6">
                                            <button
                                                onClick={handleAddJob}
                                                className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700"
                                            >
                                                <Plus className="h-5 w-5 mr-2" />
                                                Add Job Opening
                                            </button>
                                        </div>
                                    </div>
                                ) : (
                                    <div className="overflow-hidden">
                                        <table className="min-w-full divide-y divide-gray-200">
                                            <thead className="bg-gray-50">
                                                <tr>
                                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                                        Job Details
                                                    </th>
                                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                                        Department
                                                    </th>
                                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                                        Type
                                                    </th>
                                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                                        Status
                                                    </th>
                                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                                        Posted Date
                                                    </th>
                                                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                                                        Actions
                                                    </th>
                                                </tr>
                                            </thead>
                                            <tbody className="bg-white divide-y divide-gray-200">
                                                {filteredJobs.map((job) => (
                                                    <tr key={job.id} className="hover:bg-gray-50">
                                                        <td className="px-6 py-4 whitespace-nowrap">
                                                            <div>
                                                                <div className="text-sm font-medium text-gray-900">
                                                                    {job.title}
                                                                </div>
                                                                <div className="text-sm text-gray-500 flex items-center mt-1">
                                                                    <MapPin className="h-4 w-4 mr-1" />
                                                                    {job.location}
                                                                    {job.salary_range && (
                                                                        <>
                                                                            <DollarSign className="h-4 w-4 ml-3 mr-1" />
                                                                            {job.salary_range}
                                                                        </>
                                                                    )}
                                                                </div>
                                                            </div>
                                                        </td>
                                                        <td className="px-6 py-4 whitespace-nowrap">
                                                            <div className="text-sm text-gray-900">{job.department}</div>
                                                        </td>
                                                        <td className="px-6 py-4 whitespace-nowrap">
                                                            <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getTypeColor(job.type)}`}>
                                                                {job.type.replace('-', ' ')}
                                                            </span>
                                                        </td>
                                                        <td className="px-6 py-4 whitespace-nowrap">
                                                            <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(job.status)}`}>
                                                                {job.status}
                                                            </span>
                                                        </td>
                                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                                            <div className="flex items-center">
                                                                <Calendar className="h-4 w-4 mr-1" />
                                                                {new Date(job.posted_date).toLocaleDateString()}
                                                            </div>
                                                        </td>
                                                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                                            <div className="flex items-center justify-end space-x-2">
                                                                <button
                                                                    onClick={() => handleEditJob(job)}
                                                                    className="text-blue-600 hover:text-blue-900 p-1"
                                                                    title="Edit job"
                                                                >
                                                                    <Edit className="h-4 w-4" />
                                                                </button>
                                                                <button
                                                                    onClick={() => handleDeleteJob(job)}
                                                                    className="text-red-600 hover:text-red-900 p-1"
                                                                    title="Delete job"
                                                                >
                                                                    <Trash2 className="h-4 w-4" />
                                                                </button>
                                                            </div>
                                                        </td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                )}
                            </div>
                        </>
                    )}
                </div>
            </div>

            {/* Job Modal */}
            {showModal && (
                <JobModal
                    job={selectedJob}
                    isEditing={isEditing}
                    onSave={handleSaveJob}
                    onClose={() => {
                        setShowModal(false);
                        setSelectedJob(null);
                    }}
                />
            )}

            {/* Delete Confirmation Modal */}
            {showDeleteModal && jobToDelete && (
                <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
                    <div className="relative top-20 mx-auto p-5 border w-96 shadow-lg rounded-md bg-white">
                        <div className="mt-3 text-center">
                            <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-red-100">
                                <Trash2 className="h-6 w-6 text-red-600" />
                            </div>
                            <h3 className="text-lg leading-6 font-medium text-gray-900 mt-4">
                                Delete Job Opening
                            </h3>
                            <div className="mt-2 px-7 py-3">
                                <p className="text-sm text-gray-500">
                                    Are you sure you want to delete "{jobToDelete.title}"?
                                    This action cannot be undone.
                                </p>
                            </div>
                            <div className="flex gap-3 justify-center mt-4">
                                <button
                                    onClick={() => setShowDeleteModal(false)}
                                    className="px-4 py-2 bg-gray-300 text-gray-700 rounded-md hover:bg-gray-400 transition-colors"
                                >
                                    Cancel
                                </button>
                                <button
                                    onClick={confirmDeleteJob}
                                    className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 transition-colors"
                                >
                                    Delete
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </DashboardLayout>
    );
}

// Job Modal Component
interface JobModalProps {
    job: JobOpening | null;
    isEditing: boolean;
    onSave: (jobData: Partial<JobOpening>) => void;
    onClose: () => void;
}

function JobModal({ job, isEditing, onSave, onClose }: JobModalProps) {
    const [formData, setFormData] = useState({
        title: job?.title || '',
        department: job?.department || '',
        type: job?.type || 'full-time' as JobOpening['type'],
        location: job?.location || '',
        salary_range: job?.salary_range || '',
        description: job?.description || '',
        requirements: job?.requirements?.join('\n') || '',
        responsibilities: job?.responsibilities?.join('\n') || '',
        benefits: job?.benefits?.join('\n') || '',
        status: job?.status || 'draft' as JobOpening['status'],
        closing_date: job?.closing_date || ''
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        const jobData: Partial<JobOpening> = {
            ...formData,
            requirements: formData.requirements.split('\n').filter(req => req.trim()),
            responsibilities: formData.responsibilities.split('\n').filter(resp => resp.trim()),
            benefits: formData.benefits.split('\n').filter(benefit => benefit.trim())
        };

        onSave(jobData);
    };

    return (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
            <div className="relative top-8 mx-auto p-5 border w-full max-w-4xl shadow-lg rounded-md bg-white mb-8">
                <div className="flex justify-between items-center mb-6">
                    <h3 className="text-lg leading-6 font-medium text-gray-900">
                        {isEditing ? 'Edit Job Opening' : 'Add New Job Opening'}
                    </h3>
                    <button
                        onClick={onClose}
                        className="text-gray-400 hover:text-gray-600"
                    >
                        ×
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* Job Title */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Job Title
                            </label>
                            <input
                                type="text"
                                value={formData.title}
                                onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                required
                            />
                        </div>

                        {/* Department */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Department
                            </label>
                            <input
                                type="text"
                                value={formData.department}
                                onChange={(e) => setFormData(prev => ({ ...prev, department: e.target.value }))}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                required
                            />
                        </div>

                        {/* Job Type */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Job Type
                            </label>
                            <select
                                value={formData.type}
                                onChange={(e) => setFormData(prev => ({ ...prev, type: e.target.value as JobOpening['type'] }))}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            >
                                <option value="full-time">Full Time</option>
                                <option value="part-time">Part Time</option>
                                <option value="contract">Contract</option>
                                <option value="internship">Internship</option>
                            </select>
                        </div>

                        {/* Location */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Location
                            </label>
                            <input
                                type="text"
                                value={formData.location}
                                onChange={(e) => setFormData(prev => ({ ...prev, location: e.target.value }))}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                required
                            />
                        </div>

                        {/* Salary Range */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Salary Range (Optional)
                            </label>
                            <input
                                type="text"
                                value={formData.salary_range}
                                onChange={(e) => setFormData(prev => ({ ...prev, salary_range: e.target.value }))}
                                placeholder="e.g., $40,000 - $50,000"
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            />
                        </div>

                        {/* Status */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Status
                            </label>
                            <select
                                value={formData.status}
                                onChange={(e) => setFormData(prev => ({ ...prev, status: e.target.value as JobOpening['status'] }))}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            >
                                <option value="draft">Draft</option>
                                <option value="active">Active</option>
                                <option value="closed">Closed</option>
                            </select>
                        </div>

                        {/* Closing Date */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Closing Date (Optional)
                            </label>
                            <input
                                type="date"
                                value={formData.closing_date}
                                onChange={(e) => setFormData(prev => ({ ...prev, closing_date: e.target.value }))}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            />
                        </div>
                    </div>

                    {/* Description */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Job Description
                        </label>
                        <textarea
                            value={formData.description}
                            onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                            rows={4}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            required
                        />
                    </div>

                    {/* Requirements */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Requirements (one per line)
                        </label>
                        <textarea
                            value={formData.requirements}
                            onChange={(e) => setFormData(prev => ({ ...prev, requirements: e.target.value }))}
                            rows={4}
                            placeholder="Bachelor's degree in relevant field&#10;2+ years of experience&#10;Strong communication skills"
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                    </div>

                    {/* Responsibilities */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Responsibilities (one per line)
                        </label>
                        <textarea
                            value={formData.responsibilities}
                            onChange={(e) => setFormData(prev => ({ ...prev, responsibilities: e.target.value }))}
                            rows={4}
                            placeholder="Manage daily operations&#10;Supervise team members&#10;Ensure customer satisfaction"
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                    </div>

                    {/* Benefits */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Benefits (one per line)
                        </label>
                        <textarea
                            value={formData.benefits}
                            onChange={(e) => setFormData(prev => ({ ...prev, benefits: e.target.value }))}
                            rows={4}
                            placeholder="Health insurance&#10;Paid time off&#10;401(k) retirement plan&#10;Employee discounts"
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                    </div>

                    {/* Action Buttons */}
                    <div className="flex justify-end space-x-3 pt-6 border-t">
                        <button
                            type="button"
                            onClick={onClose}
                            className="px-4 py-2 bg-gray-300 text-gray-700 rounded-md hover:bg-gray-400 transition-colors"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
                        >
                            {isEditing ? 'Update Job' : 'Create Job'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
