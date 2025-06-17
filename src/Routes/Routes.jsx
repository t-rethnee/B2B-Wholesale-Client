import React from 'react';
import { createBrowserRouter } from 'react-router';

import Root from '../pages/Root/Root';
import Errorpage from '../pages/Errorpage';
import Home from '../pages/Home/Home';
import AddProduct from '../components/AddProduct/AddProduct';
import Login from '../pages/Login';
import Register from '../pages/Register';
import PrivateRoute from '../provider/PrivateRoute';
import Myproduct from '../components/Myproduct/Myproduct';

import CategoryProducts from '../pages/CategoryProducts'; // ✅ NEW COMPONENT for showing products by category
import Productcategory from '../components/Productcategory/Productcategory';
import ProductDetails from '../pages/ProductDetails';
import Allproducts from '../components/Allproducts/Allproducts';
import UpdateProduct from '../pages/UpdateProduct';
import Cart from '../components/Cart/Cart';
import Categories from '../pages/Categories';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Root />,
    errorElement: <Errorpage />,
    children: [
      {
        index: true,
        path: '/',
        element: <Home />
      },
      {
        path: 'add-product',
        element: (
          <PrivateRoute>
            <AddProduct />
          </PrivateRoute>
        )
      },
      {
        path: 'my-products',
        element: (
          <PrivateRoute>
            <Myproduct />
          </PrivateRoute>
        )
      },
      {
        path: 'categories',
        element: <Categories></Categories>
        //<Productcategory></Productcategory>
      },
      {
        path: 'categories/:categoryName',
        element: <CategoryProducts />
      },
       
{
  path: 'products/:id',
  element: (
    <PrivateRoute>
      <ProductDetails></ProductDetails>
    </PrivateRoute>
  )
}
,
{
  path: '/all-products',
  element: (
    <PrivateRoute>
     <Allproducts></Allproducts>
    </PrivateRoute>
  )
}
,
{
  path: '/update-product/:productId',
  element: (
    <PrivateRoute>
     <UpdateProduct></UpdateProduct>
    </PrivateRoute>
  )
}
,
{
  path: '/cart',
  element: (
    <PrivateRoute>
     <Cart></Cart>
    </PrivateRoute>
  )
}
,



      {
        path: 'login',
        element: <Login />
      },
      {
        path: 'register',
        element: <Register />
      }
    ]
  }
]);
