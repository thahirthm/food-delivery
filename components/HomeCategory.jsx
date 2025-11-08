"use client"
import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

function HomeCategory() {
    const [titleInView, setTitleInView] = useState(false)
    const [cardsInView, setCardsInView] = useState(false)

    const titleRef = React.useRef(null)
    const cardsRef = React.useRef(null)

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
                    setCardsInView(true)
                }
            },
            { threshold: 0.1 }
        )
        if (cardsRef.current) observer.observe(cardsRef.current)
        return () => observer.disconnect()
    }, [])

    const titleVariants = {
        hidden: { opacity: 0, y: 40 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: 'easeOut' } }
    }

    const cardContainerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.15,
                delayChildren: 0.1,
            },
        },
    }

    const cardVariants = {
        hidden: { opacity: 0, y: 50, scale: 0.95 },
        visible: {
            opacity: 1,
            y: 0,
            scale: 1,
            transition: { duration: 0.6, ease: 'easeOut' }
        }
    }

    return (
        <>

            <section className="bg-[#F9F7ED] md:pt-20 pt-10">
                <div className="container mx-auto px-6">
                    <motion.div
                        ref={titleRef}
                        className="mb-10"
                        initial="hidden"
                        animate={titleInView ? "visible" : "hidden"}
                        variants={titleVariants}
                    >
                        <h2 className="font-epilogue text-2xl md:text-6xl font-medium mb-2 leading-tight text-[#34533F]" >
                            Finding your next meal starts here
                        </h2>
                        <h3 className="font-epilogue text-2xl md:text-5xl font-medium text-gray-400 mb-2 leading-tight">
                            Explore top choices for you nearby,
                        </h3>
                        <h2 className="font-epilogue text-2xl md:text-6xl font-medium mb-6 leading-tight text-[#34533F]" >
                            fresh flavors and pure water await
                        </h2>


                        <div className='md:w-1/2 ms-auto'>
                            <p className='text-left '>Discover local meals and water options delivered right to your door. Explore healthy eats, quick bites, and pure water for your daily needs. Your favorite flavors are only a click away.</p>
                            <button className="mt-5 text-white font-bold py-3 px-8 rounded-md transition duration-300 inline-block shadow-lg hover:shadow-xl bg-[#ef451c]" >
                                Get Started
                            </button>
                        </div>
                    </motion.div>
                    <div className="min-h-screen  ">
                        <div className="max-w-7xl mx-auto">
                            <motion.div
                                ref={cardsRef}
                                className="grid grid-cols-1 md:grid-cols-2 gap-8"
                                initial="hidden"
                                animate={cardsInView ? "visible" : "hidden"}
                                variants={cardContainerVariants}
                            >

                                <motion.div variants={cardVariants}>
                                    <Link href="/menu?category=breakfast">
                                        <div className="bg-white rounded-xl shadow-lg overflow-hidden relative group cursor-pointer hover:shadow-xl transition-shadow h-80">
                                            <img
                                                src="/images/foods/food-1.png"
                                                alt="Breakfast"
                                                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                            />
                                            <span className="absolute left-4 bottom-4 bg-white/90 font-epilogue text-lg font-semibold px-4 py-2 rounded shadow" style={{ color: '#ff7802' }}>Breakfast</span>
                                        </div>
                                    </Link>
                                </motion.div>


                                <motion.div variants={cardVariants}>
                                    <Link href="/menu?category=main">
                                        <div className="bg-white rounded-xl shadow-lg overflow-hidden relative group cursor-pointer hover:shadow-xl transition-shadow h-80">
                                            <img
                                                src="/images/foods/food-3.png"
                                                alt="Main Course"
                                                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                            />
                                            <span className="absolute left-4 bottom-4 bg-white/90 font-epilogue text-lg font-semibold px-4 py-2 rounded shadow" style={{ color: '#ff7802' }}>Main Course</span>
                                        </div>
                                    </Link>
                                </motion.div>


                                <motion.div variants={cardVariants}>
                                    <Link href="/menu?category=beverage">
                                        <div className="bg-white rounded-xl shadow-lg overflow-hidden relative group cursor-pointer hover:shadow-xl transition-shadow h-80">
                                            <img
                                                src="/images/foods/food-2.png"
                                                alt="Beverages"
                                                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                            />
                                            <span className="absolute left-4 bottom-4 bg-white/90 font-epilogue text-lg font-semibold px-4 py-2 rounded shadow" style={{ color: '#ff7802' }}>Beverages</span>
                                        </div>
                                    </Link>
                                </motion.div>


                                <motion.div variants={cardVariants}>
                                    <Link href="/menu?category=dessert">
                                        <div className="bg-white rounded-xl shadow-lg overflow-hidden relative group cursor-pointer hover:shadow-xl transition-shadow h-80">
                                            <img
                                                src="/images/foods/food-4.png"
                                                alt="Desserts"
                                                className="w-full h-80 object-cover transition-transform duration-500 group-hover:scale-105"
                                            />
                                            <span className="absolute left-4 bottom-4 bg-white/90 font-epilogue text-lg font-semibold px-4 py-2 rounded shadow" style={{ color: '#ff7802' }}>Desserts</span>
                                        </div>
                                    </Link>
                                </motion.div>
                            </motion.div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}

export default HomeCategory