'use client';

import Link from 'next/link';
import { useContext, useState, useEffect } from 'react';
import { AuthContext } from '@/context/AuthContext';
import { CartContext } from '@/context/CartContext';
import { useRouter } from 'next/navigation';


const allFoodItems = [

    { id: 1, name: 'Sunny side toast', price: 5, category: 'breakfast', image: '/images/foods/f-product-1.jpg' },
    { id: 2, name: 'Pancake stack', price: 7, category: 'breakfast', image: '/images/foods/f-product-2.jpg' },
    { id: 3, name: 'Fruit smoothie', price: 6, category: 'breakfast', image: '/images/foods/f-product-3.jpg' },
    { id: 4, name: 'Avocado toast', price: 8, category: 'breakfast', image: '/images/foods/f-product-4.jpg' },
    { id: 5, name: 'Classic margherita pizza', price: 14, category: 'main', image: '/images/foods/food-1.png' },
    { id: 6, name: 'Grilled chicken wrap', price: 10, category: 'main', image: '/images/foods/food-2.png' },
    { id: 7, name: 'Crispy tempura sushi roll', price: 13, category: 'main', image: '/images/foods/food-3.png' },
    { id: 8, name: 'Beef teriyaki bowl', price: 12, category: 'main', image: '/images/foods/food-4.png' },
    { id: 9, name: 'Chocolate lava cake', price: 8, category: 'dessert', image: '/images/foods/f-product-1.jpg' },
    { id: 10, name: 'Strawberry cheesecake', price: 9, category: 'dessert', image: '/images/foods/f-product-2.jpg' },
    { id: 11, name: 'Tiramisu', price: 7, category: 'dessert', image: '/images/foods/f-product-3.jpg' },
    { id: 12, name: 'Vanilla ice cream sundae', price: 6, category: 'dessert', image: '/images/foods/f-product-4.jpg' },
    { id: 13, name: 'Iced coffee', price: 4, category: 'beverage', image: '/images/foods/food-1.png' },
    { id: 14, name: 'Fresh orange juice', price: 5, category: 'beverage', image: '/images/foods/food-2.png' },
    { id: 15, name: 'Mango lassi', price: 5, category: 'beverage', image: '/images/foods/food-3.png' },
    { id: 16, name: 'Cotton candy cocktail', price: 10, category: 'beverage', image: '/images/foods/food-4.png' },
];

