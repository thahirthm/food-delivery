'use client';

import { useContext, useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import { CartContext } from '@/context/CartContext';
import { AuthContext } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import Toast from '@/components/Toast';

export default function MenuPage() {
  const { addToCart } = useContext(CartContext);
  const { isAuthenticated } = useContext(AuthContext);
  const router = useRouter();
  const searchParams = useSearchParams();
  const [toastVisible, setToastVisible] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [toastType, setToastType] = useState('success');
  const [loadingId, setLoadingId] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortBy, setSortBy] = useState('name');

  // Set category from URL parameter on mount
  useEffect(() => {
    const categoryParam = searchParams.get('category');
    if (categoryParam) {
      setSelectedCategory(categoryParam);
    }
  }, [searchParams]);

  // Local food images available
  const localFoodImages = [
    '/images/foods/f-product-1.jpg',
    '/images/foods/f-product-2.jpg',
    '/images/foods/f-product-3.jpg',
    '/images/foods/f-product-4.jpg',
    '/images/foods/food-1.png',
    '/images/foods/food-2.png',
    '/images/foods/food-3.png',
    '/images/foods/food-4.png',
  ];

  // Function to get fixed food image based on ID
  const getFoodImage = (id) => {
    return localFoodImages[(id - 1) % localFoodImages.length];
  };

  const allFoodItems = [
    // Breakfast
    {
      id: 1,
      name: 'Sunny side toast',
      price: 5,
      category: 'breakfast',
      image: getFoodImage(1),
      description: 'Crispy toast with sunny side eggs',
    },
    {
      id: 2,
      name: 'Pancake stack',
      price: 7,
      category: 'breakfast',
      image: getFoodImage(2),
      description: 'Fluffy pancakes with maple syrup',
    },
    {
      id: 3,
      name: 'Fruit smoothie',
      price: 6,
      category: 'breakfast',
      image: getFoodImage(3),
      description: 'Fresh fruit smoothie blend',
    },
    {
      id: 4,
      name: 'Avocado toast',
      price: 8,
      category: 'breakfast',
      image: getFoodImage(4),
      description: 'Whole wheat toast with avocado',
    },

    // Main Course
    {
      id: 5,
      name: 'Classic margherita pizza',
      price: 14,
      category: 'main',
      image: getFoodImage(5),
      description: 'Fresh mozzarella and basil pizza',
    },
    {
      id: 6,
      name: 'Grilled chicken wrap',
      price: 10,
      category: 'main',
      image: getFoodImage(6),
      description: 'Juicy grilled chicken in wrap',
    },
    {
      id: 7,
      name: 'Crispy tempura sushi roll',
      price: 13,
      category: 'main',
      image: getFoodImage(7),
      description: 'Crispy tempura with fresh sushi',
    },
    {
      id: 8,
      name: 'Beef burger',
      price: 12,
      category: 'main',
      image: getFoodImage(8),
      description: 'Juicy beef burger with cheese',
    },

    // Desserts
    {
      id: 9,
      name: 'Chocolate brownies',
      price: 6,
      category: 'dessert',
      image: getFoodImage(9),
      description: 'Rich chocolate brownies',
    },
    {
      id: 10,
      name: 'Vanilla ice cream',
      price: 5,
      category: 'dessert',
      image: getFoodImage(10),
      description: 'Creamy vanilla ice cream',
    },
    {
      id: 11,
      name: 'Cheesecake slice',
      price: 7,
      category: 'dessert',
      image: getFoodImage(11),
      description: 'Rich cheesecake slice',
    },
    {
      id: 12,
      name: 'Chocolate cake',
      price: 8,
      category: 'dessert',
      image: getFoodImage(12),
      description: 'Decadent chocolate cake',
    },

    // Beverages
    {
      id: 13,
      name: 'Cotton candy cocktail',
      price: 10,
      category: 'beverage',
      image: getFoodImage(13),
      description: 'Sweet cotton candy cocktail',
    },
    {
      id: 14,
      name: 'Grapefruit mint cooler',
      price: 6,
      category: 'beverage',
      image: getFoodImage(14),
      description: 'Refreshing citrus cooler',
    },
    {
      id: 15,
      name: 'Iced coffee',
      price: 5,
      category: 'beverage',
      image: getFoodImage(15),
      description: 'Cold brew iced coffee',
    },
    {
      id: 16,
      name: 'Green tea latte',
      price: 6,
      category: 'beverage',
      image: getFoodImage(16),
      description: 'Creamy green tea latte',
    },
  ];

  // Filter items
  const filteredItems =
    selectedCategory === 'all'
      ? allFoodItems
      : allFoodItems.filter((item) => item.category === selectedCategory);

  // Sort items
  const sortedItems = [...filteredItems].sort((a, b) => {
    switch (sortBy) {
      case 'name':
        return a.name.localeCompare(b.name);
      case 'price-low':
        return a.price - b.price;
      case 'price-high':
        return b.price - a.price;
      default:
        return 0;
    }
  });

  const handleAddToCart = async (item) => {
    if (!isAuthenticated) {
      setToastMessage('Please login to add items to cart');
      setToastType('error');
      setToastVisible(true);
      setTimeout(() => {
        router.push('/login');
      }, 1500);
      return;
    }

    setLoadingId(item.id);

    await new Promise((resolve) => setTimeout(resolve, 1500));

    addToCart(item);
    setToastMessage(`${item.name} added to cart!`);
    setToastType('success');
    setToastVisible(true);
    setLoadingId(null);

    setTimeout(() => setToastVisible(false), 3000);
  };

  return (
    <div className="min-h-screen bg-[#F9F7ED] pt-24 pb-12">
      <Toast message={toastMessage} type={toastType} isVisible={toastVisible} />

      <div className="container mx-auto px-6">
        {/* Page Header */}
        <div className="mb-12">
          <h1 className="font-epilogue text-2xl md:text-6xl font-medium mb-2 leading-tight text-[#34533F]">
            Our Menu
          </h1>
          <p className="text-gray-600 text-lg">
            Discover our delicious selection of food and beverages
          </p>
        </div>

        {/* Filter and Sort Controls */}
        <div className="bg-white p-6 rounded-lg shadow-md mb-8">
          <div className="flex flex-col md:flex-row gap-6">
            {/* Category Filter */}
            <div className="flex-1">
              <label className="block text-sm font-semibold text-gray-700 mb-3">
                Category
              </label>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full px-4 py-3 border  rounded-lg  border-[#ef451c] focus:outline-none focus:ring-2 focus:ring-orange-500"
              >
                <option value="all">All Items</option>
                <option value="breakfast">Breakfast</option>
                <option value="main">Main Course</option>
                <option value="dessert">Desserts</option>
                <option value="beverage">Beverages</option>
              </select>
            </div>

            {/* Sort */}
            <div className="flex-1">
              <label className="block text-sm font-semibold text-gray-700 mb-3">
                Sort By
              </label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full px-4 py-3 border  rounded-lg  border-[#ef451c] focus:outline-none focus:ring-2 focus:ring-orange-500"
              >
                <option value="name">Name (A-Z)</option>
                <option value="price-low">Price (Low to High)</option>
                <option value="price-high">Price (High to Low)</option>
              </select>
            </div>

          </div>
        </div>

        {/* Menu Items Grid */}
        {sortedItems.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {sortedItems.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-lg shadow-md hover:shadow-lg transition overflow-hidden"
              >
                {/* Image */}
                <div className="relative h-48 overflow-hidden bg-gray-200 group">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                </div>

                {/* Content */}
                <div className="p-4">
                  <h3 className="text-lg font-semibold text-gray-800 mb-1 truncate">
                    {item.name}
                  </h3>
                  <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                    {item.description}
                  </p>

                  {/* Price and Button */}
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-2xl font-bold text-gray-800">
                      ${item.price}
                    </span>
                  </div>

                  <button
                    onClick={() => handleAddToCart(item)}
                    disabled={loadingId === item.id}
                    className={`w-full py-2 px-4 rounded-lg text-white font-semibold transition bg-[#ef451c] ${
                      loadingId === item.id
                        ? 'bg-yellow-500 cursor-not-allowed'
                        : ''
                    }`}
                  
                  >
                    {loadingId === item.id ? 'Adding...' : 'Add to Cart'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <p className="text-xl text-gray-600">No items found in this category</p>
          </div>
        )}
      </div>
    </div>
  );
}
