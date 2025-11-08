'use client';

import { useContext, useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { CartContext } from '@/context/CartContext';
import { AuthContext } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import React from 'react';
import Toast from './Toast';

export default function Featuredfoods() {
    const { addToCart } = useContext(CartContext);
    const { isAuthenticated } = useContext(AuthContext);
    const router = useRouter();
    const [toastVisible, setToastVisible] = useState(false);
    const [toastMessage, setToastMessage] = useState('');
    const [toastType, setToastType] = useState('success');
    const [loadingId, setLoadingId] = useState(null);
    
    const [titleInView, setTitleInView] = useState(false);
    const [mealsInView, setMealsInView] = useState(false);

    const titleRef = React.useRef(null);
    const mealsRef = React.useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setTitleInView(true)
                }
            },
            { threshold: 0.5 }
        )
        if (titleRef.current) observer.observe(titleRef.current)
        return () => observer.disconnect()
    }, [])

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setMealsInView(true)
                }
            },
            { threshold: 0.1 }
        )
        if (mealsRef.current) observer.observe(mealsRef.current)
        return () => observer.disconnect()
    }, [])

    const titleVariants = {
        hidden: { opacity: 0, y: 40 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: 'easeOut' } }
    };

    const mealsContainerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.12,
                delayChildren: 0.1,
            },
        },
    };

    const mealCardVariants = {
        hidden: { opacity: 0, y: 50, scale: 0.95 },
        visible: {
            opacity: 1,
            y: 0,
            scale: 1,
            transition: { duration: 0.6, ease: 'easeOut' }
        }
    };

    const handleAddToCart = async (meal) => {
        if (!isAuthenticated) {
            setToastMessage('Please login to add items to cart');
            setToastType('error');
            setToastVisible(true);
            setTimeout(() => {
                router.push('/login');
            }, 1500);
            return;
        }

        setLoadingId(meal.id);
        await new Promise(resolve => setTimeout(resolve, 1500));

        addToCart(meal);
        setToastMessage(`${meal.name} added to cart!`);
        setToastType('success');
        setToastVisible(true);
        setLoadingId(null);

        setTimeout(() => setToastVisible(false), 3000);
    };

    const meals = [
        {
            id: 1,
            name: "Sunny side toast",
            price: 5,
            image: "/images/foods/f-product-1.jpg"
        },
        {
            id: 2,
            name: "Crispy tempura sushi roll",
            price: 13,
            image: "/images/foods/f-product-2.jpg"
        },
        {
            id: 3,
            name: "Classic margherita pizza",
            price: 14,
            image: "/images/foods/f-product-3.jpg"
        },
        {
            id: 4,
            name: "Cotton candy cocktail",
            price: 10,
            image: "/images/foods/f-product-4.jpg"
        }
    ];

    return (
        <section className="bg-[#F9F7ED] py-10 px-0 sm:px-6 lg:px-8">
            <Toast message={toastMessage} type="success" isVisible={toastVisible} />
            <div className="container mx-auto px-6">
                <motion.div
                    ref={titleRef}
                    className="mb-12"
                    initial="hidden"
                    animate={titleInView ? "visible" : "hidden"}
                    variants={titleVariants}
                >
                    <h2 className="font-epilogue text-2xl md:text-6xl font-medium mb-2 leading-tight text-[#34533F]">
                        Eats signature <br /> meals and drinks
                    </h2>

                    <div className='md:w-1/2 ms-auto'>
                        <p className='text-left '>Discover local meals and water options delivered right to your door. Explore healthy eats, quick bites, and pure water for your daily needs. </p>

                    </div>
                </motion.div>
                <motion.div
                    ref={mealsRef}
                    className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12"
                    initial="hidden"
                    animate={mealsInView ? "visible" : "hidden"}
                    variants={mealsContainerVariants}
                >
                    {meals.map((meal) => (
                        <motion.div
                            key={meal.id}
                            className="flex flex-col"
                            variants={mealCardVariants}
                        >
                            <div className="mb-4 overflow-hidden rounded-lg relative group">
                                <img
                                    src={meal.image}
                                    alt={meal.name}
                                    className="w-full h-80 object-cover"
                                />
                                <div className="absolute inset-0 bg-black bg-opacity-40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center rounded-lg">
                                    <button
                                        onClick={() => handleAddToCart(meal)}
                                        disabled={loadingId === meal.id}
                                        className={`${loadingId === meal.id
                                                ? 'bg-yellow-500 hover:bg-yellow-500'
                                                : 'bg-[#34533F] hover:bg-[#2a3f2f]'
                                            } text-white font-semibold py-2 px-6 rounded-lg transition-colors duration-200 disabled:opacity-75`}
                                    >
                                        {loadingId === meal.id ? 'Adding to cart...' : 'Add to cart'}
                                    </button>
                                </div>
                            </div>

                            <h3 className="text-lg font-semibold text-gray-800 mb-2">
                                {meal.name}
                            </h3>
                            <p className="text-lg font-semibold text-gray-700">
                                ${meal.price}
                            </p>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}