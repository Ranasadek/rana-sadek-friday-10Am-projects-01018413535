'use client';

import React from 'react';
import MainNavbar from '@/components/MainNavbar';
// استيراد المكون الجديد للتصميم الشبكي (CategoryPageItem)
import CategoryPageItem from '@/components/CategoryPageItem'; 
// قد تحتاجين إلى تعديل مسار الـ hooks إذا كانت في مكان مختلف
import { useCartState } from '@/hooks/useCartState';
import { useWishlistState } from '@/hooks/useWishlistState';

// تعريف واجهة القسم 
interface Category {
    id: number;
    name: string;
    imgUrl: string; 
}

// بيانات وهمية للأقسام - يمكنك استبدال هذه ببياناتك الفعلية
const categories: Category[] = [
    { id: 1, name: 'Music Instruments', imgUrl: '/images/music.jpeg' },
    { id: 2, name: "Men's Fashion", imgUrl: '/images/Men.jpeg' },
    { id: 3, name: "Women's Fashion", imgUrl: '/images/Women.jpeg' },
    { id: 4, name: "Baby Care", imgUrl:  '/images/Baby & Toys.png' },
    { id: 5, name: "Supermarket Essentials", imgUrl: '/images/SuperMarket.png' },
    { id: 6, name: "Home Appliances", imgUrl: '/images/Home.png' },
];

const CategoriesPage: React.FC = () => {
    // استخلاص عدد السلة وقائمة الأمنيات للـ Navbar
    const { cartCount } = useCartState();
    const { wishlistCount } = useWishlistState();

    return (
        <div style={mainContainerStyle}>
            {/* شريط التنقل الرئيسي */}
            <MainNavbar cartCount={cartCount} wishlistCount={wishlistCount} />
            
            {/* حاوية المحتوى (تأخذ المسافة اللازمة أسفل الـ Navbar) */}
            <div style={contentSpacerStyle}> 
                
                
                {/* الشبكة (Grid Layout) لعرض البطاقات باستخدام المكون المخصص */}
                <div style={categoriesGridStyle}>
                    {categories.map(category => (
                        <CategoryPageItem key={category.id} category={category} />
                    ))}
                </div>
            </div>
        </div>
    );
};

// **الـ Styles الخاصة بالصفحة**

const mainContainerStyle: React.CSSProperties = {
    minHeight: '100vh',
    backgroundColor: '#f8f9fa', 
};

const contentSpacerStyle: React.CSSProperties = {
    padding: '1.5rem',
    maxWidth: '1200px', 
    margin: 'auto',
    marginTop: '5rem', // مسافة للـ Navbar الثابت
};

const headingStyle: React.CSSProperties = {
    fontSize: '2.5rem',
    fontWeight: '700',
    color: '#28a745', 
    marginBottom: '2rem',
    textAlign: 'center',
    paddingBottom: '0.5rem',
    borderBottom: '2px solid #ccc',
};

const categoriesGridStyle: React.CSSProperties = {
    display: 'grid',
    // تخطيط شبكي متجاوب بثلاثة أعمدة على الأقل
    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
    gap: '2rem', 
};


export default CategoriesPage;
