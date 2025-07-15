import { useLocation } from "react-router-dom";
import StripePayment from "../components/StripePayment";

const Checkout = () => {
  const { state } = useLocation();

  // Debug: console.log to verify if state arrives
  console.log("Checkout page state:", state);

  const cartData = state?.cartData || [];
  const totalAmount = state?.totalAmount || 0;

  return (
    <div className="p-6 max-w-xl mx-auto">
      <h1 className="text-3xl font-bold text-green-700 text-center mb-6">Checkout</h1>

      <div className="mb-6">
        <h2 className="text-xl font-semibold mb-3">Order Summary:</h2>
        {cartData.length === 0 ? (
          <p>No items in cart.</p>
        ) : (
          cartData.map((item) => (
            <p key={item.id}>
              {item.name} x {item.quantity} = ৳{item.price * item.quantity}
            </p>
          ))
        )}
        <p className="mt-4 text-lg font-bold">Total: ৳{totalAmount}</p>
      </div>

      <StripePayment price={totalAmount} cartData={cartData} />
    </div>
  );
};

export default Checkout;
