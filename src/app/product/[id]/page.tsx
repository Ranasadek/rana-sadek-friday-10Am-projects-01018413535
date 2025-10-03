// 1. مكون خادم Next.js لجلب البيانات قبل العرض
import React from 'react';
// 2. 🚨🚨 تم تصحيح مسار الاستيراد هنا 🚨🚨
// إذا كان المكون ProductDetailsWrapper في مجلد 'components'
import ProductDetailsWrapper from '@/components/ProductDetailsWrapper';

// 3. استيراد واجهة Product من الـ Hook لتوحيد هيكل بيانات المنتج
import { Product } from '@/hooks/useCartState';

// ----------------------------------------------------
// قائمة المنتجات - تم تحديث روابط imgUrl لضمان ظهور الصور
// ----------------------------------------------------
const ALL_PRODUCTS: (Product & {
    material: string;
    color: string;
    department: string;
})[] = [
    // تم استبدال المسارات المحلية بمسارات Placeholder صالحة
    
        { id: 1, name: 'Woman Shawl', price: '250', rating: 4.8, imageUrl: '/images/productCard/item1.jpeg' },
        { id: 2, name: 'Woman Shawl', price: '300', rating: 4.5, imageUrl: '/images/productCard/item2.jpeg' },
        { id: 3, name: 'Woman Shawl', price: '450', rating: 4.9, imageUrl: '/images/productCard/item3.jpeg' },
        { id: 4, name: 'Woman Shawl', price: '450', rating: 4.9, imageUrl: '/images/productCard/item4.jpeg' }, 
        { id: 5, name: 'Woman Shawl', price: '300', rating: 4.5, imageUrl: '/images/productCard/item5.jpeg' },
        { id: 6, name: 'Woman Bordeaux', price: '450', rating: 4.9, imageUrl: '/images/productCard/item6.jpeg' },
        { id: 7, name: 'Woman Brown', price: '450', rating: 4.9, imageUrl: '/images/productCard/item7.jpeg' },
        { id: 8, name: 'Woman Standart ', price: '250', rating: 4.8, imageUrl: '/images/productCard/item8.jpeg' },
        { id: 9, name: 'Relaxed Fit', price: '300', rating: 4.5, imageUrl: '/images/productCard/item9.jpeg' },
        { id: 10, name: 'Woman Socks', price: '450', rating: 4.9, imageUrl: '/images/productCard/item10.jpeg' },
        { id: 11, name: 'Woman Karma', price: '450', rating: 4.9, imageUrl: '/images/productCard/item11.jpeg' },
        { id: 12, name: 'Logo T-Shirt Green', price: '250', rating: 4.8, imageUrl: '/images/productCard/item12.jpeg' },
        { id: 13, name: 'Orca Leather', price: '300', rating: 4.5, imageUrl: '/images/productCard/item13.jpeg' },
        { id: 14, name: 'Softride Enzo', price: '450', rating: 4.9, imageUrl: '/images/productCard/item14.jpeg' },
        { id: 15, name: 'ESS Big ', price: '450', rating: 4.9, imageUrl: '/images/productCard/item15.jpeg' },
        { id: 16, name: 'Sportswear Club', price: '250', rating: 4.8, imageUrl: '/images/productCard/item16.jpeg' },
        { id: 17, name: 'PS5 DualSense', price: '300', rating: 4.5, imageUrl: '/images/productCard/item17.jpeg' },
        { id: 18, name: 'Galaxy Buds', price: '450', rating: 4.9, imageUrl: '/images/productCard/item18.jpeg' },
        { id: 19, name: 'WH-CH510 Wireless', price: '450', rating: 4.9, imageUrl: '/images/productCard/item19.jpeg' },
        { id: 20, name: 'Victus 16-D1016Ne', price: '450', rating: 4.9, imageUrl: '/images/productCard/item20.jpeg' },
    ];
interface ProductPageProps {
    // يحتوي على معرف المنتج كجزء من مسار URL: /product/[id]
    params: {
        id: string; 
    };
}

const ProductPage = ({ params }: ProductPageProps) => {
    
    // 4. استخراج ID المنتج من params وتجنب مشكلة الـ Array/String
    const productIdString = Array.isArray(params.id) ? params.id[0] : params.id;
    
    // 5. تحويل الـ ID إلى رقم صحيح
    const productId = parseInt(productIdString);
    
    // 6. التحقق من أن ID رقمي صحيح، وإلا نستخدم 0 أو أي قيمة افتراضية مناسبة
    const validProductId = !isNaN(productId) ? productId : 0; 

    // 7. البحث عن المنتج في قائمة المنتجات الكلية
    const product = ALL_PRODUCTS.find(p => p.id === validProductId);

    // 8. تمرير المنتج إلى المكوّن العميل (Wrapper)
    return (
        <ProductDetailsWrapper 
            product={product as Product} 
            productIdString={productIdString} // تمرير الـ ID كنص لاستخدامه في رسالة 404
        />
    );
};

export default ProductPage;
