
import React from 'react';
import { useNavigate } from 'react-router-dom';

const Onboarding: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col min-h-screen px-6 pb-12 bg-pattern">
      <div className="flex items-center py-4 justify-between bg-transparent">
        <div className="text-primary flex size-10 shrink-0 items-center justify-center bg-primary/10 rounded-full">
          <span className="material-symbols-outlined">pets</span>
        </div>
        <h2 className="text-charcoal dark:text-white text-base font-bold leading-tight tracking-tight flex-1 text-center pr-10">Paws & Hearts</h2>
      </div>

      <main className="flex-1 flex flex-col pt-4">
        <div className="relative mb-8">
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-blue-400/10 rounded-full blur-3xl"></div>
          <div className="relative overflow-hidden rounded-xl aspect-[4/5] w-full shadow-2xl border-4 border-white dark:border-zinc-800">
            <div 
              className="w-full h-full bg-center bg-no-repeat bg-cover" 
              style={{ backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuBKEjD0k5erPMdZZOjkxE1_K3egQQewViJtS5hx8N2HIJJ6lPiJVGGIIJND4Uv5cwr7iABAT68alvm-ye6tSqt2GdXit6lUfINzZyWYBW5WkvZAGZz-kq5dYl6sd5wiB_VxtGNSPbUsOXdFTouTaJM2GbKV84fCKlk-8vjpbF-cBAypeI_qHtngVNZJu3kL7LUb4NYJaniqjrAKPDptGDJRSwYNOKmopk9b2s_fJDZJ060fD0ROrH3Y0WwWhX1w5uF4EbEoBFxrtg0')` }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
          </div>
          
          <div className="absolute -bottom-4 -left-4 bg-white dark:bg-zinc-800 p-3 rounded-xl shadow-lg flex items-center gap-3">
            <div className="bg-primary/10 p-2 rounded-lg">
              <span className="material-symbols-outlined text-primary">favorite</span>
            </div>
            <div className="pr-2">
              <p className="text-[10px] text-zinc-500 uppercase tracking-widest font-bold">Adopted Today</p>
              <p className="text-xs font-bold dark:text-white">Buddy & Luna</p>
            </div>
          </div>
        </div>

        <div className="flex-grow flex flex-col items-center text-center">
          <h1 className="text-charcoal dark:text-white tracking-tight text-[32px] font-bold leading-[1.1] mb-4">
            Find Your New <br/><span className="text-primary">Best Friend</span>
          </h1>
          <p className="text-zinc-500 dark:text-zinc-400 text-base font-medium leading-relaxed max-w-[280px]">
            Every pet deserves a loving home. Join our community and make a lasting difference in an animal's life today.
          </p>
        </div>

        <div className="mt-10 space-y-4 w-full">
          <button 
            onClick={() => navigate('/signup')}
            className="group flex w-full cursor-pointer items-center justify-center overflow-hidden rounded-xl h-14 bg-primary hover:bg-primary/90 text-white text-lg font-bold transition-all shadow-lg active:scale-95"
          >
            <span>Get Started</span>
            <span className="material-symbols-outlined ml-2 transition-transform group-hover:translate-x-1">arrow_forward</span>
          </button>
          <button 
            onClick={() => navigate('/login')}
            className="w-full py-3 flex items-center justify-center text-zinc-600 dark:text-zinc-400 font-semibold text-sm active:scale-95 transition-transform"
          >
            Already have an account? <span className="text-primary ml-1 underline underline-offset-4 decoration-2">Log In</span>
          </button>
        </div>

        <div className="flex justify-center mt-8">
          <div className="flex gap-1.5">
            <div className="w-8 h-1.5 rounded-full bg-primary"></div>
            <div className="w-2 h-1.5 rounded-full bg-primary/20"></div>
            <div className="w-2 h-1.5 rounded-full bg-primary/20"></div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Onboarding;
