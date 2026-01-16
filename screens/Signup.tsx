
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Signup: React.FC = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [fullName, setFullName] = useState('');

  const handleSignup = () => {
    // 保存用户名到本地存储，以便在 Discovery 和 Profile 页面显示
    if (fullName.trim()) {
      localStorage.setItem('userName', fullName);
    } else {
      localStorage.setItem('userName', 'Sarah');
    }
    navigate('/discovery');
  };

  return (
    <div className="min-h-screen flex flex-col px-8 py-6 bg-[#fdfdfb] dark:bg-background-dark">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <button
          onClick={() => navigate(-1)}
          className="size-10 flex items-center justify-center rounded-full bg-white dark:bg-zinc-800 shadow-sm border border-zinc-100 dark:border-zinc-700"
        >
          <span className="material-symbols-outlined text-primary text-xl">arrow_back_ios_new</span>
        </button>
        <h2 className="text-[#171312] dark:text-white font-bold text-lg">New Member</h2>
        <div className="size-10"></div>
      </div>

      {/* Avatar Section */}
      <div className="flex flex-col items-center mb-10">
        <div className="relative">
          <div className="size-24 rounded-full bg-[#fef5e7] flex items-center justify-center border-4 border-white shadow-md overflow-hidden">
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBcyVpIYqqrlnH5Wue-2IttpkuOe_VKzb_S3Z8Uaj6WeRBTteFTrZQ-lDN1trTuvmqr4DqDr-w7hvbeiK2hx_J0k1CZ7WVLP9aNH84md0YUT3k2KNQxLq6Rh9tHfNr4xe433_UXjdfokAkXJqgTRK0rNgkLGVYpcW2eFlrmsp0_N2KQGnBQy0cgImVZi_HeHMBOJwC2tUD6FG35KN2_bx1g5WC1kIfzl5L7JE3gq0y2nBh0l3uh50oMKVcw40djew7sS8SVoM3dv7U"
              className="w-16 h-16 object-contain"
              alt="Avatar"
            />
          </div>
          <div className="absolute bottom-0 right-0 size-7 bg-white rounded-full flex items-center justify-center shadow-md border-2 border-white">
            <span className="material-symbols-outlined text-primary text-base filled-icon">pets</span>
          </div>
        </div>
        <h1 className="text-[#171312] dark:text-white text-4xl font-black mt-6 tracking-tight">Create Account</h1>
        <p className="text-zinc-400 dark:text-zinc-500 font-semibold mt-2">Join our community of pet lovers</p>
      </div>

      {/* Form Section */}
      <div className="space-y-6">
        <div className="space-y-2">
          <label className="text-sm font-extrabold text-[#171312] dark:text-zinc-300 ml-1">Full Name</label>
          <div className="relative">
            <span className="material-symbols-outlined absolute left-5 top-1/2 -translate-y-1/2 text-zinc-400">person</span>
            <input
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Enter your full name"
              className="w-full h-16 pl-14 pr-4 bg-white dark:bg-zinc-900 border-none rounded-3xl shadow-sm text-base focus:ring-2 focus:ring-primary outline-none"
            />
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-extrabold text-[#171312] dark:text-zinc-300 ml-1">Email Address</label>
          <div className="relative">
            <span className="material-symbols-outlined absolute left-5 top-1/2 -translate-y-1/2 text-zinc-400">mail</span>
            <input
              type="email"
              placeholder="email@example.com"
              className="w-full h-16 pl-14 pr-4 bg-white dark:bg-zinc-900 border-none rounded-3xl shadow-sm text-base focus:ring-2 focus:ring-primary outline-none"
            />
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-extrabold text-[#171312] dark:text-zinc-300 ml-1">Password</label>
          <div className="relative">
            <span className="material-symbols-outlined absolute left-5 top-1/2 -translate-y-1/2 text-zinc-400">lock</span>
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Create a password"
              className="w-full h-16 pl-14 pr-14 bg-white dark:bg-zinc-900 border-none rounded-3xl shadow-sm text-base focus:ring-2 focus:ring-primary outline-none"
            />
            <button
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-5 top-1/2 -translate-y-1/2 text-zinc-400"
            >
              <span className="material-symbols-outlined">{showPassword ? 'visibility_off' : 'visibility'}</span>
            </button>
          </div>
        </div>

        <div className="flex items-center gap-3 pt-2">
          <div className="size-6 border-2 border-zinc-200 dark:border-zinc-800 rounded-md bg-white dark:bg-zinc-900 flex items-center justify-center cursor-pointer">
            <div className="size-3 bg-primary rounded-sm opacity-0" />
          </div>
          <p className="text-sm font-semibold text-zinc-400">
            I agree to the <span className="text-primary font-bold">Terms & Conditions</span>
          </p>
        </div>

        <button
          onClick={handleSignup}
          className="w-full h-16 bg-primary hover:bg-primary/90 text-white font-black text-xl rounded-3xl shadow-xl shadow-primary/20 flex items-center justify-center gap-3 transition-all active:scale-95"
        >
          Sign Up
          <span className="material-symbols-outlined font-bold">arrow_forward</span>
        </button>

        <div className="text-center pt-4">
          <p className="text-zinc-500 font-semibold text-sm">
            Already have an account? <button onClick={() => navigate('/login')} className="text-primary font-bold underline underline-offset-4 decoration-2">Log In</button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Signup;
