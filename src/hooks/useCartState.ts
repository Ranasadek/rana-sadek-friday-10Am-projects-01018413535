'use client';

import { useState, useEffect, useCallback, useMemo } from 'react';

// تم تعديل الواجهة: price يجب أن يكون number لضمان عمليات جمع صحيحة
export interface Product { 
    id: number;
    name: string;
    price: number; 
    rating: number;
    imgUrl: string; // تم تغييرها من imageUrl إلى imgUrl لتتناسب مع الكود المرسل
    quantity: number; // يجب إضافة الكمية لأنها جزء من حالة السلة
}

// تعريف الواجهة للعناصر المخزنة في السلة (محتوية على الكمية)
export interface CartItem extends Product {
    quantity: number;
}


export const useCartState = () => {
    // حالة السلة تستخدم CartItem لتحتوي على الكمية
    const [cart, setCart] = useState<CartItem[]>([]);

    // 1. استعادة البيانات من localStorage عند التحميل
    useEffect(() => {
        if (typeof window !== 'undefined') {
            try {
                const savedCart = localStorage.getItem('cart');
                if (savedCart) {
                    // التأكد من أن جميع العناصر تحتوي على خاصية quantity
                    const parsedCart: CartItem[] = JSON.parse(savedCart).map((item: any) => ({
                        ...item,
                        // ضمان أن الكمية رقم وأن السعر رقم
                        quantity: typeof item.quantity === 'number' ? item.quantity : 1,
                        price: typeof item.price === 'string' ? parseFloat(item.price) : item.price,
                    }));
                    setCart(parsedCart);
                }
            } catch (e) {
                console.error("Failed to load cart from localStorage", e);
                // في حالة فشل التحميل، نبدأ بسلة فارغة
                setCart([]);
            }
        }
    }, []);

    // 2. تحديث localStorage عند تغيير السلة (دالة مساعدة)
    const saveCart = useCallback((currentCart: CartItem[]) => {
        setCart(currentCart);
        if (typeof window !== 'undefined') {
            localStorage.setItem('cart', JSON.stringify(currentCart));
        }
    }, []);


    // 3. إضافة منتج إلى السلة
    const addToCart = useCallback((product: Product) => {
        setCart(currentCart => {
            const existingItem = currentCart.find(item => item.id === product.id);
            let updatedCart: CartItem[];

            if (existingItem) {
                // إذا كان المنتج موجودًا، قم بزيادة الكمية
                updatedCart = currentCart.map(item =>
                    item.id === product.id
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                );
            } else {
                // إذا لم يكن موجودًا، قم بإضافته بكمية 1 (مع التأكد من أن السعر رقم)
                const newItem: CartItem = {
                    ...product,
                    price: typeof product.price === 'string' ? parseFloat(product.price) : product.price,
                    quantity: 1
                };
                updatedCart = [...currentCart, newItem];
            }

            saveCart(updatedCart);
            return updatedCart;
        });
    }, [saveCart]);


    // 4. إزالة منتج بالكامل من السلة
    const removeFromCart = useCallback((productId: number) => {
        const updatedCart = cart.filter(item => item.id !== productId);
        saveCart(updatedCart);
    }, [cart, saveCart]);


    // 5. تحديث كمية منتج معين (تمت إضافتها لإصلاح أزرار +/-)
    const updateQuantity = useCallback((productId: number, newQuantity: number) => {
        setCart(currentCart => {
            if (newQuantity <= 0) {
                // إذا كانت الكمية الجديدة أقل من أو تساوي صفر، نقوم بإزالة المنتج
                const updatedCart = currentCart.filter(item => item.id !== productId);
                saveCart(updatedCart);
                return updatedCart;
            }

            // تحديث الكمية
            const updatedCart = currentCart.map(item =>
                item.id === productId
                    ? { ...item, quantity: newQuantity }
                    : item
            );

            saveCart(updatedCart);
            return updatedCart;
        });
    }, [saveCart]);


    // 6. مسح السلة
    const clearCart = useCallback(() => {
        saveCart([]);
    }, [saveCart]);

    // حساب إجمالي عدد العناصر في السلة
    const cartCount = useMemo(() => {
        return cart.reduce((total, item) => total + item.quantity, 0);
    }, [cart]);

    return {
        cart,
        // تغيير cart.length إلى cartCount الذي يحسب مجموع الكميات
        cartCount: cartCount,
        addToCart,
        removeFromCart,
        updateQuantity, // تم إضافتها
        clearCart,
    };
};
