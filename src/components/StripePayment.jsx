import React, { useState, useEffect } from "react";
import { loadStripe } from "@stripe/stripe-js";
import { Elements, CardElement, useStripe, useElements } from "@stripe/react-stripe-js";
import axios from "axios";
import { toast } from "react-hot-toast";
import { getAuth } from "firebase/auth";
import { useNavigate } from "react-router-dom";  // <-- import

const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY);

const CheckoutForm = ({ price, cartData }) => {
  const stripe = useStripe();
  const elements = useElements();
  const auth = getAuth();

  const navigate = useNavigate();  // <-- useNavigate hook

  const [loading, setLoading] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const [userToken, setUserToken] = useState(null);

  useEffect(() => {
    auth.currentUser?.getIdToken(true)
      .then(token => setUserToken(token))
      .catch(err => console.error("Failed to get Firebase token:", err));
  }, [auth]);

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!stripe || !elements) {
      toast.error("Stripe is not loaded yet. Please wait.");
      return;
    }

    if (!name || !email) {
      toast.error("Please enter your name and email.");
      return;
    }

    if (!userToken) {
      toast.error("Unauthorized! Please login first.");
      return;
    }

    setLoading(true);

    try {
      // Create Payment Intent
      const { data } = await axios.post(
        `${import.meta.env.VITE_API_URL}/api/payments/create-payment-intent`,
        { price }
      );

      const card = elements.getElement(CardElement);

      // Confirm card payment
      const { paymentIntent, error } = await stripe.confirmCardPayment(data.clientSecret, {
        payment_method: {
          card,
          billing_details: { name, email },
        },
      });

      if (error) {
        toast.error(error.message);
        setLoading(false);
        return;
      }

      if (paymentIntent.status === "succeeded") {
        // Save payment info to backend
        await axios.post(
          `${import.meta.env.VITE_API_URL}/api/payments/save-payment`,
          {
            transactionId: paymentIntent.id,
            price,
            cartData,
            customerName: name,
            customerEmail: email,
          },
          {
            headers: { Authorization: `Bearer ${userToken}` },
          }
        );

        toast.success("Payment Successful!");

        // Redirect to Invoice page with transactionId param
        navigate(`/invoice/${paymentIntent.id}`);
      }

    } catch (err) {
      console.error(err);
      toast.error("Payment failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-md mx-auto p-6 bg-white rounded shadow-md">
      <h2 className="text-2xl font-semibold mb-6 text-center">Checkout</h2>

      <div className="mb-4">
        <label htmlFor="name" className="block mb-1 font-medium">Name</label>
        <input
          id="name"
          type="text"
          value={name}
          onChange={e => setName(e.target.value)}
          placeholder="Your full name"
          className="w-full border px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          required
        />
      </div>

      <div className="mb-6">
        <label htmlFor="email" className="block mb-1 font-medium">Email</label>
        <input
          id="email"
          type="email"
          value={email}
          onChange={e => setEmail(e.target.value)}
          placeholder="you@example.com"
          className="w-full border px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          required
        />
      </div>

      <div className="mb-6 p-4 border rounded bg-gray-50">
        <CardElement
          options={{
            style: {
              base: {
                fontSize: "16px",
                color: "#424770",
                "::placeholder": { color: "#aab7c4" },
                fontFamily: "Arial, sans-serif",
                letterSpacing: "0.025em",
              },
              invalid: { color: "#9e2146" },
            },
          }}
        />
      </div>

      <button
        type="submit"
        disabled={!stripe || loading}
        className={`w-full py-3 rounded text-white transition ${
          loading ? "bg-gray-400 cursor-not-allowed" : "bg-blue-600 hover:bg-blue-700"
        }`}
      >
        {loading ? "Processing..." : `Pay $${price}`}
      </button>
    </form>
  );
};

const StripePayment = ({ price, cartData }) => (
  <Elements stripe={stripePromise}>
    <CheckoutForm price={price} cartData={cartData} />
  </Elements>
);

export default StripePayment;
