
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Login: React.FC = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = () => {
    // 如果没有用户名，设置一个默认值
    if (!localStorage.getItem('userName')) {
      localStorage.setItem('userName', 'Sarah');
    }
    navigate('/discovery');
  };

  return (
    <div className="min-h-screen flex flex-col px-8 py-6 bg-[#fdfdfb] dark:bg-background-dark">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <button
          onClick={() => navigate('/')}
          className="size-10 flex items-center justify-center rounded-full bg-white dark:bg-zinc-800 shadow-sm border border-zinc-100 dark:border-zinc-700"
        >
          <span className="material-symbols-outlined text-primary text-xl">arrow_back_ios_new</span>
        </button>
        <h2 className="text-[#171312] dark:text-white font-bold text-lg">Welcome Back</h2>
        <div className="size-10"></div>
      </div>

      {/* Brand/Avatar Section */}
      <div className="flex flex-col items-center mb-10">
        <div className="relative">
          <div className="size-24 rounded-full bg-[#fef5e7] flex items-center justify-center border-4 border-white shadow-md overflow-hidden">
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBcyVpIYqqrlnH5Wue-2IttpkuOe_VKzb_S3Z8Uaj6WeRBTteFTrZQ-lDN1trTuvmqr4DqDr-w7hvbeiK2hx_J0k1CZ7WVLP9aNH84md0YUT3k2KNQxLq6Rh9tHfNr4xe433_UXjdfokAkXJqgTRK0rNgkLGVYpcW2eFlrmsp0_N2KQGnBQy0cgImVZi_HeHMBOJwC2tUD6FG35KN2_bx1g5WC1kIfzl5L7JE3gq0y2nBh0l3uh50oMKVcw40djew7sS8SVoM3dv7U"
              className="w-16 h-16 object-contain"
              alt="Logo"
            />
          </div>
          <div className="absolute bottom-0 right-0 size-7 bg-white rounded-full flex items-center justify-center shadow-md border-2 border-white">
            <span className="material-symbols-outlined text-primary text-base filled-icon">favorite</span>
          </div>
        </div>
        <h1 className="text-[#171312] dark:text-white text-4xl font-black mt-6 tracking-tight">Log In</h1>
        <p className="text-zinc-400 dark:text-zinc-500 font-semibold mt-2">Happy to see you again!</p>
      </div>

      {/* Form Section */}
      <div className="space-y-6">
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
          <div className="flex justify-between items-center px-1">
            <label className="text-sm font-extrabold text-[#171312] dark:text-zinc-300">Password</label>
            <button className="text-xs font-bold text-primary">Forgot?</button>
          </div>
          <div className="relative">
            <span className="material-symbols-outlined absolute left-5 top-1/2 -translate-y-1/2 text-zinc-400">lock</span>
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Enter your password"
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

        <button
          onClick={handleLogin}
          className="w-full h-16 bg-primary hover:bg-primary/90 text-white font-black text-xl rounded-3xl shadow-xl shadow-primary/20 flex items-center justify-center gap-3 transition-all active:scale-95"
        >
          Log In
          <span className="material-symbols-outlined font-bold">login</span>
        </button>

        <div className="text-center pt-4">
          <p className="text-zinc-500 font-semibold text-sm">
            Don't have an account? <button onClick={() => navigate('/signup')} className="text-primary font-bold underline underline-offset-4 decoration-2">Sign Up</button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
