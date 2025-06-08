// src/main.jsx
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.jsx';
import {
  RouterProvider,
} from 'react-router';
import { router } from './Routes/Routes.jsx';
import AuthProvider from './provider/AuthProvider'; // ✅ Import your AuthProvider

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthProvider> {/* ✅ Wrap everything inside AuthProvider */}
      <RouterProvider router={router} />
    </AuthProvider>
  </StrictMode>
);
