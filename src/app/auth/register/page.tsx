'use client';

import React, { useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import axios from 'axios';

const RegisterPage: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    rePassword: '',
    phone: '',
  });

  const [errors, setErrors] = useState({
    email: '',
    rePassword: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const validate = () => {
    let isValid = true;
    const newErrors = { email: '', rePassword: '' };

    // Email validation
    if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email address is invalid.';
      isValid = false;
    }

    // Password matching validation
    if (formData.password !== formData.rePassword) {
      newErrors.rePassword = 'Passwords do not match.';
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (validate()) {
      try {
        const response = await axios.post(
          'https://ecommerce.routemisr.com/api/v1/auth/signup',
          formData
        );

        if (response.data.message === 'success') {
          alert('Registration successful!');
          // من هنا ممكن تعملي توجيه لصفحة تسجيل الدخول
          // useRouter().push('/auth/login');
        }
      } catch (error) {
        console.log(error);
        if (axios.isAxiosError(error) && error.response) {
          alert(error.response.data.message);
        } else {
          alert('An error occurred. Please try again.');
        }
      }
    }
  };

  return (
    <>
      <Head>
        <title>Fresh Cart - Register</title>
      </Head>

      {/* خلفية الصفحة */}
      <div style={pageContainerStyle}>
        {/* البوكس الخاص بالفورم */}
        <div style={cardStyle}>
          <h1 style={titleStyle}>Register Now</h1>

          <form onSubmit={handleSubmit} style={formStyle}>
            {/* Name */}
            <div>
              <label htmlFor="name" style={labelStyle}>Name :</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                style={inputStyle}
                placeholder="Enter your full name"
              />
            </div>

            {/* Email */}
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
              {errors.email && <p style={errorTextStyle}>{errors.email}</p>}
            </div>

            {/* Password */}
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

            {/* Re-Password */}
            <div>
              <label htmlFor="rePassword" style={labelStyle}>Re-password :</label>
              <input
                type="password"
                id="rePassword"
                name="rePassword"
                value={formData.rePassword}
                onChange={handleChange}
                required
                style={inputStyle}
                placeholder="Re-enter your password"
              />
              {errors.rePassword && <p style={errorTextStyle}>{errors.rePassword}</p>}
            </div>

            {/* Phone */}
            <div>
              <label htmlFor="phone" style={labelStyle}>Phone :</label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                required
                style={inputStyle}
                placeholder="Enter your phone number"
              />
            </div>

            {/* زر التسجيل */}
            <button type="submit" style={buttonStyle}>
              Register Now
            </button>

            {/* رابط تسجيل الدخول */}
            <p style={footerTextStyle}>
              Already have an account?{' '}
              <Link href="/auth/login" style={linkStyle}>
                Login here
              </Link>
            </p>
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
 marginTop: '30px' ,
};

const titleStyle: React.CSSProperties = {
  marginBottom: '1.5rem',
  fontSize: '1.8rem',
  fontWeight: 'bold',
  color: '#28a745',
  textAlign: 'center',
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

const footerTextStyle: React.CSSProperties = {
  marginTop: '1rem',
  textAlign: 'center',
};

const linkStyle: React.CSSProperties = {
  color: '#28a745',
  textDecoration: 'none',
  fontWeight: '500',
};

const errorTextStyle: React.CSSProperties = {
  color: 'red',
  fontSize: '0.8rem',
  marginTop: '0.25rem',
};

export default RegisterPage;