'use client';

import React from 'react';
import Head from 'next/head';
import MainNavbar from '@/components/MainNavbar';
import { useCartState } from '@/hooks/useCartState';
import { useWishlistState } from '@/hooks/useWishlistState';
// **1. استيراد المكون الذي يحمل منطق المنتجات**
import ProductSection from '@/components/ProductSection'; 

const ProductsPage: React.FC = () => {
    // استخراج عدد السلة وقائمة الأمنيات للـ Navbar
    const { cartCount } = useCartState();
    const { wishlistCount } = useWishlistState();

    return (
        <>
            <Head>
                <title>Fresh Cart - All Products</title>
            </Head>
            {/* تمرير العدادات إلى Navbar */}
            <MainNavbar cartCount={cartCount} wishlistCount={wishlistCount} />
            
            {/* **2. استخدام المكون ProductSection مع إخفاء التصنيفات** */}
            <ProductSection 
                title="" 
                showCategories={false} // هذا السطر هو الذي يخفي التصنيفات
            />
        </>
    );
};

export default ProductsPage;
