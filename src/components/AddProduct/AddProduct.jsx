import React, { useEffect, useContext } from 'react';
import { useForm } from 'react-hook-form';
import { AuthContext } from '../../provider/AuthProvider';
import Swal from 'sweetalert2';
import axiosSecure from '../../api/axiosSecure';
import {
  Mail, Image, ShoppingBag, Layers, BadgeDollarSign, Star, Type, List, AlignLeft
} from 'lucide-react';

const AddProduct = () => {
  const { user, loading } = useContext(AuthContext);

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm();

  useEffect(() => {
    document.title = "Add Product | GlobexTrade";
    if (!loading && user?.email) {
      setValue('email', user.email);
    }
  }, [user, loading, setValue]);

  const onSubmit = async (data) => {
    try {
      const res = await axiosSecure.post('/products', data);
      if (res.data.insertedId) {
        Swal.fire({
          title: 'Success!',
          text: 'Product added successfully!',
          icon: 'success',
          confirmButtonText: 'OK',
        });
        reset();
        setValue('email', user.email);
      }
    } catch (err) {
      console.error('Failed to add product:', err);
      Swal.fire({
        title: 'Error!',
        text: 'Failed to add product.',
        icon: 'error',
        confirmButtonText: 'OK',
      });
    }
  };

  const categories = [
    'Electronics & Gadgets',
    'Home & Kitchen Appliances',
    'Fashion & Apparel',
    'Industrial Machinery & Tools',
    'Health & Beauty',
    'Automotive Parts & Accessories',
    'Office Supplies & Stationery',
  ];

  if (loading) {
    return <div className="text-center mt-10">Loading...</div>;
  }

  return (
    <div className="max-w-5xl mx-auto p-6 mt-10 bg-gradient-to-tr from-blue-100 via-purple-100 to-pink-100 rounded-2xl shadow-xl">
      <h2 className="text-3xl font-bold mb-6 text-center text-indigo-700"> Add a New Product</h2>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        {/* Email */}
        <div>
          <label className="flex items-center font-semibold mb-1 gap-2"><Mail size={18} /> Your Email</label>
          <input
            type="email"
            {...register('email', { required: true })}
            readOnly
            className="w-full p-2 border rounded bg-gray-100 cursor-not-allowed"
          />
        </div>

        {/* Image */}
        <div>
          <label className="flex items-center font-semibold mb-1 gap-2"><Image size={18} /> Product Image URL</label>
          <input
            type="url"
            placeholder="Enter image URL"
            {...register('image', { required: 'Image URL is required' })}
            className="w-full p-2 border rounded"
          />
          {errors.image && <p className="text-red-500 text-sm">{errors.image.message}</p>}
        </div>

        {/* Name */}
        <div>
          <label className="flex items-center font-semibold mb-1 gap-2"><ShoppingBag size={18} /> Product Name</label>
          <input
            type="text"
            {...register('name', { required: 'Product name is required' })}
            className="w-full p-2 border rounded"
          />
          {errors.name && <p className="text-red-500 text-sm">{errors.name.message}</p>}
        </div>

        {/* Quantity */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="flex items-center font-semibold mb-1 gap-2"><Layers size={18} /> Main Quantity</label>
            <input
              type="number"
              {...register('main_quantity', { required: true, min: 1 })}
              className="w-full p-2 border rounded"
            />
          </div>
          <div>
            <label className="flex items-center font-semibold mb-1 gap-2"><Layers size={18} /> Min. Selling Quantity</label>
            <input
              type="number"
              {...register('minimum_selling_quantity', { required: true, min: 1 })}
              className="w-full p-2 border rounded"
            />
          </div>
        </div>

        {/* Brand */}
        <div>
          <label className="flex items-center font-semibold mb-1 gap-2"><Type size={18} /> Brand Name</label>
          <input
            type="text"
            {...register('brand', { required: 'Brand name is required' })}
            className="w-full p-2 border rounded"
          />
          {errors.brand && <p className="text-red-500 text-sm">{errors.brand.message}</p>}
        </div>

        {/* Category */}
        <div>
          <label className="flex items-center font-semibold mb-1 gap-2"><List size={18} /> Category</label>
          <select
            {...register('category', { required: 'Category is required' })}
            className="w-full p-2 border rounded"
          >
            <option value="">Select Category</option>
            {categories.map((cat, idx) => (
              <option key={idx} value={cat}>
                {cat}
              </option>
            ))}
          </select>
          {errors.category && <p className="text-red-500 text-sm">{errors.category.message}</p>}
        </div>

        {/* Description */}
        <div>
          <label className="flex items-center font-semibold mb-1 gap-2"><AlignLeft size={18} /> Short Description</label>
          <textarea
            {...register('short_description', { required: 'Description is required' })}
            rows="3"
            className="w-full p-2 border rounded"
          ></textarea>
          {errors.short_description && (
            <p className="text-red-500 text-sm">{errors.short_description.message}</p>
          )}
        </div>

        {/* Price & Rating */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="flex items-center font-semibold mb-1 gap-2"><BadgeDollarSign size={18} /> Price (per unit)</label>
            <input
              type="number"
              step="0.01"
              {...register('price', { required: true, min: 0.01 })}
              className="w-full p-2 border rounded"
            />
          </div>

          <div>
            <label className="flex items-center font-semibold mb-1 gap-2"><Star size={18} /> Rating (1–5)</label>
            <input
              type="number"
              {...register('rating', { required: true, min: 1, max: 5 })}
              className="w-full p-2 border rounded"
            />
          </div>
        </div>

        {/* Submit */}
        <button
          type="submit"
          className="w-full bg-indigo-600 text-white py-3 rounded-lg text-lg font-semibold hover:bg-indigo-700 transition duration-300 shadow-md"
        >
          ➕ Add Product
        </button>
      </form>

      <div className="mt-10 p-5 bg-white/60 rounded-xl border">
        <h3 className="text-xl font-semibold mb-2 text-gray-800">🌐 Product Visibility</h3>
        <p className="text-gray-700 leading-relaxed">
          Your product will appear on <strong>GlobexTrade</strong>’s global wholesale marketplace,
          giving exposure to verified retailers and business buyers. Write detailed and optimized
          descriptions to attract high-volume bulk buyers in 120+ countries.
        </p>
      </div>
    </div>
  );
};

export default AddProduct;
