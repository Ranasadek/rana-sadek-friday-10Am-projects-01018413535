'use client';

import React from 'react'; 
import Head from 'next/head';
import MainNavbar from '@/components/MainNavbar';
import { useCartState } from '@/hooks/useCartState';
import { useWishlistState } from '@/hooks/useWishlistState'; 

// **1. استيراد المكون الجديد**
import ProductSection from '@/components/ProductSection'; 

const HomePage: React.FC = () => {
    // استخراج عدد السلة وقائمة الأمنيات للـ Navbar
    const { cartCount } = useCartState();
    const { wishlistCount } = useWishlistState();
    
    return (
        <>
            <Head> 
                <title>Fresh Cart - Home</title>
            </Head>
            {/* تمرير العدادات إلى Navbar */}
            <MainNavbar cartCount={cartCount} wishlistCount={wishlistCount} />
            
            {/* **2. استخدام المكون ProductSection** */}
            {/* عند عدم تمرير showCategories، تكون قيمتها الافتراضية true (أي تعرض التصنيفات) */}
            <ProductSection title=" " />
        </>
    );
};

export default HomePage;
