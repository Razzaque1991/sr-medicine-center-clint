import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { FaEye, FaEyeSlash } from 'react-icons/fa';
import { FcGoogle } from 'react-icons/fc';
import { auth, db } from '../firebase/firebase.config';
import {
  createUserWithEmailAndPassword,
  updateProfile,
  GoogleAuthProvider,
  signInWithPopup,
} from 'firebase/auth';
import { doc, setDoc, getDoc } from 'firebase/firestore';
import toast, { Toaster } from 'react-hot-toast';

const RegisterPage = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    photo: null,
    role: 'user',
  });

  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === 'photo') {
      setFormData({ ...formData, photo: files[0] });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const toggleShowPassword = () => setShowPassword((prev) => !prev);

  // ✅ Google Login Function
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

      toast.success('Logged in with Google!');
      navigate('/');
    } catch (error) {
      console.error('Google Login Error:', error.message);
      toast.error(error.message);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { name, email, password, photo, role } = formData;

    if (!name || !email || !password || !role) {
      toast.error('Please fill all required fields.');
      return;
    }

    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{6,}$/;
    if (!passwordRegex.test(password)) {
      toast.error('Password must include uppercase, lowercase, number, and special character.');
      return;
    }

    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const photoURL = photo ? URL.createObjectURL(photo) : '';

      await updateProfile(userCredential.user, {
        displayName: name,
        photoURL,
      });

      await setDoc(doc(db, 'users', userCredential.user.uid), {
        uid: userCredential.user.uid,
        name,
        email,
        role,
        photoURL,
        createdAt: new Date(),
      });

      toast.success('Registration successful!');
      navigate('/');
    } catch (error) {
      console.error('Registration Error:', error.message);
      toast.error(error.message);
    }
  };

  return (
    <>
      <Toaster position="top-right" reverseOrder={false} />

      <div className="min-h-screen flex items-center justify-center bg-green-50 p-4">
        <div className="w-full max-w-6xl bg-white rounded-lg shadow-lg flex flex-col md:flex-row overflow-hidden">

          {/* Form Section */}
          <div className="w-full md:w-1/2 p-10">
            <h2 className="text-3xl font-bold mb-6 text-green-700">Register</h2>
            <form onSubmit={handleSubmit} className="space-y-5">

              {/* Name */}
              <div>
                <label className="block text-gray-700">Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded px-4 py-2 mt-1"
                  placeholder="Your Name"
                  required
                />
              </div>

              {/* Email */}
              <div>
                <label className="block text-gray-700">Email</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded px-4 py-2 mt-1"
                  placeholder="Your Email"
                  required
                />
              </div>

              {/* Password */}
              <div>
                <label className="block text-gray-700">Password</label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    className="w-full border border-gray-300 rounded px-4 py-2 mt-1"
                    placeholder="Password"
                    required
                  />
                  <span
                    className="absolute right-3 top-3 text-gray-500 cursor-pointer"
                    onClick={toggleShowPassword}
                  >
                    {showPassword ? <FaEyeSlash /> : <FaEye />}
                  </span>
                </div>
              </div>

              {/* Photo */}
              <div>
                <label className="block text-gray-700">Photo (optional)</label>
                <input
                  type="file"
                  name="photo"
                  accept="image/*"
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded px-4 py-2 mt-1"
                />
              </div>

              {/* Role */}
              <div>
                <label className="block text-gray-700">Role</label>
                <select
                  name="role"
                  value={formData.role}
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded px-4 py-2 mt-1"
                  required
                >
                  <option value="user">User</option>
                  <option value="seller">Seller</option>
                </select>
              </div>

              {/* Submit */}
              <button
                type="submit"
                className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded"
              >
                Register
              </button>
            </form>

            {/* Google Login */}
            <div className="mt-4 text-center">
              <button
                onClick={handleGoogleLogin}
                className="flex items-center justify-center gap-2 bg-white border border-gray-300 text-gray-700 px-4 py-2 rounded hover:shadow-md w-full"
              >
                <FcGoogle className="text-xl" />
                Sign in with Google
              </button>
            </div>

            {/* Already have account */}
            <p className="mt-4 text-center text-gray-600">
              Already have an account?{' '}
              <Link to="/login" className="text-green-600 hover:underline">Login here</Link>
            </p>
          </div>

          {/* Image Section */}
          <div className="hidden md:block md:w-1/2">
            <img
              src="https://i.ibb.co/3yJw6dCJ/modern-registration-form-with-flat-design-23-2147993302.jpg"
              alt="Register"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </div>
    </>
  );
};

export default RegisterPage;
