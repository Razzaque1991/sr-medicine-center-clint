import React, { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { FaEye, FaEyeSlash } from 'react-icons/fa';
import { FcGoogle } from 'react-icons/fc';
import {
  signInWithEmailAndPassword,
  GoogleAuthProvider,
  signInWithPopup
} from 'firebase/auth';
import { auth, db } from "../firebase/firebase.config";
import { AuthContext } from '../providers/AuthProvider';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import toast, { Toaster } from 'react-hot-toast';
import axios from 'axios';

const LoginPage = () => {
  const navigate = useNavigate();
  const { setLoading } = useContext(AuthContext);

  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const toggleShowPassword = () => setShowPassword(prev => !prev);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { email, password } = formData;

    if (!email || !password) {
      toast.error('Please fill in both fields');
      return;
    }

    try {
      setLoading(true);
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;

      // ✅ Token নিন
      const token = await user.getIdToken();
      console.log('🔥 Token:', token);

      // ✅ Backend এ পাঠান (optional)
      await axios.post('http://localhost:5000/api/users/login', {}, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      toast.success('Login successful!');
      navigate('/');
    } catch (error) {
      console.error('Login failed:', error.message);
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };

  // ✅ Google Login Handler
  const handleGoogleLogin = async () => {
    const provider = new GoogleAuthProvider();
    try {
      const result = await signInWithPopup(auth, provider);
      const user = result.user;

      const userRef = doc(db, 'users', user.uid);
      const userSnap = await getDoc(userRef);

      if (!userSnap.exists()) {
        await setDoc(userRef, {
          uid: user.uid,
          name: user.displayName,
          email: user.email,
          role: 'user',
          photoURL: user.photoURL,
          createdAt: new Date(),
        });
      }

      // ✅ Google login token
      const token = await user.getIdToken();
      console.log('🔥 Google Token:', token);

      // ✅ Backend এ পাঠানো (optional)
      await axios.post('http://localhost:5000/api/users/login', {}, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      toast.success('Logged in with Google!');
      navigate('/');
    } catch (error) {
      console.error('Google login error:', error.message);
      toast.error(error.message);
    }
  };

  return (
    <>
      <Toaster position="top-right" reverseOrder={false} />

      <div className="min-h-screen flex items-center justify-center bg-green-50 p-4">
        <div className="max-w-4xl w-full bg-white rounded-lg shadow-lg flex flex-col md:flex-row overflow-hidden">

          {/* Left: Login Form */}
          <div className="w-full md:w-1/2 p-8">
            <h2 className="text-3xl font-bold mb-6 text-green-700">Login</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="email" className="block mb-1 font-semibold">Email</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
                />
              </div>

              <div className="relative">
                <label htmlFor="password" className="block mb-1 font-semibold">Password</label>
                <input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  value={formData.password}
                  onChange={handleChange}
                  required
                  className="w-full border border-gray-300 rounded px-3 py-2 pr-10 focus:outline-none focus:ring-2 focus:ring-green-500"
                />
                <button
                  type="button"
                  onClick={toggleShowPassword}
                  className="absolute inset-y-0 right-3 flex items-center text-gray-500 hover:text-green-700"
                  aria-label="Toggle Password"
                >
                  {showPassword ? <FaEyeSlash /> : <FaEye />}
                </button>
              </div>

              <button
                type="submit"
                className="w-full bg-green-600 text-white font-semibold py-2 rounded hover:bg-green-700 transition"
              >
                Login
              </button>
            </form>

            {/* Google Login Button */}
            <div className="mt-4 text-center">
              <button
                onClick={handleGoogleLogin}
                className="flex items-center justify-center gap-2 bg-white border border-gray-300 text-gray-700 px-4 py-2 rounded hover:shadow-md w-full"
              >
                <FcGoogle className="text-xl" />
                Sign in with Google
              </button>
            </div>

            <p className="mt-4 text-center text-gray-600">
              Don't have an account?{' '}
              <Link to="/register" className="text-green-600 hover:underline">
                Register here
              </Link>
            </p>
          </div>

          {/* Right: Image */}
          <div className="hidden md:block md:w-1/2">
            <img
              src="https://i.ibb.co/5GzXkwq/login.jpg"
              alt="Login"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </div>
    </>
  );
};

export default LoginPage;
