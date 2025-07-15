import React, { useState } from "react";
import { loadStripe } from "@stripe/stripe-js";
import { Elements, CardElement, useStripe, useElements } from "@stripe/react-stripe-js";
import axios from "axios";
import { toast } from "react-hot-toast";

const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY);

const CheckoutForm = ({ price, cartData }) => {
  const stripe = useStripe();
  const elements = useElements();
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!stripe || !elements) {
      toast.error("Stripe is not loaded yet.");
      return;
    }

    setLoading(true);

    try {
      // Create Payment Intent from backend
      const { data } = await axios.post(`${import.meta.env.VITE_API_URL}/create-payment-intent`, { price });

      // Get card info
      const card = elements.getElement(CardElement);

      // Confirm card payment with client secret from backend
      const { paymentIntent, error } = await stripe.confirmCardPayment(data.clientSecret, {
        payment_method: {
          card,
          billing_details: {
            name: "Customer Name", // Ideally from user input or auth
            email: "customer@example.com",
          },
        },
      });

      if (error) {
        toast.error(error.message);
      } else if (paymentIntent.status === "succeeded") {
        toast.success("Payment Successful!");

        // Save payment info to backend database
        await axios.post(`${import.meta.env.VITE_API_URL}/save-payment`, {
          transactionId: paymentIntent.id,
          price,
          cartData,
        });

        // Optional: Redirect or update UI after successful payment
      }
    } catch (err) {
      console.error(err);
      toast.error("Payment failed, please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-md mx-auto p-6 bg-white rounded shadow-md">
      <h2 className="text-2xl font-semibold mb-6 text-center">Checkout</h2>

      <div className="mb-6 p-4 border rounded bg-gray-50">
        <CardElement
          options={{
            style: {
              base: {
                fontSize: "16px",
                color: "#424770",
                "::placeholder": { color: "#aab7c4" },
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
