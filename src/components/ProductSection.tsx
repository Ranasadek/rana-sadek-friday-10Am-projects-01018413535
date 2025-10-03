'use client';

import React, { useState, useEffect, useCallback } from 'react';
import CategoryItem from '@/components/CategoryItem';
import ProductCard from '@/components/ProductCard';
import { useCartState, Product } from '@/hooks/useCartState';
// تأكدي أن هذا الملف يحتوي على الدالة isInWishlist
import { useWishlistState } from '@/hooks/useWishlistState'; 

// **1. بيانات المنتجات (Products)**
const products: Product[] = [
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

// **2. بيانات التصنيفات (Categories)**
const categories = [
    { id: 1, name: 'Music', imageUrl: '/images/music.jpeg' },
    { id: 2, name: 'Men\'s Fashion', imageUrl: '/images/Men.jpeg' },
    { id: 3, name: 'Women\'s Fashion', imageUrl: '/images/Women.jpeg' },
    { id: 4, name: 'Baby & Toys', imageUrl: '/images/Baby & Toys.png' },
    { id: 5, name: 'SuperMarket', imageUrl: '/images/SuperMarket.png' },
    { id: 6, name: 'Home', imageUrl: '/images/Home.png' },
];

interface ProductSectionProps {
    title: string;
    showCategories?: boolean; 
}

const ProductSection: React.FC<ProductSectionProps> = ({ title, showCategories = true }) => { 
    const [searchTerm, setSearchTerm] = useState('');
    const { addToCart } = useCartState();
    const { addToWishlist } = useWishlistState(); 
    
    const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);

    useEffect(() => {
        if (!searchTerm) {
            setFilteredProducts(products);
            return;
        }

        const results = products.filter(product =>
            product.name.toLowerCase().includes(searchTerm.toLowerCase())
        );
        setFilteredProducts(results);
    }, [searchTerm]);

    const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setSearchTerm(event.target.value);
    };

    const handleAddToCart = useCallback((product: Product) => {
        addToCart(product);
    }, [addToCart]);
    
    const handleAddToWishlist = useCallback((product: Product) => {
        addToWishlist(product);
    }, [addToWishlist]);

    return (
        <div style={containerStyle}>
            
            {showCategories && (
                <div style={categoriesContainerStyle}>
                    {categories.map((cat) => (
                        <CategoryItem key={cat.id} name={cat.name} imageUrl={cat.imageUrl} />
                    ))}
                </div>
            )}

            <div style={searchContainerStyle}>
                <input
                    type="text"
                    placeholder="search..."
                    style={searchInputStyle}
                    value={searchTerm}
                    onChange={handleSearchChange}
                />
            </div>

            <h2 style={{ color: 'black', margin: '1rem 0', paddingBottom: '0.5rem', borderBottom: '1px solid #eee' }}>
                {title} ({filteredProducts.length})
            </h2>
            
            <div style={productsContainerStyle}>
                {filteredProducts.map(product => (
                    <ProductCard
                        key={product.id}
                        product={product}
                        // تم حذف الخاصية `isInWishlist` من هنا
                    />
                ))}
            </div>
            
            {filteredProducts.length === 0 && searchTerm && (
                <div style={{ textAlign: 'center', padding: '50px', color: '#777', fontSize: '1.2rem' }}>
                    عذراً، لا توجد منتجات مطابقة لـ "{searchTerm}"
                </div>
            )}
        </div>
    );
};

// **الـ Styles**
const containerStyle: React.CSSProperties = {
    padding: '2rem',
    maxWidth: '1200px',
    margin: 'auto',
};

const categoriesContainerStyle: React.CSSProperties = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(100px, 1fr))',
    gap: '1rem',
    marginTop: '2rem',
    color:'black',
    overflowX: 'auto',
    paddingBottom: '10px',
};

const searchContainerStyle: React.CSSProperties = {
    marginTop: '3rem',
    marginBottom: '3rem',
    display: 'flex',
    justifyContent: 'center',
};

const searchInputStyle: React.CSSProperties = {
    width: '100%',
    maxWidth: '600px',
    padding: '0.75rem 1rem',
    borderRadius: '25px',
    border: '1px solid #ccc',
    fontSize: '1rem',
    textAlign: 'center',
    outline: 'none',
    color:'black',
    boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
};

const productsContainerStyle: React.CSSProperties = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
    gap: '2rem',
    color:'black',
};

export default ProductSection;