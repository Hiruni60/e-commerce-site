import React from 'react';
import { useCart } from '../context/CartContext';
import Swal from 'sweetalert2';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();

  const handleAddToCart = () => {
    addToCart(product);
    Swal.fire({
      icon: 'success',
      title: 'Added to Cart!',
      text: `${product.name} has been added to your cart.`,
      timer: 1500,
      showConfirmButton: false,
    });
  };

  return (
    <div className="bg-white shadow-lg rounded-lg p-4 hover:shadow-xl transition">
      <img
        src={product.image}
        alt={product.name}
        className="w-full h-48 object-cover rounded"
      />
      <h2 className="text-xl font-semibold mt-2">{product.name}</h2>
      <p className="text-gray-600">${product.price}</p>

      <button
        onClick={handleAddToCart}
        className="mt-3 bg-blue-600 text-white px-4 py-2 rounded w-full hover:bg-blue-700"
      >
        Add to Cart
      </button>
    </div>
  );
};

export default ProductCard;
