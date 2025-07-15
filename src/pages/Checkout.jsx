import { loadStripe } from "@stripe/stripe-js";
import { Elements, CardElement, useStripe, useElements } from "@stripe/react-stripe-js";
import axios from "axios";
import { useState } from "react";
import { toast } from "react-hot-toast";

// Load Stripe publishable key from env
const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY);

const CheckoutForm = ({ price, cartData }) => {
    const stripe = useStripe();
    const elements = useElements();
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!stripe || !elements) {
            toast.error("Stripe is not loaded yet!");
            return;
        }

        setLoading(true);

        try {
            // Create Payment Intent from Backend
            const { data } = await axios.post(`${import.meta.env.VITE_API_URL}/create-payment-intent`, { price });

            const card = elements.getElement(CardElement);

            const { paymentIntent, error } = await stripe.confirmCardPayment(data.clientSecret, {
                payment_method: {
                    card,
                    billing_details: {
                        name: "Customer Name",
                        email: "customer@example.com",
                    },
                },
            });

            if (error) {
                toast.error(error.message);
            } else if (paymentIntent.status === "succeeded") {
                toast.success("Payment Successful!");

                // Save Payment to Database
                await axios.post(`${import.meta.env.VITE_API_URL}/save-payment`, {
                    transactionId: paymentIntent.id,
                    price,
                    cartData,
                });

                // Optional: Redirect or show invoice
                // navigate('/invoice') or show success message
            }
        } catch (err) {
            toast.error("Payment failed. Please try again.");
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="max-w-md mx-auto p-6 bg-white rounded-lg shadow-md">
            <h2 className="text-2xl font-semibold mb-5 text-center">Checkout</h2>

            <div className="border p-4 rounded bg-gray-50 mb-4">
                <CardElement
                    options={{
                        style: {
                            base: {
                                fontSize: '16px',
                                color: '#424770',
                                '::placeholder': { color: '#aab7c4' },
                            },
                            invalid: { color: '#9e2146' },
                        },
                    }}
                />
            </div>

            <button
                type="submit"
                disabled={!stripe || loading}
                className={`w-full py-3 rounded text-white ${loading ? "bg-gray-400" : "bg-green-600 hover:bg-green-700"} transition`}
            >
                {loading ? "Processing..." : `Pay $${price}`}
            </button>
        </form>
    );
};

export default function StripePayment({ price, cartData }) {
    return (
        <Elements stripe={stripePromise}>
            <CheckoutForm price={price} cartData={cartData} />
        </Elements>
    );
}
