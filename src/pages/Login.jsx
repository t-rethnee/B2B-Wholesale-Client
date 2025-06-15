import React, { useState } from 'react';
import { auth } from '../firebase/firebase.config';
import {
  signInWithEmailAndPassword,
  GoogleAuthProvider,
  signInWithPopup,
} from 'firebase/auth';
import { Link, useLocation, useNavigate } from 'react-router';
import Swal from 'sweetalert2';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { Eye, EyeOff } from 'lucide-react';
import { motion } from 'framer-motion'; // import framer motion
import LoadingSpinner from '../components/LoadingSpinner';
import { useEffect } from 'react';



const Login = () => {
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false); // loading state
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || '/';

  const googleProvider = new GoogleAuthProvider();

  const handleEmailLogin = async (e) => {
    e.preventDefault();
    setLoading(true); // start spinner
    const form = e.target;
    const email = form.email.value;
    const password = form.password.value;

    try {
      const result = await signInWithEmailAndPassword(auth, email, password);
      setError('');
      Swal.fire({
        icon: 'success',
        title: 'Login Successful!',
        text: `Welcome back, ${result.user.displayName || 'User'} 🎉`,
        timer: 2000,
        showConfirmButton: false,
      });
      navigate(from, { replace: true });
    } catch {
      setError('Invalid email or password');
      toast.error('Login failed! Please check your credentials.');
    } finally {
      setLoading(false); // stop spinner
    }
  };useEffect(() => {
  document.title = 'Login | GlobexTrade';
}, []);

  const handleGoogleLogin = async () => {
    setLoading(true);
    try {
      const result = await signInWithPopup(auth, googleProvider);
      setError('');
      Swal.fire({
        icon: 'success',
        title: 'Google Login Successful!',
        text: `Hi, ${result.user.displayName || 'User'} 👋`,
        timer: 2000,
        showConfirmButton: false,
      });
      navigate(from, { replace: true });
    } catch (err) {
      console.error(err.message);
      toast.error('Google login failed!');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-indigo-50 via-white to-indigo-50 px-4">
      <motion.div
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="max-w-md w-full bg-white p-10 rounded-3xl shadow-xl border border-indigo-200"
      >
        <h2 className="text-3xl font-extrabold mb-8 text-center text-indigo-700 tracking-wide">
          Login to <span className="text-indigo-900">GlobexTrade</span>
        </h2>

        <form onSubmit={handleEmailLogin} className="space-y-6">
          <div>
            <label className="block font-semibold mb-2 text-indigo-700">Email</label>
            <input
              type="email"
              name="email"
              required
              className="w-full px-5 py-3 border border-indigo-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
              placeholder="you@example.com"
              disabled={loading}
            />
          </div>

          <div>
            <label className="block font-semibold mb-2 text-indigo-700">Password</label>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                name="password"
                required
                className="w-full px-5 py-3 border border-indigo-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition pr-12"
                placeholder="••••••••"
                disabled={loading}
              />
              <span
                onClick={() => setShowPassword(!showPassword)}
                className="absolute top-1/2 right-4 transform -translate-y-1/2 cursor-pointer text-indigo-500 hover:text-indigo-700"
              >
                {showPassword ? <EyeOff size={22} /> : <Eye size={22} />}
              </span>
            </div>
          </div>

          {error && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-red-500 text-sm font-medium"
            >
              {error}
            </motion.p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-indigo-600 text-white py-3 rounded-xl font-semibold hover:bg-indigo-700 transition flex justify-center items-center gap-2"
          >
            {loading ? <LoadingSpinner /> : 'Login'}
          </button>
        </form>

        <div className="my-6 text-center text-gray-600 font-medium">Or sign in with</div>

        <motion.button
          onClick={handleGoogleLogin}
          disabled={loading}
          whileTap={{ scale: 0.95 }}
          className="w-full border border-indigo-400 py-3 rounded-xl hover:bg-indigo-50 transition flex items-center justify-center gap-3 font-semibold text-indigo-700"
        >
          {loading ? (
            <LoadingSpinner />
          ) : (
            <>
              <img
                src="https://i.ibb.co/nM0D0ps4/glogo.png"
                alt="Google"
                className="w-6 h-6"
              />
             Log in with Google
            </>
          )}
        </motion.button>

        <p className="text-center text-gray-600 mt-8 text-sm">
          Don&apos;t have an account?{' '}
          <Link
            to="/register"
            className="text-indigo-600 font-semibold hover:underline hover:text-indigo-800"
          >
            Register here
          </Link>
        </p>
      </motion.div>
    </div>
  );
};

export default Login;
