'use client';
import React, { useState } from 'react';
import MainNavbar from '@/components/MainNavbar';
import { useRouter } from 'next/navigation';

// ✅ Product Interface
interface Product {
  id: number;
  name: string;
  price: number;
  imageUrl?: string;
  quantity: number;
}

// ✅ CartPage Component
interface CartPageProps {
  cart: Product[];
  calculateTotal: () => number;
  handleRemove: (id: number) => void;
  handleClearCart: () => void;
  handleIncrease: (id: number) => void;
  handleDecrease: (id: number) => void;
  handleCheckout: () => void;
}

const CartPage: React.FC<CartPageProps> = ({
  cart,
  calculateTotal,
  handleRemove,
  handleClearCart,
  handleIncrease,
  handleDecrease,
  handleCheckout,
}) => {
  return (
    <div className="max-w-5xl mx-auto bg-gray-50 rounded-lg p-8 shadow-sm">

      {/* Header: Cart Shop + Check Out Button */}
      <div className="flex justify-between items-start mb-2">
        <h2 className="text-2xl font-bold">Cart Shop</h2>
        <div className="flex flex-col items-end">
          <button
            onClick={handleCheckout}
            className="bg-green-600 text-white px-6 py-2 rounded hover:bg-green-700 mb-2"
          >
            Check Out
          </button>
          {/* Total number of items تحت زرار Check Out */}
          <p className="font-semibold">
            Total number of items:{' '}
            <span className="text-green-600 font-bold">
              {cart.reduce((sum, item) => sum + item.quantity, 0)}
            </span>
          </p>
        </div>
      </div>

      {/* Total Price تحت Cart Shop */}
      <p className="font-semibold mb-6">
        Total price:{' '}
        <span className="text-green-600 font-bold">{calculateTotal()} EGP</span>
      </p>

      {/* المنتجات */}
      <div className="space-y-6">
        {cart.map((item) => (
          <div key={item.id} className="flex items-center justify-between border-b pb-4">
            <div className="flex items-center">
              <img
                src={item.imageUrl}
                alt={item.name}
                className="w-28 h-28 object-cover rounded mr-6"
              />
              <div>
                <h3 className="font-semibold">{item.name}</h3>
                <p className="text-gray-700">{item.price} EGP</p>
                <button
                  onClick={() => handleRemove(item.id)}
                  className="text-red-600 text-sm hover:underline mt-1"
                >
                  Remove
                </button>
              </div>
            </div>

            <div className="flex items-center space-x-2">
              <button
                onClick={() => handleIncrease(item.id)}
                className="border border-green-600 text-green-600 px-2 rounded hover:bg-green-50"
              >
                +
              </button>
              <span>{item.quantity}</span>
              <button
                onClick={() => handleDecrease(item.id)}
                className="border border-green-600 text-green-600 px-2 rounded hover:bg-green-50"
              >
                -
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* زرار مسح السلة */}
      {cart.length > 0 && (
        <div className="mt-8 text-center">
          <button
            onClick={handleClearCart}
            className="px-6 py-2 border border-green-600 text-green-600 rounded hover:bg-green-50"
          >
            Clear Your Cart
          </button>
        </div>
      )}
    </div>
  );
};

// ✅ Main Page
const CartRoutePage: React.FC = () => {
  const ALL_PRODUCTS: Product[] = [
    {
      id: 1,
      name: 'Woman Shawl',
      price: 149,
      imageUrl: 'https://placehold.co/150x150/png?text=Shawl',
      quantity: 1,
    },
    {
      id: 2,
      name: 'Woman Standart Fit Knitted Cardigan',
      price: 499,
      imageUrl: 'https://placehold.co/150x150/png?text=Cardigan',
      quantity: 1,
    },
  ];

  const [cart, setCart] = useState<Product[]>(ALL_PRODUCTS);
  const router = useRouter();

  const removeFromCart = (id: number) => {
    setCart((currentCart) => currentCart.filter((item) => item.id !== id));
  };

  const clearCart = () => setCart([]);

  const increaseQty = (id: number) => {
    setCart((currentCart) =>
      currentCart.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item
      )
    );
  };

  const decreaseQty = (id: number) => {
    setCart((currentCart) =>
      currentCart.map((item) =>
        item.id === id && item.quantity > 1
          ? { ...item, quantity: item.quantity - 1 } : item
      )
    );
  };

  const calculateTotal = () =>
    cart.reduce((total, item) => total + item.price * item.quantity, 0);

  const handleCheckout = () => {
    localStorage.setItem(
      'checkoutData',
      JSON.stringify({
        cart,
        total: calculateTotal(),
      })
    );
    router.push('/payment');
  };

  return (
    <div className="min-h-screen bg-white">
      <MainNavbar cartCount={cart.length} wishlistCount={0} />

      <div className="pt-28">
        <CartPage
          cart={cart}
          calculateTotal={calculateTotal}
          handleRemove={removeFromCart}
          handleClearCart={clearCart}
          handleIncrease={increaseQty}
          handleDecrease={decreaseQty}
          handleCheckout={handleCheckout}
        />
      </div>
    </div>
  );
};

export default CartRoutePage;
