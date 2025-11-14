import React from 'react';
import { useCart } from '../context/CartContext';

const Checkout = () => {
  const { cart, clearCart } = useCart();

  const handlePayment = () => {
    alert('Redirecting to dummy payment gateway...');
    clearCart();
  };

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Checkout</h1>
      {cart.length === 0 ? (
        <p>Your cart is empty. Add items first.</p>
      ) : (
        <>
          <ul>
            {cart.map((item) => (
              <li key={item.id} className="flex justify-between py-2">
                <span>
                  {item.name} (x{item.quantity})
                </span>
                <span>${item.price * item.quantity}</span>
              </li>
            ))}
          </ul>
          <h2 className="text-xl font-semibold mt-4">Total: ${total}</h2>
          <button
            onClick={handlePayment}
            className="mt-4 bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700"
          >
            Pay Now
          </button>
        </>
      )}
    </div>
  );
};

export default Checkout;
