// src/pages/ProductDetails.jsx

import { useParams } from 'react-router';
import { useEffect, useState, useContext } from 'react';
import axios from 'axios';
import Swal from 'sweetalert2';
import { AuthContext } from '../provider/AuthProvider';
import Modal from 'react-modal';
import LoadingSpinner from '../components/LoadingSpinner';



Modal.setAppElement('#root'); // Required for accessibility

const ProductDetails = () => {
  const { id } = useParams();
  const { user } = useContext(AuthContext);
  const [product, setProduct] = useState(null);
  const [modalIsOpen, setModalIsOpen] = useState(false);
  const [buyQuantity, setBuyQuantity] = useState(1);

  useEffect(() => {
     document.title = "Product Details | GlobexTrade";
    axios
      .get(`https://b2b-wholesale-server.vercel.app/products/${id}`)
      .then((res) => setProduct(res.data))
      .catch((err) => console.error(err));
  }, [id]);

// 👇 Set default buy quantity to the available quantity when product is loaded
useEffect(() => {
  if (product) {
    setBuyQuantity(parseInt(product.main_quantity)); // Set default quantity to available quantity
  }
}, [product]);

 const handleBuy = () => {
  if (buyQuantity < parseInt(product.minimum_selling_quantity)) {
    Swal.fire('Error', `Minimum purchase is ${product.minimum_selling_quantity}`, 'error');
    return;
  }

  axios
    .post(`https://b2b-wholesale-server.vercel.app/purchase/${product._id}`, {
      quantityToBuy: buyQuantity,
      buyerEmail: user.email,
      buyerName: user.displayName
    })
    .then(() => {
      Swal.fire('Success', 'Purchase successful!', 'success');
      setModalIsOpen(false);

      // Update local state
      setProduct(prev => ({
        ...prev,
        main_quantity: String(parseInt(prev.main_quantity) - buyQuantity)
      }));

      setBuyQuantity(1);
    })
    .catch(() => Swal.fire('Error', 'Something went wrong', 'error'));
};



  if (!product) {
  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-50">
      <LoadingSpinner />
    </div>
  );
}

  return (
    <div className="max-w-4xl mx-auto p-6 mt-6 bg-white rounded-2xl shadow-lg">
      <div className="grid md:grid-cols-2 gap-6">
        {/* Image Section */}
        <div className="flex items-center justify-center">
          <img
            src={product.image}
            alt={product.name}
            className="rounded-xl w-[350px] h-[300px] object-cover border"
          />
        </div>

        {/* Product Details */}
        <div>
          <h2 className="text-3xl font-bold text-blue-800 mb-3">{product.name}</h2>
          <p className="text-gray-700 mb-1">
            <span className="font-semibold">Brand:</span> {product.brand}
          </p>
          <p className="text-gray-700 mb-1">
            <span className="font-semibold">Category:</span> {product.category}
          </p>
          <p className="text-gray-700 mb-1">
            <span className="font-semibold">Available Quantity:</span> {product.main_quantity}
          </p>
          <p className="text-gray-700 mb-1">
            <span className="font-semibold">Minimum Purchase Quantity:</span> {product.minimum_selling_quantity}
          </p>
          <p className="text-gray-700 mb-1">
            <span className="font-semibold">Price:</span> ${product.price}
          </p>
          <p className="text-gray-600 mt-4">{product.short_description}</p>

          <button
            onClick={() => setModalIsOpen(true)}
            className="mt-6 bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg shadow transition duration-300"
          >
            Buy
          </button>
        </div>
      </div>

      {/* Modal */}
<Modal
  isOpen={modalIsOpen}
  onRequestClose={() => setModalIsOpen(false)}
  className="max-w-lg mx-auto mt-24 bg-white p-8 rounded-2xl shadow-2xl outline-none relative"
  overlayClassName="fixed inset-0 bg-black bg-opacity-60 flex justify-center items-start z-50"
>
  {/* Close Button Top Right */}
  <button
    onClick={() => setModalIsOpen(false)}
    className="absolute top-4 right-4 text-gray-500 hover:text-gray-800 text-2xl font-bold focus:outline-none"
    aria-label="Close modal"
  >
    &times;
  </button>
  <h2 className="text-3xl font-semibold mb-6 text-center text-blue-700">Checkout</h2>

  <form
    onSubmit={(e) => {
      e.preventDefault();
      handleBuy();
    }}
    className="space-y-6"
  >
    {/* User Name */}
    <div className="flex flex-col">
      <label htmlFor="name" className="mb-1 font-medium text-gray-700">
        Name
      </label>
      <input
        type="text"
        id="name"
        value={user?.displayName || ''}
        readOnly
        className="border border-gray-300 rounded-lg px-4 py-2 bg-gray-100 cursor-not-allowed text-gray-700"
      />
    </div>

    {/* User Email */}
    <div className="flex flex-col">
      <label htmlFor="email" className="mb-1 font-medium text-gray-700">
        Email
      </label>
      <input
        type="email"
        id="email"
        value={user?.email || ''}
        readOnly
        className="border border-gray-300 rounded-lg px-4 py-2 bg-gray-100 cursor-not-allowed text-gray-700"
      />
    </div>

    {/* Product Name */}
    <div className="flex flex-col">
      <label htmlFor="productName" className="mb-1 font-medium text-gray-700">
        Product
      </label>
      <input
        type="text"
        id="productName"
        value={product.name}
        readOnly
        className="border border-gray-300 rounded-lg px-4 py-2 bg-gray-100 cursor-not-allowed text-gray-700"
      />
    </div>

    {/* Quantity Selector */}
    <div className="flex items-center gap-4">
      <label htmlFor="quantity" className="font-medium text-gray-700">
        Quantity to buy
      </label>
      <button
        type="button"
        onClick={() =>
  setBuyQuantity((prev) =>
    Math.max(product.minimum_selling_quantity, prev - 1)
  )
}
        className="w-10 h-10 bg-red-500 text-white rounded-full text-3xl font-bold flex items-center justify-center"
        aria-label="Decrease quantity"
      >
        −
      </button>

      <input
  id="quantity"
  type="number"
  min={product.minimum_selling_quantity}
  max={product.main_quantity}
  value={buyQuantity}
  onChange={(e) => {
    const value = Number(e.target.value);
    if (value >= product.minimum_selling_quantity && value <= product.main_quantity) {
      setBuyQuantity(value);
    }
  }}
  className="w-19 text-center rounded-lg border border-gray-300 px-3 py-2 text-lg"
/>

      <button
        type="button"
       onClick={() =>
  setBuyQuantity((prev) =>
    Math.min(product.main_quantity, prev + 1)
  )
}
        className="w-10 h-10 bg-green-500 text-white rounded-full text-3xl font-bold flex items-center justify-center"
        aria-label="Increase quantity"
      >
        +
      </button>
    </div>

    {/* Confirm Button */}
    <button
      type="submit"
      className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold transition duration-300"
    >
      Confirm Purchase
    </button>
  </form>
</Modal>

    </div>
  );
};

export default ProductDetails;
