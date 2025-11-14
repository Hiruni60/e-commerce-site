import React, { useContext } from 'react';
import { CartContext } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';

const Checkout = () => {
  const { cart, clearCart } = useContext(CartContext);
  const navigate = useNavigate();

  const handlePayment = () => {
    // simulate payment
    alert('Redirecting to payment gateway...');
    clearCart();
    navigate('/payment-success');
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl font-semibold mb-4">Checkout</h2>
      {cart.length === 0 ? (
        <p>No items in cart</p>
      ) : (
        <>
          <ul>
            {cart.map(item => (
              <li key={item.id}>
                {item.name} x {item.qty} = ${item.price * item.qty}
              </li>
            ))}
          </ul>
          <button onClick={handlePayment} className="mt-4 bg-green-600 text-white px-4 py-2 rounded">
            Proceed to Payment
          </button>
        </>
      )}
    </div>
  );
};

export default Checkout;
