'use client';

import { useContext, useState } from 'react';
import Link from 'next/link';
import { CartContext } from '@/context/CartContext';
import { AuthContext } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import Toast from '@/components/Toast';

export default function CheckoutPage() {
  const { cart, clearCart } = useContext(CartContext);
  const { user, isAuthenticated } = useContext(AuthContext);
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [toastVisible, setToastVisible] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [toastType, setToastType] = useState('success');

  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: '',
    address: '',
    city: '',
    postalCode: '',
  });

  const [errors, setErrors] = useState({});
  const totalItems = cart.reduce((sum, item) => sum + (item.quantity || 1), 0);
  const subtotal = cart.reduce((sum, item) => sum + item.price * (item.quantity || 1), 0);
  const deliveryFee = 2.99;
  const total = subtotal + deliveryFee;
  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    if (!formData.phone.trim()) newErrors.phone = 'Phone is required';
    if (formData.phone.length < 10) newErrors.phone = 'Phone must be at least 10 digits';
    if (!formData.address.trim()) newErrors.address = 'Address is required';
    if (!formData.city.trim()) newErrors.city = 'City is required';
    if (!formData.postalCode.trim()) newErrors.postalCode = 'Postal code is required';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
    if (errors[name]) {
      setErrors({
        ...errors,
        [name]: '',
      });
    }
  };

  const handlePlaceOrder = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      setToastMessage('Please fill in all required fields');
      setToastType('error');
      setToastVisible(true);
      return;
    }

    if (cart.length === 0) {
      setToastMessage('Your cart is empty');
      setToastType('error');
      setToastVisible(true);
      return;
    }

    setLoading(true);

    await new Promise(resolve => setTimeout(resolve, 2000));

    setToastMessage('Order placed successfully!');
    setToastType('success');
    setToastVisible(true);
    setTimeout(() => {
      clearCart();
      router.push('/order-confirmation');
    }, 2000);

    setLoading(false);
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-[#F9F7ED] pt-24 pb-12">
        <div className="container mx-auto px-4 sm:px-6 text-center py-20">
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-4">Authentication Required</h1>
          <p className="text-gray-600 mb-8 text-sm sm:text-base">Please log in to proceed with checkout</p>
          <Link
            href="/login"
            className="px-6 sm:px-8 py-3 rounded-lg text-white font-bold transition inline-block text-sm sm:text-base"
            style={{ background: 'linear-gradient(90deg, #ff7802 0%, #ef451c 50%, #ff7802 100%)' }}
          >
            Go to Login
          </Link>
        </div>
      </div>
    );
  }
  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-[#F9F7ED] pt-24 pb-12">
        <div className="container mx-auto px-4 sm:px-6 text-center py-20">
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-4">Cart is Empty</h1>
          <p className="text-gray-600 mb-8 text-sm sm:text-base">Add items to your cart before checkout</p>
          <Link
            href="/"
            className="px-6 sm:px-8 py-3 rounded-lg text-white font-bold transition inline-block text-sm sm:text-base"
            style={{ background: 'linear-gradient(90deg, #ff7802 0%, #ef451c 50%, #ff7802 100%)' }}
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F9F7ED] pt-24 pb-12">
      <Toast message={toastMessage} type={toastType} isVisible={toastVisible} />

      <div className="container mx-auto px-4 sm:px-6">
        <div className="flex flex-col lg:flex-row gap-6 lg:gap-8">
          
          <div className="w-full lg:flex-1">
            <div className="bg-white p-4 sm:p-6 lg:p-8 rounded-lg shadow-md">
              <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-4 sm:mb-6">Delivery Details</h2>

              <form onSubmit={handlePlaceOrder} className="space-y-4">
              
                <div>
                  <label className="block text-gray-700 font-semibold mb-2 text-sm sm:text-base">Full Name *</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 text-sm sm:text-base ${
                      errors.name ? 'border-red-500 focus:ring-red-300' : 'border-gray-300 focus:ring-orange-300'
                    }`}
                    placeholder="Enter your full name"
                  />
                  {errors.name && <p className="text-red-500 text-xs sm:text-sm mt-1">{errors.name}</p>}
                </div>

              
                <div>
                  <label className="block text-gray-700 font-semibold mb-2 text-sm sm:text-base">Email *</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 text-sm sm:text-base ${
                      errors.email ? 'border-red-500 focus:ring-red-300' : 'border-gray-300 focus:ring-orange-300'
                    }`}
                    placeholder="Enter your email"
                  />
                  {errors.email && <p className="text-red-500 text-xs sm:text-sm mt-1">{errors.email}</p>}
                </div>

                <div>
                  <label className="block text-gray-700 font-semibold mb-2 text-sm sm:text-base">Phone Number *</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 text-sm sm:text-base ${
                      errors.phone ? 'border-red-500 focus:ring-red-300' : 'border-gray-300 focus:ring-orange-300'
                    }`}
                    placeholder="Enter your phone number"
                  />
                  {errors.phone && <p className="text-red-500 text-xs sm:text-sm mt-1">{errors.phone}</p>}
                </div>

                <div>
                  <label className="block text-gray-700 font-semibold mb-2 text-sm sm:text-base">Delivery Address *</label>
                  <input
                    type="text"
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 text-sm sm:text-base ${
                      errors.address ? 'border-red-500 focus:ring-red-300' : 'border-gray-300 focus:ring-orange-300'
                    }`}
                    placeholder="Enter your delivery address"
                  />
                  {errors.address && <p className="text-red-500 text-xs sm:text-sm mt-1">{errors.address}</p>}
                </div>

                <div>
                  <label className="block text-gray-700 font-semibold mb-2 text-sm sm:text-base">City *</label>
                  <input
                    type="text"
                    name="city"
                    value={formData.city}
                    onChange={handleChange}
                    className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 text-sm sm:text-base ${
                      errors.city ? 'border-red-500 focus:ring-red-300' : 'border-gray-300 focus:ring-orange-300'
                    }`}
                    placeholder="Enter your city"
                  />
                  {errors.city && <p className="text-red-500 text-xs sm:text-sm mt-1">{errors.city}</p>}
                </div>
                <div>
                  <label className="block text-gray-700 font-semibold mb-2 text-sm sm:text-base">Postal Code *</label>
                  <input
                    type="text"
                    name="postalCode"
                    value={formData.postalCode}
                    onChange={handleChange}
                    className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 text-sm sm:text-base ${
                      errors.postalCode ? 'border-red-500 focus:ring-red-300' : 'border-gray-300 focus:ring-orange-300'
                    }`}
                    placeholder="Enter your postal code"
                  />
                  {errors.postalCode && <p className="text-red-500 text-xs sm:text-sm mt-1">{errors.postalCode}</p>}
                </div>
                <button
                  type="submit"
                  disabled={loading}
                  className={`w-full py-3 px-4 rounded-lg text-white font-bold transition mt-6 sm:mt-8 text-sm sm:text-base ${
                    loading ? 'bg-yellow-500 cursor-not-allowed' : ''
                  }`}
                  style={{
                    background: loading ? '' : 'linear-gradient(90deg, #ff7802 0%, #ef451c 50%, #ff7802 100%)',
                  }}
                >
                  {loading ? 'Placing Order...' : 'Place Order'}
                </button>
              </form>
            </div>
          </div>

      
          <div className="w-full lg:w-96 lg:h-fit lg:sticky lg:top-24">
            <div className="bg-white p-4 sm:p-6 rounded-lg shadow-md border border-gray-200">
              <h3 className="text-lg sm:text-2xl font-bold text-gray-800 mb-4 sm:mb-6">Order Summary</h3>

             
              <div className="space-y-2 sm:space-y-3 mb-4 sm:mb-6 pb-4 sm:pb-6 border-b border-gray-200 max-h-64 overflow-y-auto">
                {cart.map((item) => (
                  <div key={item.cartId} className="flex justify-between text-xs sm:text-sm">
                    <div className="flex-1">
                      <p className="font-semibold text-gray-800 truncate">{item.name}</p>
                      <p className="text-gray-600">
                        x{item.quantity || 1} @ ${item.price}
                      </p>
                    </div>
                    <p className="font-semibold text-gray-800">
                      ${(item.price * (item.quantity || 1)).toFixed(2)}
                    </p>
                  </div>
                ))}
              </div>
              <div className="space-y-2 sm:space-y-3 mb-4 sm:mb-6 pb-4 sm:pb-6 border-b border-gray-200">
                <div className="flex justify-between text-gray-600 text-xs sm:text-base">
                  <span>Subtotal:</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-600 text-xs sm:text-base">
                  <span>Delivery Fee:</span>
                  <span>${deliveryFee.toFixed(2)}</span>
                </div>
              </div>

              <div className="flex justify-between items-center mb-4 sm:mb-6">
                <span className="text-base sm:text-lg font-bold text-gray-800">Total:</span>
                <span
                  className="text-lg sm:text-2xl font-bold"
                  style={{
                    background: 'linear-gradient(90deg, #ff7802 0%, #ef451c 50%, #ff7802 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                  }}
                >
                  ${total.toFixed(2)}
                </span>
              </div>

              <p className="text-gray-600 text-xs sm:text-sm mt-3 sm:mt-4 text-center">
                {totalItems} item{totalItems !== 1 ? 's' : ''} in cart
              </p>
              <Link
                href="/cart"
                className="w-full py-2 px-4 rounded-lg text-gray-700 font-bold transition text-center block mt-3 sm:mt-4 border border-gray-300 hover:bg-gray-50 text-xs sm:text-sm"
              >
                Back to Cart
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
