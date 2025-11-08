'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import styles from '@/styles/banner.module.css';
import '@/styles/animations.css';

export default function Banner() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: 'easeOut' },
    },
  };

  const imageVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 1, ease: 'easeOut', delay: 0.3 },
    },
  };

  return (
    <section className="pt-10 bg-[#F9F7ED] relative overflow-hidden min-h-screen flex flex-col">
      <div className="absolute left-0 top-0 bottom-0 w-1/3 bg-gradient-to-r from-white via-white to-transparent opacity-40 z-10 pointer-events-none" />
      <div className={styles.marqueeContainer}>
        <div className={styles.marquee}>
          <span className={styles.marqueeText}>Hungry? We're Already on the Way.</span>
          <span className={styles.marqueeText}>Hungry? We're Already on the Way.</span>
        </div>
      </div>
      <motion.div
        className="relative z-10 flex-1 flex items-center justify-center px-6 py-20"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <div className="text-center max-w-3xl">
          <motion.h1
            className="text-4xl md:text-7xl font-medium mb-6 leading-tight text-[#34533F]"
            variants={itemVariants}
          >
            Fast. Fresh. <br /> At Your Door.
          </motion.h1>
          <motion.p
            className="text-gray-600 md:text-lg text-md mb-8"
            variants={itemVariants}
          >
            Eats brings healthy meals and pure water to your door, making eating well easy and fast for all.
          </motion.p>
          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center p-2 rounded-xl"
            variants={itemVariants}
          >
            <Link href="/menu" className="text-white flex justify-center items-center font-bold py-3 px-8 rounded-md transition duration-300 shadow-lg hover:shadow-xl bg-[#ef451c]" >
              View Menu
            </Link>
            <Link href="/checkout" className="border-2 border-gray-800 hover:border-orange-600 hover:text-orange-600 text-gray-800 font-bold py-3 px-8 rounded-md transition duration-300 inline-block  bg-opacity-80">
              Order Now
            </Link>
          </motion.div>
        </div>
      </motion.div>
      <motion.div
        className="relative z-10 flex items-center justify-center px-6 pb-20"
        variants={imageVariants}
        initial="hidden"
        animate="visible"
      >
        <div className="relative w-60 h-60 md:w-96 md:h-96 rounded-full shadow-2xl overflow-hidden flex items-center justify-center bg-white">
          <Image
            src="/images/banner-asset.png"
            alt="Food Plate"
            width={400}
            height={400}
            className="w-full h-full object-cover animate-spin-slow group-hover:animate-pulse"
            priority
          />
        </div>
      </motion.div>


    </section>
  );
}
