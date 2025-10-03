'use client'; 
// 1. **ملاحظة مهمة:** هذا السطر يخبر Next.js أن المكوّن يستخدم الـ Hooks ويجب تشغيله في متصفح العميل.

import React from 'react';
// 🚨🚨 تم تحديث مسارات الاستيراد لضمان الثبات 🚨🚨
// يفترض أن MainNavbar و ProductDetails موجودان مباشرة داخل مجلد components
import MainNavbar from '@/components/MainNavbar'; 
import ProductDetails from '@/components/ProductDetails';
// استيراد الـ Hooks
import { useCartState, Product } from '@/hooks/useCartState';
import { useWishlistState } from '@/hooks/useWishlistState';

// تعريف الخصائص التي سيتم تمريرها لهذا المكوّن من صفحة page.tsx (مكون الخادم)
interface ProductDetailsWrapperProps {
    // يستقبل المنتج كبيانات جاهزة (تم جلبها في الخادم)
    product: Product | undefined | null; // يجب أن نسمح بـ undefined/null لاستخدامها في منطق 404
    // يستخدم فقط لعرضه في رسالة خطأ 404
    productIdString: string; 
}

const ProductDetailsWrapper: React.FC<ProductDetailsWrapperProps> = ({ product, productIdString }) => {
    
    // 2. استخدام الـ Hooks
    const { cartCount, addToCart } = useCartState();
    const { wishlist, addToWishlist, removeFromWishlist } = useWishlistState();
    
    // 3. التحقق من حالة قائمة الأمنيات للمنتج الحالي
    // نستخدم علامة الاستفهام (?) للتأكد من أن product موجود قبل محاولة الوصول إلى .id
    const isCurrentlyInWishlist = wishlist.some(item => item.id === product?.id);

    // 4. منطق معالجة 404: إذا لم يكن هناك منتج، نعرض رسالة خطأ
    if (!product) {
        return (
            <>
                {/* تأكدنا من أن MainNavbar يستخدم المسار المطلق الآن */}
                <MainNavbar cartCount={cartCount} wishlistCount={wishlist.length} />
                <div style={notFoundStyle}>
                    <h1 className="text-4xl font-bold mb-4" style={{color: '#dc3545'}}>خطأ 404</h1>
                    <p className="text-xl">عذراً، المنتج ذو المعرّف "{productIdString}" لم يتم العثور عليه.</p>
                </div>
            </>
        );
    }

    // 5. عرض المكونات النهائية إذا تم العثور على المنتج
    return (
        <div>
            {/* تمرير عدادات السلة وقائمة الأمنيات إلى شريط التنقل */}
            <MainNavbar 
                cartCount={cartCount} 
                wishlistCount={wishlist.length} 
            /> 

            {/* تمرير بيانات المنتج ودوال التعامل مع الحالة إلى ProductDetails */}
            <ProductDetails
                product={product} 
                onAddToCart={addToCart}
                
                // دالة التبديل الذكية لقائمة الأمنيات
                onAddToWishlist={
                    (p) => {
                        if (isCurrentlyInWishlist) {
                            // ProductDetails تتوقع تمرير كائن المنتج p
                            // بما أن removeFromWishlist يتوقع الـ ID فقط:
                            removeFromWishlist(p.id); 
                        } else {
                            addToWishlist(p); // إذا لم يكن موجودًا، نضيفه
                        }
                    }
                }
                isInWishlist={isCurrentlyInWishlist} // تمرير الحالة الحالية (ممتلئ أم فارغ)
            />
        </div>
    );
};

// تنسيق CSS بسيط لصفحة 404
const notFoundStyle: React.CSSProperties = {
    textAlign: 'center',
    padding: '5rem',
    marginTop: '6rem',
    color: '#333',
    backgroundColor: '#fff',
    borderRadius: '12px',
    margin: '6rem auto',
    maxWidth: '600px',
    boxShadow: '0 4px 15px rgba(0,0,0,0.1)'
};

export default ProductDetailsWrapper;
