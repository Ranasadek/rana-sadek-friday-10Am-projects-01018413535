'use client';

import React from 'react';
import Link from 'next/link';
import { FaCartShopping } from 'react-icons/fa6'; // استيراد الأيقونة

const Navbar: React.FC = () => {
  return (
    <nav style={navStyle}>
      <div style={logoContainerStyle}>
      
        <FaCartShopping style={cartIconStyle} />
        <h1 style={logoTextStyle}>fresh cart</h1>
      </div>
      
      <ul style={linkListStyle}>
        <li>
          <Link href="/auth/register" style={linkStyle}>
            register
          </Link>
        </li>
        <li>
          <Link href="/auth/login" style={linkStyle}>
            log in
          </Link>
        </li>
      </ul>
    </nav>
  );
};

const navStyle: React.CSSProperties = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  padding: '1rem 2rem',
  backgroundColor: 'rgb(248 249 250)',
  boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
  borderBottom: '1px solid #ccc',
  color: '#444',
};

const logoContainerStyle: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  gap: '0.5rem', // مسافة بين النص والأيقونة
};

const logoTextStyle: React.CSSProperties = {
  fontSize: '1.5rem',
  fontWeight: 'bold',
  color: '#000', // لون النص أسود
  margin: 0,
};

const cartIconStyle: React.CSSProperties = {
  color: '#28a745', // لون الأيقونة أخضر
  fontSize: '1.5rem',
  cursor: 'pointer',
};

const linkListStyle: React.CSSProperties = {
  listStyle: 'none',
  display: 'flex',
  gap: '1rem',
  margin: 0,
  padding: 0,
};

const linkStyle: React.CSSProperties = {
  color: '#444',
  textDecoration: 'none',
  fontSize: '1rem',
  fontWeight: '600',
};

export default Navbar;