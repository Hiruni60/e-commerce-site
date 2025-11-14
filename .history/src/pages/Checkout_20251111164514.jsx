import React, { useContext } from "react";
import { CartContext } from "../context/CartContext";

const Checkout = () => {
  const { cartItems, clearCart } = useContext(CartContext);

  // Calculate total amount
  const totalAmount = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  // Dummy payment handler
  const handlePayment = () => {
    alert("✅ Payment Successful! Thank you for your purchase.");
    clearCart(); // optional - clears cart after payment
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8 flex flex-col items-center">
      <h2 className="text-3xl font-bold text-gray-800 mb-6">Checkout</h2>

      {/* Cart summary */}
      <div className="bg-white shadow-md rounded-lg p-6 w-full max-w-md">
        <h3 className="text-xl font-semibold mb-4 border-b pb-2">Order Summary</h3>

        {cartItems.length === 0 ? (
          <p className="text-gray-500">Your cart is empty.</p>
        ) : (
          <ul className="mb-4 space-y-2">
            {cartItems.map((item) => (
              <li key={item.id} className="flex justify-between border-b pb-1">
                <span>{item.name} x {item.quantity}</span>
                <span>${(item.price * item.quantity).toFixed(2)}</span>
              </li>
            ))}
          </ul>
        )}

        <div className="flex justify-between font-semibold text-lg border-t pt-3 mb-6">
          <span>Total:</span>
          <span>${totalAmount.toFixed(2)}</span>
        </div>

        {/* Dummy payment button */}
        <button
          onClick={handlePayment}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg transition-all duration-200"
          disabled={cartItems.length === 0}
        >
          Pay Now 💳
        </button>
      </div>
    </div>
  );
};

export default Checkout;
