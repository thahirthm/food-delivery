import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Epilogue } from 'next/font/google';
import AuthProvider from '@/context/AuthContext';
import CartProvider from '@/context/CartContext';
import './globals.css';

const epilogue = Epilogue({
  subsets: ['latin'],
  variable: '--font-epilogue',
  weight: ['400', '600', '700', '900'],
});

export const metadata = {
  title: 'Food Delivery App',
  description: 'Your favorite food delivery service',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={epilogue.variable}>
      <body>
        <AuthProvider>
          <CartProvider>
            <Navbar />
            {children}
            <Footer />
          </CartProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
