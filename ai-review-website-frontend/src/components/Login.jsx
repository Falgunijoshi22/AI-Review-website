import { useState } from 'react';
import { FcGoogle } from 'react-icons/fc';
import { FaFacebookF } from 'react-icons/fa';
import { FiMail } from 'react-icons/fi';

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[#0d0d0d] text-white px-4">
      <div className="text-center mb-10">
        <h2 className="text-3xl md:text-4xl font-bold text-white uppercase">Welcome to</h2>
        <h1 className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-purple-600 mt-2">
          ReviewAI Pro
        </h1>
      </div>

      <div className="w-full max-w-6xl bg-[#121212] rounded-xl shadow-2xl grid grid-cols-1 md:grid-cols-2 overflow-hidden relative">
        <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-gray-700"></div>
     
        <div className="flex flex-col items-center justify-center p-10 space-y-6">
          <h2 className="text-2xl font-semibold text-white">Sign up</h2>

          <div className="w-full space-y-4">
            <button className="w-full flex items-center justify-center space-x-3 bg-[#1a1a1a] hover:bg-[#2a2a2a] text-white py-3 rounded-full border border-gray-600 transition">
              <FcGoogle className="w-5 h-5" />
              <span>Continue with Google</span>
            </button>

            <button className="w-full flex items-center justify-center space-x-3 bg-[#1a1a1a] hover:bg-[#2a2a2a] text-white py-3 rounded-full border border-gray-600 transition">
              <FaFacebookF className="w-5 h-5 text-blue-500" />
              <span>Continue with Facebook</span>
            </button>

            <button className="w-full flex items-center justify-center space-x-3 bg-[#1a1a1a] hover:bg-[#2a2a2a] text-white py-3 rounded-full border border-gray-600 transition">
              <FiMail className="w-5 h-5" />
              <span>Sign up with email</span>
            </button>
          </div>

          <p className="text-xs text-gray-400 text-center mt-4">
            By signing up, you agree to the{' '}
            <a href="#" className="text-purple-400 underline">Terms of Service</a><br></br> and acknowledge you've read our{' '}
            <a href="#" className="text-purple-400 underline">Privacy Policy</a>.
          </p>
        </div>

        <div className="bg-[#181818] flex flex-col justify-center p-10 space-y-6">
          <h2 className="text-2xl font-semibold text-white text-center">Login</h2>

          <input
            type="email"
            placeholder="Email address"
            className="w-full bg-[#121212] border border-gray-600 rounded-lg px-4 py-3 focus:outline-none focus:border-purple-500"
          />

          <div className="relative">
            <input
              type={showPassword ? 'text' : 'password'}
              placeholder="Password"
              className="w-full bg-[#121212] border border-gray-600 rounded-lg px-4 py-3 pr-12 focus:outline-none focus:border-purple-500"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute inset-y-0 right-3 flex items-center text-sm text-gray-400"
            >
              {showPassword ? 'Hide' : 'Show'}
            </button>
          </div>

          <div className="text-right">
            <a href="#" className="text-sm text-purple-400 hover:underline">
              Forgot your password?
            </a>
          </div>

          <button className="bg-purple-600 hover:bg-purple-700 transition text-white py-3 rounded-lg shadow-md">
            Login
          </button>
        </div>
      </div>
    </div>
  );
};

export default Login;
