'use client';

import Link from 'next/link';

export default function OrderConfirmationPage() {
  return (
    <div className="min-h-screen bg-[#F9F7ED] pt-24 pb-12 flex items-center justify-center">
      <div className="container mx-auto px-6">
        <div className="max-w-md mx-auto bg-white rounded-lg shadow-lg p-8 text-center">
    
          <div className="mb-6 flex justify-center">
            <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center animate-bounce">
              <svg
                className="w-12 h-12 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </div>
          </div>
          <h1 className="text-3xl font-bold text-gray-800 mb-3">Order Placed!</h1>
          <p className="text-gray-600 mb-2">Thank you for your order.</p>
          <p className="text-gray-600 mb-6">
            Your delicious food will be delivered soon!
          </p>
          <div className="flex flex-col gap-3">
            <Link
              href="/"
              className="w-full py-3 px-4 rounded-lg text-white font-bold transition text-center"
              style={{
                background: 'linear-gradient(90deg, #ff7802 0%, #ef451c 50%, #ff7802 100%)',
              }}
            >
              Continue Shopping
            </Link>
         
          </div>
        </div>
      </div>
    </div>
  );
}
