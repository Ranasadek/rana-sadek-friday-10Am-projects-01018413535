'use client';

import React from 'react';
import Link from 'next/link';
import { useRouter, usePathname } from 'next/navigation';

interface MainNavbarProps {
  cartCount: number;
  wishlistCount: number;
}

const MainNavbar: React.FC<MainNavbarProps> = ({ cartCount, wishlistCount }) => {
  const router = useRouter();
  const pathname = usePathname();

  const handleLogout = () => {
    // مسح التوكن
    // localStorage.removeItem('userToken'); 
    router.push('/auth/login');
  };

  return (
    <nav style={navStyle}>
      {/* اللوجو */}
      <div style={logoContainerStyle}>
        {/* أيقونة قبل النص - أخضر */}
        <i className="fa-solid fa-cart-shopping" style={logoIconGreenStyle}></i>
        <h1 style={logoTextStyle}>fresh cart</h1>
      </div>

      {/* روابط الناف */}
      <ul style={linkListStyle}>
        <li style={{ position: 'relative' }}>
          <Link
            href="/home"
            style={{
              ...linkStyle,
              color: pathname === '/home' ? '#000' : '#6d6c6c94',
            }}
          >
            Home
          </Link>
        </li>

        <li style={{ position: 'relative' }}>
          <Link
            href="/products"
            style={{
              ...linkStyle,
              color: pathname === '/products' ? '#000' : '#6d6c6c94',
            }}
          >
            Products
          </Link>
        </li>

        <li style={{ position: 'relative' }}>
          <Link
            href="/categories"
            style={{
              ...linkStyle,
              color: pathname === '/categories' ? '#000' : '#6d6c6c94',
            }}
          >
            Categories
          </Link>
        </li>

        {/* Wish List مع العداد */}
        <li style={{ position: 'relative' }}>
          <Link
            href="/wishlist"
            style={{
              ...linkStyle,
              color: pathname === '/wishlist' ? '#000' : '#6d6c6c94',
            }}
          >
            Wish List
          </Link>
          {wishlistCount > 0 && <span style={countBadgeStyle}>{wishlistCount}</span>}
        </li>

        {/* Cart مع العداد */}
        <li style={{ position: 'relative' }}>
          <Link
            href="/cart"
            style={{
              ...linkStyle,
              color: pathname === '/cart' ? '#000' : '#6d6c6c94',
            }}
          >
            Cart
          </Link>
          {cartCount > 0 && <span style={countBadgeStyle}>{cartCount}</span>}
        </li>

        <li style={{ position: 'relative' }}>
          <Link
            href="/brands"
            style={{
              ...linkStyle,
              color: pathname === '/brands' ? '#000' : '#6d6c6c94',
            }}
          >
            Brands
          </Link>
        </li>
      </ul>

      {/* أيقونة Cart + زر تسجيل الخروج */}
      <div style={iconsContainerStyle}>
        <div style={{ position: 'relative' }}>
          <Link href="/cart">
            <i className="fa-solid fa-cart-shopping" style={logoutIconStyle}></i>
            {cartCount > 0 && <span style={countBadgeStyle}>{cartCount}</span>}
          </Link>
        </div>
        <button onClick={handleLogout} style={buttonStyle}>
          log out
        </button>
      </div>
    </nav>
  );
};

/* ======= STYLES ======= */
const navStyle: React.CSSProperties = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  padding: '1rem 2rem',
  backgroundColor: '#fff',
  boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
  borderBottom: '1px solid #ccc',
  position: 'fixed',
  top: 0,
  width: '100%',
  zIndex: 1000,
};

const logoContainerStyle: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  gap: '0.5rem',
};

/* أيقونة اللوجو - اللون أخضر */
const logoIconGreenStyle: React.CSSProperties = {
  fontSize: '1.6rem',
  color: '#28a745',
};

const logoTextStyle: React.CSSProperties = {
  fontSize: '1.5rem',
  fontWeight: 'bold',
  color: '#000',
  margin: 0,
};

const linkListStyle: React.CSSProperties = {
  listStyle: 'none',
  display: 'flex',
  gap: '1.5rem',
  margin: 0,
  padding: 0,
  marginRight: '20%',
};

const linkStyle: React.CSSProperties = {
  textDecoration: 'none',
  fontSize: '1rem',
  fontWeight: '600',
  transition: 'color 0.3s ease',
  position: 'relative',
};

const countBadgeStyle: React.CSSProperties = {
  position: 'absolute',
  top: '-10px',
  right: '-15px',
  backgroundColor: '#28a745', // اللون الأخضر
  color: '#fff',
  borderRadius: '50%',
  padding: '2px 6px',
  fontSize: '0.75rem',
  fontWeight: 'bold',
  minWidth: '20px',
  height: '20px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  lineHeight: '1',
};

const iconsContainerStyle: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  gap: '1rem',
};

/* أيقونة Cart عند اللوج أوت */
const logoutIconStyle: React.CSSProperties = {
  fontSize: '1.6rem',
  color: '#000',
};

const buttonStyle: React.CSSProperties = {
  padding: '0.5rem 1rem',
  backgroundColor: 'transparent',
  color: '#000',
  border: '1px solid #000',
  borderRadius: '4px',
  fontSize: '1rem',
  cursor: 'pointer',
  fontWeight: '600',
};

export default MainNavbar;