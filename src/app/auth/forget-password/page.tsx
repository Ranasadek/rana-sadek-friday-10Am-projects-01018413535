'use client';

import React, { useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import axios from 'axios';
import { redirect } from 'next/navigation';

const ForgetPasswordPage: React.FC = () => {
  const [email, setEmail] = useState('');
  const [resetCode, setResetCode] = useState('');
  const [isCodeSent, setIsCodeSent] = useState(false);
  // تم حذف const router = useRouter();

  const handleEmailSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      const response = await axios.post(
        'https://ecommerce.routemisr.com/api/v1/auth/forgotPasswords',
        { email }
      );

      if (response.data.statusMsg === 'success') {
        alert('Verification code sent to your email.');
        setIsCodeSent(true);
      }
    } catch (error) {
      if (axios.isAxiosError(error) && error.response) {
        alert(error.response.data.message);
      } else {
        alert('An error occurred. Please try again.');
      }
    }
  };

  const handleVerifySubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      const response = await axios.post(
        'https://ecommerce.routemisr.com/api/v1/auth/verifyResetCode',
        { resetCode }
      );

      if (response.data.status === 'success') {
        // alert('Verification successful! You can now reset your password.');
        redirect('/auth/reset-password');
      }
    } catch (error) {
      if (axios.isAxiosError(error) && error.response) {
        alert(error.response.data.message);
      } else {
        alert('An error occurred. Please try again.');
      }
    }
  };

  const inputStyle: React.CSSProperties = {
    width: '100%',
    padding: '0.5rem',
    fontSize: '1rem',
    borderRadius: '4px',
    border: '1px solid #ccc',
    backgroundColor: '#222',
    color: '#fff',
  };

  const buttonStyle: React.CSSProperties = {
    padding: '0.75rem 1.5rem',
    backgroundColor: '#28a745',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    fontSize: '1rem',
    cursor: 'pointer',
    textAlign: 'center',
  };

  return (
    <>
      <Head>
        <title>Fresh Cart - Forget Password</title>
      </Head>
      <div style={{ padding: '2rem', maxWidth: '500px', margin: 'auto', color: '#fff' }}>
        {isCodeSent ? (
          <>
            <h1 style={{ marginBottom: '1.5rem', fontSize: '1.5rem', textAlign: 'center' }}>
              reset your account password
            </h1>
            <form onSubmit={handleVerifySubmit} style={{ display: 'grid', gap: '1rem' }}>
              <div>
                <label htmlFor="code" style={{ display: 'block', marginBottom: '0.5rem' }}>
                  code
                </label>
                <input
                  type="text"
                  id="code"
                  value={resetCode}
                  onChange={(e) => setResetCode(e.target.value)}
                  required
                  style={inputStyle}
                />
              </div>
              <button type="submit" style={buttonStyle}>
                verify
              </button>
            </form>
          </>
        ) : (
          <>
            <h1 style={{ marginBottom: '1.5rem', fontSize: '1.5rem', textAlign: 'center' }}>
              please enter your verification code
            </h1>
            <form onSubmit={handleEmailSubmit} style={{ display: 'grid', gap: '1rem' }}>
              <div>
                <label htmlFor="email" style={{ display: 'block', marginBottom: '0.5rem' }}>
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  style={inputStyle}
                />
              </div>
              <button type="submit" style={buttonStyle}>
                verify
              </button>
            </form>
          </>
        )}
        <div style={{ marginTop: '1rem', textAlign: 'center' }}>
          <Link href="/auth/login" style={{ color: '#28a745', textDecoration: 'none' }}>
            Back to login
          </Link>
        </div>
      </div>
    </>
  );
};

export default ForgetPasswordPage;