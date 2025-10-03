'use client';

import React, { useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import axios from 'axios';
import { useRouter } from 'next/navigation';

const LoginPage: React.FC = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });

  const router = useRouter();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      const response = await axios.post(
        'https://ecommerce.routemisr.com/api/v1/auth/signin',
        formData
      );

      if (response.data.message === 'success') {
        // حفظ التوكن في localStorage
        localStorage.setItem('userToken', response.data.token);
        router.push('/home');
      }
    } catch (error) {
      if (axios.isAxiosError(error) && error.response) {
        alert(error.response.data.message);
      } else {
        alert('An error occurred. Please try again.');
      }
    }
  };

  return (
    <>
      <Head>
        <title>Fresh Cart - Login</title>
      </Head>

      {/* خلفية الصفحة */}
      <div style={pageContainerStyle}>
        {/* البوكس الخاص بالفورم */}
        <div style={cardStyle}>
          <h1 style={titleStyle}>Login Now</h1>
          <form onSubmit={handleSubmit} style={formStyle}>
            <div>
              <label htmlFor="email" style={labelStyle}>Email :</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                style={inputStyle}
                placeholder="Enter your email"
              />
            </div>

            <div>
              <label htmlFor="password" style={labelStyle}>Password :</label>
              <input
                type="password"
                id="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                required
                style={inputStyle}
                placeholder="Enter your password"
              />
            </div>

            <p style={forgetTextStyle}>
              <Link href="/auth/forget-password" style={forgetLinkStyle}>
                Forget your password?
              </Link>
            </p>

            <button type="submit" style={buttonStyle}>
              Login Now
            </button>
          </form>
        </div>
      </div>
    </>
  );
};

/* ======= STYLES ======= */
const pageContainerStyle: React.CSSProperties = {
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  height: '100vh',
  backgroundColor: '#f8f9fa',
  padding: '1rem',
};

const cardStyle: React.CSSProperties = {
  backgroundColor: '#fff',
  padding: '2rem',
  borderRadius: '12px',
  boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
  maxWidth: '400px',
  width: '100%',
  textAlign: 'center',
};

const titleStyle: React.CSSProperties = {
  marginBottom: '1.5rem',
  fontSize: '1.8rem',
  fontWeight: 'bold',
  color: '#28a745',
  textTransform: 'capitalize',
};

const formStyle: React.CSSProperties = {
  display: 'grid',
  gap: '1rem',
};

const labelStyle: React.CSSProperties = {
  display: 'block',
  marginBottom: '0.5rem',
  fontWeight: '600',
  textAlign: 'left',
};

const inputStyle: React.CSSProperties = {
  width: '100%',
  padding: '0.75rem',
  fontSize: '1rem',
  borderRadius: '8px',
  border: '1px solid #ddd',
  outline: 'none',
};

const buttonStyle: React.CSSProperties = {
  padding: '0.75rem 1.5rem',
  backgroundColor: '#28a745',
  color: 'white',
  border: 'none',
  borderRadius: '8px',
  fontSize: '1rem',
  cursor: 'pointer',
  fontWeight: 'bold',
  transition: 'background-color 0.3s ease',
};

const forgetTextStyle: React.CSSProperties = {
  textAlign: 'right',
  marginTop: '0.5rem',
  marginBottom: '1rem',
};

const forgetLinkStyle: React.CSSProperties = {
  color: '#28a745',
  textDecoration: 'none',
  fontSize: '0.9rem',
};

export default LoginPage;