'use client';

import { useContext } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { CartContext } from '@/context/CartContext';

export default function CartPage() {
    const { cart, removeFromCart, increaseQuantity, decreaseQuantity } = useContext(CartContext);
    const totalItems = cart.reduce((sum, item) => sum + (item.quantity || 1), 0);
    const totalPrice = cart.reduce((sum, item) => sum + item.price * (item.quantity || 1), 0);



    return (
        <div className="min-h-screen bg-[#F9F7ED] pt-40 pb-12">
            <div className="container mx-auto px-4 sm:px-6">
                {cart.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-40 ">
                        <Image
                            src="/images/cart-empty.png"
                            alt="Empty cart"
                            width={50}
                            height={50}
                            className="mb-4"
                        />
                        <h2 className="text-xl sm:text-2xl font-semibold text-gray-700 mb-2 text-center">
                            Your cart is currently empty!
                        </h2>
                        <p className="text-gray-500 text-center max-w-md mb-8 text-sm sm:text-base">
                            Looks like you haven't added anything to your cart yet. Browse our delicious menu and add some items!
                        </p>
                        <Link
                            href="/menu"
                            className="px-6 sm:px-8 py-3 rounded-lg text-white font-bold transition bg-[#ef451c] text-sm sm:text-base"

                        >
                            Continue Shopping
                        </Link>
                    </div>
                ) : (
                    <div className="flex flex-col lg:flex-row gap-6 lg:gap-8">
                        <div className="w-full lg:flex-1">
                            <div className="space-y-4">
                                {cart.map((item) => (
                                    <div key={item.cartId} className="flex sm:flex-row items-start sm:items-center gap-3 sm:gap-4 bg-gray-50 p-3 sm:p-4 rounded-lg">
                                        <img
                                            src={item.image}
                                            alt={item.name}
                                            className="w-20 h-20 sm:w-24 sm:h-24 object-cover rounded-lg flex-shrink-0"
                                        />
                                        <div className="flex-1 min-w-0">
                                            <h3 className="font-semibold text-gray-800 text-sm sm:text-base truncate">{item.name}</h3>
                                            <p className="text-gray-600 mb-2 text-sm sm:text-base">${item.price}</p>

                                            <div className="flex items-center gap-2">
                                                <button
                                                    onClick={() => decreaseQuantity(item.cartId)}
                                                    className="px-2 sm:px-3 py-1 bg-gray-300 hover:bg-gray-400 rounded text-gray-800 font-bold text-sm"
                                                >
                                                    −
                                                </button>
                                                <span className="px-3 sm:px-4 py-1 bg-white border border-gray-300 rounded min-w-[45px] sm:min-w-[50px] text-center font-semibold text-sm">
                                                    {item.quantity || 1}
                                                </span>
                                                <button
                                                    onClick={() => increaseQuantity(item.cartId)}
                                                    className="px-2 sm:px-3 py-1 bg-gray-300 hover:bg-gray-400 rounded text-gray-800 font-bold text-sm"
                                                >
                                                    +
                                                </button>
                                            </div>
                                        </div>

                                        <div className="text-right w-full sm:w-auto">
                                            <p className="font-bold text-gray-800 mb-2 sm:mb-4 text-sm sm:text-base">
                                                ${(item.price * (item.quantity || 1)).toFixed(2)}
                                            </p>
                                            <button
                                                onClick={() => removeFromCart(item.cartId)}
                                                className="text-red-500 hover:text-red-700 font-bold text-xs sm:text-sm text-end w-full sm:w-auto"
                                            >
                                                Remove
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>


                        <div className="w-full lg:w-80 lg:h-fit lg:sticky lg:top-24">
                            <div className="bg-gradient-to-br from-orange-50 to-red-50 p-4 sm:p-6 rounded-lg shadow-lg border border-orange-200">
                                <h3 className="text-xl sm:text-2xl font-bold text-gray-800 mb-4 sm:mb-6">Order Summary</h3>


                                <div className="flex justify-between mb-3 sm:mb-4 pb-3 sm:pb-4 border-b border-orange-200">
                                    <span className="text-gray-600 text-sm sm:text-base">Total Items:</span>
                                    <span className="font-bold text-gray-800 text-sm sm:text-base">{totalItems}</span>
                                </div>

                                <div className="space-y-2 sm:space-y-3 mb-4 sm:mb-6 pb-4 sm:pb-6 border-b border-orange-200">
                                    <div className="flex justify-between text-gray-600 text-sm sm:text-base">
                                        <span>Subtotal:</span>
                                        <span>${totalPrice.toFixed(2)}</span>
                                    </div>
                                    <div className="flex justify-between text-gray-600 text-sm sm:text-base">
                                        <span>Delivery Fee:</span>
                                        <span>$2.99</span>
                                    </div>
                                </div>


                                <div className="flex justify-between items-center mb-4 sm:mb-6">
                                    <span className="text-lg sm:text-xl font-bold text-gray-800">Total:</span>
                                    <span className="text-xl sm:text-2xl font-bold" style={{ background: 'linear-gradient(90deg, #ff7802 0%, #ef451c 50%, #ff7802 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                                        ${(totalPrice + 2.99).toFixed(2)}
                                    </span>
                                </div>


                                <Link
                                    href="/checkout"
                                    className="w-full py-3 px-4 rounded-lg text-white font-bold text-center transition hover:shadow-lg block bg-[#ef451c] text-sm sm:text-base"

                                >
                                    Proceed to Checkout
                                </Link>
                            </div>
                        </div>
                    </div>
                )}


            </div>
        </div>
    );
}
