// src/main.jsx
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import {
  RouterProvider,
} from 'react-router';
import { router } from './Routes/Routes.jsx';
import AuthProvider from './provider/AuthProvider';
import Modal from 'react-modal'; // ✅ Import Modal

Modal.setAppElement('#root'); // ✅ Set accessibility root

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  </StrictMode>
);
