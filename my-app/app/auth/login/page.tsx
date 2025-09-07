'use client'

import Link from 'next/link';
import { useState } from 'react';
import type { User } from '../../types';
import { useRouter } from 'next/navigation';
import { supabase } from '@/app/utils/supabase/client';


export default function SignInPage() {
    const router = useRouter();

    const [form, setForm] = useState<Pick<User, 'email'> & { password: string }>({
        email: '',
        password: ''
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [success, setSuccess] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError(null);
        setSuccess(false);
        // TODO: Add sign in logic here
        const { email, password } = form;
        const { error } = await supabase.auth.signInWithPassword({ email, password });

        setLoading(false);
        if (error) {
            setError(error.message);
        }
        else {
            router.push("/");
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50">
            <div className="w-full max-w-md p-8 bg-white rounded-lg shadow-lg">
                <h2 className="text-2xl font-bold mb-6 text-center">Sign In</h2>
                <form onSubmit={handleSubmit} className="space-y-5">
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
                        {loading ? 'Signing In...' : 'Sign In'}
                    </button>
                </form>
                {error && <p className="text-red-600 mt-4 text-center">{error}</p>}
                {success && <p className="text-green-600 mt-4 text-center">Sign in successful!</p>}
                <div className="mt-6 text-center">
                    <span className="text-gray-600">Don&apos;t have an account? </span>
                    <Link href="/auth/signup" className="text-blue-600 hover:underline">Sign Up</Link>
                </div>
            </div>
        </div>
    );
}
