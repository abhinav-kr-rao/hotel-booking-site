'use client'

import Link from 'next/link';
import { useState } from 'react';

import type { User } from '../../types';
import { supabase } from '@/app/utils/supabase/client';
import { useRouter } from 'next/navigation';


export default function SignUpPage() {

    const router = useRouter();
    const [form, setForm] = useState<Partial<User> & { password: string }>({
        first_name: '',
        last_name: '',
        email: '',
        phone: '',
        password: ''
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [success, setSuccess] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        console.log("Writing ", e.target.name);

        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        setLoading(true);
        setError(null);
        setSuccess(false);
        // TODO: Add signup logic here

        const { email, password, first_name, last_name, phone } = form;
        if (!email || !password) {
            setError("Email and password are required.");
            setLoading(false);
            return;
        }

        if (password.length < 8) {
            setError("Password too short");
            setLoading(false);
            return;
        }
        const { error } = await supabase.auth.signUp({
            email: email as string,
            password: password as string,
            options: {
                data: {
                    first_name: first_name || '',
                    last_name: last_name || '',
                    phone: phone || '',
                }
            }
        })

        setLoading(false);

        if (error) {
            setError(error.message)

        }
        else {
            router.push("/auth/checkemail")
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50">
            <div className="w-full max-w-md p-8 bg-white rounded-lg shadow-lg">
                <h2 className="text-2xl font-bold mb-6 text-center">Sign Up</h2>
                <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <input
                            type="text"
                            name="first_name"
                            value={form.first_name}
                            onChange={handleChange}
                            placeholder="First Name"
                            required
                            className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                        <input
                            type="text"
                            name="last_name"
                            value={form.last_name}
                            onChange={handleChange}
                            placeholder="Last Name"
                            required
                            className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>
                    <input
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        placeholder="Email"
                        required
                        className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    <input
                        type="tel"
                        name="phone"
                        value={form.phone}
                        onChange={handleChange}
                        placeholder="Phone"
                        required
                        className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    <input
                        type="password"
                        name="password"
                        value={form.password}
                        onChange={handleChange}
                        placeholder="Password"
                        required
                        className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition-colors font-semibold"
                    >
                        {loading ? 'Signing Up...' : 'Sign Up'}
                    </button>
                </form>
                {error && <p className="text-red-600 mt-4 text-center">{error}</p>}
                {success && <p className="text-green-600 mt-4 text-center">Sign up successful!</p>}
                <div className="mt-6 text-center">
                    <span className="text-gray-600">Already have an account? </span>
                    <Link href="/auth/login" className="text-blue-600 hover:underline">Sign In</Link>
                </div>
            </div>
        </div>
    );
}
