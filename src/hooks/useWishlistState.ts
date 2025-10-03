'use client';

import { useState, useEffect, useCallback } from 'react';
// تعريف واجهة المنتج (يجب أن تكون موحدة)
import { Product } from './useCartState'; 

export const useWishlistState = () => {
    const [wishlist, setWishlist] = useState<Product[]>([]);

    useEffect(() => {
        if (typeof window !== 'undefined') {
            const savedWishlist = localStorage.getItem('wishlist');
            if (savedWishlist) {
                // استخدام Try/Catch لتحسين التعامل مع الأخطاء
                try {
                    setWishlist(JSON.parse(savedWishlist));
                } catch (e) {
                    console.error("Error parsing wishlist from localStorage", e);
                    setWishlist([]);
                }
            }
        }
    }, []);

    // 1. تعريف دالة التحقق من وجود المنتج
    const isInWishlist = useCallback((productId: number): boolean => {
        return wishlist.some(item => item.id === productId);
    }, [wishlist]);


    const addToWishlist = (product: Product) => {
        // استخدام الدالة isInWishlist التي تم تعريفها حديثًا
        if (!isInWishlist(product.id)) {
            const updatedWishlist = [...wishlist, product];
            setWishlist(updatedWishlist);
            if (typeof window !== 'undefined') {
                localStorage.setItem('wishlist', JSON.stringify(updatedWishlist));
            }
        }
    };

    const removeFromWishlist = (productId: number) => {
        const updatedWishlist = wishlist.filter(item => item.id !== productId);
        setWishlist(updatedWishlist);
        if (typeof window !== 'undefined') {
            localStorage.setItem('wishlist', JSON.stringify(updatedWishlist));
        }
    };

    // 2. إرجاع الدالة isInWishlist لكي تكون متاحة للمكونات الأخرى
    return {
        wishlist,
        addToWishlist,
        removeFromWishlist,
        isInWishlist, // تم إضافة الدالة هنا
    };
};