export default function Navbar() {
    const { user, isAuthenticated, logout, loading } = useContext(AuthContext);
    const { cart } = useContext(CartContext);
    const [showDropdown, setShowDropdown] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const [showSearchModal, setShowSearchModal] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const [searchResults, setSearchResults] = useState([]);
    const router = useRouter();

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 0);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleSearch = (query) => {
        setSearchQuery(query);
        if (query.trim()) {
            const results = allFoodItems.filter(item =>
                item.name.toLowerCase().includes(query.toLowerCase())
            );
            setSearchResults(results);
        } else {
            setSearchResults([]);
        }
    };

    const handleProductClick = (product) => {
        setShowSearchModal(false);
        setSearchQuery('');
        setSearchResults([]);
        router.push(`/menu?category=${product.category}`);
    };

    // Calculate total cart items
    const totalCartItems = cart.reduce((sum, item) => sum + (item.quantity || 1), 0);

    const handleLogout = () => {
        logout();
        setShowDropdown(false);
        router.push('/');
    };

    return (
        <nav className={`fixed w-full top-0 z-50 transition-colors duration-300 ${isScrolled ? 'bg-[#f9f7ed]' : ''}`}>
            <div className="container mx-auto px-6 py-4 flex items-center justify-between">
                <Link href="/" className="text-3xl font-bold text-[#1a4d2e]">
                    Eatly
                </Link>
                <div className="hidden md:flex gap-8 items-center">
                    <Link href="/" className="text-gray-700 font-medium hover:text-orange-600 transition">
                        Home
                    </Link>

                    <Link href="/menu" className="text-gray-700 font-medium hover:text-orange-600 transition">
                        Menu
                    </Link>
                </div>

                <div className="flex items-center gap-4">
                    <button
                        onClick={() => setShowSearchModal(true)}
                        className="text-gray-700 hover:text-orange-600 transition"
                    >
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                        </svg>
                    </button>

                    {isAuthenticated ? (
                        <>
                            <Link href="/cart" className="relative hover:text-orange-600 transition">
                                <svg className="w-6 h-6 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                                </svg>
                                {totalCartItems > 0 && (
                                    <span className="absolute -top-2 -right-2 bg-orange-600 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                                        {totalCartItems}
                                    </span>
                                )}
                            </Link>
                            <div className="relative">
                                <button
                                    onClick={() => setShowDropdown(!showDropdown)}
                                    className="flex items-center gap-2 text-gray-700 hover:text-orange-600 transition"
                                >
                                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                    </svg>
                                    <span className="hidden sm:inline text-sm font-medium text-gray-700">{user?.name}</span>
                                </button>
                                {showDropdown && (
                                    <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg py-2 z-50 border border-gray-200">
                                        <div className="px-4 py-2 border-b text-sm text-gray-600">
                                            {user?.email}
                                        </div>
                                        <button
                                            onClick={handleLogout}
                                            className="w-full text-left px-4 py-2 text-gray-700 hover:bg-orange-50 hover:text-orange-600 transition"
                                        >
                                            Logout
                                        </button>
                                    </div>
                                )}
                            </div>
                        </>
                    ) : (
                        <div className="flex items-center gap-3">
                            <Link href="/login" className="text-gray-700 font-medium hover:text-orange-600 transition text-sm">
                                Login
                            </Link>
                            <Link href="/register" className="text-white font-medium py-2 px-4 rounded-lg text-sm transition" style={{ background: 'linear-gradient(90deg, #ff7802 0%, #ef451c 50%, #ff7802 100%)' }}>
                                Register
                            </Link>
                        </div>
                    )}
                </div>
            </div>

            {showSearchModal && (
                <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-start justify-center pt-20">
                    <div className="bg-white rounded-lg shadow-2xl w-full max-w-4xl mx-4">
                        <div className="p-6 border-b">
                            <div className="relative">
                                <input
                                    type="text"
                                    placeholder="Search for food items..."
                                    value={searchQuery}
                                    onChange={(e) => handleSearch(e.target.value)}
                                    className="w-full px-4 py-6 border font-epilogue text-xl md:text-2xl font-medium rounded-lg focus:outline-none focus:border-orange-600 "
                                    autoFocus
                                />
                                <button
                                    onClick={() => {
                                        setShowSearchModal(false);
                                        setSearchQuery('');
                                        setSearchResults([]);
                                    }}
                                    className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                                >
                                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                    </svg>
                                </button>
                            </div>
                        </div>
                        <div className="max-h-96 overflow-y-auto">
                            {searchResults.length > 0 ? (
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-6">
                                    {searchResults.map((product) => (
                                        <div
                                            key={product.id}
                                            onClick={() => handleProductClick(product)}
                                            className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg hover:border-orange-600 transition cursor-pointer"
                                        >
                                            <img
                                                src={product.image}
                                                alt={product.name}
                                                className="w-full h-40 object-cover"
                                            />
                                            <div className="p-4">
                                                <h3 className="font-semibold text-gray-800 truncate">{product.name}</h3>
                                                <p className="text-orange-600 font-bold mt-2">${product.price}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            ) : searchQuery ? (
                                <div className="p-12 text-center text-gray-500">
                                    <svg className="w-12 h-12 mx-auto mb-4 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                    <p>No products found for "{searchQuery}"</p>
                                </div>
                            ) : (
                                <div className="p-12 text-center text-gray-500">
                                    <p>Start typing to search for food items...</p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </nav>
    );
}
