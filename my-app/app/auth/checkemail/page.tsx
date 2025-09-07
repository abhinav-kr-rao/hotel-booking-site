'use client';

import Link from 'next/link';

export default function CheckEmailPage() {
    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50">
            <div className="w-full max-w-md p-8 bg-white rounded-lg shadow-lg text-center">
                <h2 className="text-2xl font-bold mb-4">Check Your Email</h2>
                <p className="mb-6 text-gray-700">
                    We&apos;ve sent a confirmation link to your email address.<br />
                    Please check your inbox.
                </p>
                <Link href="/auth/login" className="text-blue-600 hover:underline font-semibold">
                    Go to Sign In
                </Link>
            </div>
        </div>
    );
}