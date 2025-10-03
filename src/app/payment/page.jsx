"use client";

import React, { useState } from "react";
import MainNavbar from "@/components/MainNavbar";
import { loadStripe } from "@stripe/stripe-js";

const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY);

const PaymentPage = () => {
  const [formData, setFormData] = useState({
    details: "",
    phone: "",
    city: "",
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

    setErrors({
      ...errors,
      [e.target.name]: "",
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // ✅ التحقق من الحقول
    let newErrors = {};
    let hasError = false;
    Object.keys(formData).forEach((field) => {
      if (!formData[field]) {
        newErrors[field] = "This field is required";
        hasError = true;
      }
    });

    setErrors(newErrors);
    if (hasError) return;

    // ✅ ناخد بيانات الكارت من localStorage
    const checkoutData = JSON.parse(localStorage.getItem("checkoutData"));
    const items = checkoutData?.cart || [];

    // ✅ نطلب session من Stripe API route اللي عملناه
    const res = await fetch("/api/checkout", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ items }),
    });

    const data = await res.json();

    if (data.id) {
      const stripe = await stripePromise;
      stripe.redirectToCheckout({ sessionId: data.id });
    }
  };

  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <MainNavbar cartCount={0} wishlistCount={0} />

      <main style={{ flexGrow: 1, padding: "2rem", marginTop: "100px" }}>
        <div className="bg-white shadow-xl rounded-2xl p-8 w-full max-w-lg mx-auto">
          <h2 className="text-2xl font-bold mb-6 text-center">💳 Checkout</h2>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <input
                type="text"
                name="details"
                placeholder="Details"
                value={formData.details}
                onChange={handleChange}
                className="w-full p-3 border rounded-lg"
              />
              {errors.details && (
                <p className="text-red-500 text-sm mt-1">{errors.details}</p>
              )}
            </div>

            <div>
              <input
                type="text"
                name="phone"
                placeholder="Phone"
                value={formData.phone}
                onChange={handleChange}
                className="w-full p-3 border rounded-lg"
              />
              {errors.phone && (
                <p className="text-red-500 text-sm mt-1">{errors.phone}</p>
              )}
            </div>

            <div>
              <input
                type="text"
                name="city"
                placeholder="City"
                value={formData.city}
                onChange={handleChange}
                className="w-full p-3 border rounded-lg"
              />
              {errors.city && (
                <p className="text-red-500 text-sm mt-1">{errors.city}</p>
              )}
            </div>

            <button
              type="submit"
              className="w-full border border-blue-400 text-blue-500 py-3 rounded-lg font-semibold hover:bg-blue-50"
            >
              Pay now
            </button>
          </form>
        </div>
      </main>
    </div>
  );
};

export default PaymentPage;