import React, { useCallback } from 'react';

// ----------------------------------------------------
// 💡 تعريف الأنواع في نفس هذا الملف أيضاً (لتجنب الاعتماد على ملف خارجي)
// ----------------------------------------------------
interface ProductBase {
    id: number;
    name: string;
    price: string | number; 
    imageUrl?: string;
    material?: string;
    color?: string;
    department?: string;
    rating?: number;
}

interface CartItem extends ProductBase {
    quantity: number;
}

// ----------------------------------------------------
// خصائص المكون
// ----------------------------------------------------
interface CartPageProps {
    cart: CartItem[];
    calculateTotal: () => number;
    totalItemCount: number;
    handleRemove: (id: number) => void;
    handleUpdateQuantity: (id: number, newQuantity: number) => void;
    handleClearCart: () => void;
}

// ----------------------------------------------------
// دالة مساعدة لتحويل السعر إلى رقم (مكررة هنا للضرورة)
// ----------------------------------------------------
const getNumericPrice = (price: string | number): number => {
    if (typeof price === 'number') return price;
    const priceString = String(price).replace(/[^0-9.]/g, ''); 
    return parseFloat(priceString) || 0;
};

// ----------------------------------------------------
// CartPage Component
// ----------------------------------------------------
const CartPage: React.FC<CartPageProps> = ({ 
    cart, 
    calculateTotal, 
    totalItemCount, 
    handleRemove, 
    handleUpdateQuantity, 
    handleClearCart 
}) => {
    
    return (
        <div className="max-w-4xl mx-auto p-4 md:p-8 bg-white shadow-xl rounded-xl" dir="ltr">
            
            {/* Header / Summary Section */}
            <div className="flex justify-between items-center mb-6 border-b pb-4">
                <h1 className="text-2xl font-bold text-gray-800">Cart Shop</h1>
                <button className="bg-blue-600 text-white font-semibold px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
                    check out
                </button>
            </div>

            <div className="flex justify-between items-center text-lg mb-8 p-3 bg-gray-50 rounded-lg">
                {/* استدعاء الدالة الممررة من page.tsx */}
                <span className="font-bold text-gray-700">total price: <span className="text-red-600">{calculateTotal().toFixed(0)}</span></span>
                <span className="font-bold text-gray-700">total number of items: <span className="text-green-600">{totalItemCount}</span></span>
            </div>

            
            {cart.length === 0 ? (
                <div className="text-center py-10 text-gray-500 text-xl border border-dashed rounded-lg">
                    Your cart is empty. Start shopping now!
                </div>
            ) : (
                <>
                    {/* قائمة المنتجات */}
                    <div className="space-y-4">
                        {cart.map((item) => {
                            // استخدام الدالة المساعدة لحل مشكلة product.price.toFixed
                            const priceValue = getNumericPrice(item.price);
                            
                            return (
                            <div key={item.id} className="flex items-center border rounded-xl p-4 transition-shadow hover:shadow-lg bg-white">
                                <img 
                                    src={item.imageUrl || "https://placehold.co/80x80/f0f4f8/333?text=Prod"} 
                                    alt={item.name} 
                                    className="w-20 h-20 object-cover rounded-md mr-4 shadow-sm"
                                />
                                <div className="flex-grow flex flex-col justify-center">
                                    <h2 className="text-lg font-semibold text-gray-900">{item.name}</h2>
                                    <p className="text-gray-600 font-bold mt-1">{priceValue.toFixed(0)} EGP</p>
                                    <button
                                        onClick={() => handleRemove(item.id)}
                                        className="text-red-500 text-sm w-fit mt-1 hover:underline"
                                    >
                                        Remove
                                    </button>
                                </div>
                                
                                {/* Quantity Controls */}
                                <div className="flex items-center space-x-0 border border-green-400 rounded-lg overflow-hidden ml-4">
                                    <span className="px-3 font-bold text-gray-800 text-lg border-r border-green-400">
                                        {item.quantity}
                                    </span>
                                    <div className="flex flex-col">
                                        <button
                                            onClick={() => handleUpdateQuantity(item.id, item.quantity + 1)}
                                            className="px-2 py-0.5 bg-green-500 text-white hover:bg-green-600 transition-colors text-sm font-bold"
                                        >
                                            +
                                        </button>
                                        <button
                                            onClick={() => handleUpdateQuantity(item.id, item.quantity - 1)}
                                            disabled={item.quantity <= 1}
                                            className="px-2 py-0.5 bg-green-500 text-white hover:bg-green-600 transition-colors text-sm font-bold disabled:bg-gray-400"
                                        >
                                            -
                                        </button>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                    </div>
                </>
            )}
        </div>
    );
}

export default CartPage;