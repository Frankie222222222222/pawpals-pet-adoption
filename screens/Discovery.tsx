import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getPets } from '../services/petService';
import { Pet } from '../types';

const Discovery: React.FC = () => {
  const navigate = useNavigate();
  const [activeCategory, setActiveCategory] = useState('All');
  const [userName, setUserName] = useState('Sarah');
  const [pets, setPets] = useState<Pet[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedName = localStorage.getItem('userName');
    if (storedName) {
      setUserName(storedName);
    }

    const fetchPets = async () => {
      try {
        const data = await getPets();
        setPets(data);
      } catch (error) {
        console.error("Failed to load pets", error);
      } finally {
        setLoading(false);
      }
    };
    fetchPets();
  }, []);

  const filteredPets = activeCategory === 'All'
    ? pets
    : pets.filter(p => p.category === activeCategory);

  const categories = [
    { label: 'All', icon: 'pets' },
    { label: 'Rabbits', icon: 'cruelty_free' },
    { label: 'Cats', icon: 'potted_plant' },
    { label: 'Dogs', icon: 'sound_detection_dog_barking' }
  ];

  return (
    <div className="min-h-screen pb-24 bg-[#fdfdfb] dark:bg-background-dark">
      {/* Header Section from Screenshot */}
      <header className="sticky top-0 z-50 bg-[#fdfdfb]/90 dark:bg-background-dark/90 backdrop-blur-md px-4 pt-6 pb-4">
        <div className="flex items-center justify-between">
          <button
            onClick={() => navigate('/profile')}
            className="flex items-center gap-4 active:scale-95 transition-transform"
          >
            <div className="relative">
              <div
                className="size-12 rounded-full border-2 border-primary overflow-hidden shadow-sm w-full h-full bg-cover bg-center"
                style={{ backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuA73DQ_tCva9KAtc1vQT6A8-r3tIn2hd0UU9t-YGfvARPbYpCVAxORnk7vFei9sbd2gVMT_M07bd9nMW4QWmUqDEtSJYwZuc6IG4hTgi82A1-Qv45ehcRE8JxV3nntD3OOgZovSFXHbSBxMQlVpr5qAMFT36nvbGKqkq5B7cY2Y-1Ara1OOPGp5G0Ok2Q_KDxtJGwbJSxGS12JevqrhOPU8Z0QZvKxWcpUuZ3s0E8ZSYtieM99dzw1utFX6zbj9IShO2fEQO-nPu10')` }}
              />
              <div className="absolute inset-0 rounded-full border-2 border-primary/20"></div>
            </div>
            <div className="text-left">
              <p className="text-xs text-[#866b65] dark:text-zinc-400 font-bold">Welcome back,</p>
              <h1 className="text-[#171312] dark:text-white text-xl font-black leading-none mt-0.5">Hi {userName} 👋</h1>
            </div>
          </button>
          <button className="size-12 flex items-center justify-center rounded-full bg-white dark:bg-zinc-800 shadow-sm border border-zinc-100 dark:border-zinc-700">
            <span className="material-symbols-outlined text-[#171312] dark:text-white">notifications</span>
          </button>
        </div>
      </header>

      {/* Search Bar */}
      <div className="px-4 py-2">
        <div className="flex items-center gap-3">
          <div className="flex flex-1 items-center rounded-2xl bg-white dark:bg-zinc-800 shadow-sm border border-zinc-100 dark:border-zinc-700 h-14">
            <span className="material-symbols-outlined text-primary ml-4">search</span>
            <input
              className="flex-1 border-none bg-transparent focus:outline-0 focus:ring-0 text-[#171312] dark:text-white px-3 font-semibold"
              placeholder="Search for a new friend..."
            />
          </div>
          <button className="size-14 flex items-center justify-center rounded-2xl bg-primary text-white shadow-xl shadow-primary/20">
            <span className="material-symbols-outlined">tune</span>
          </button>
        </div>
      </div>

      {/* Categories */}
      <div className="flex gap-3 px-4 py-6 overflow-x-auto hide-scrollbar">
        {categories.map((cat) => (
          <button
            key={cat.label}
            onClick={() => setActiveCategory(cat.label)}
            className={`flex h-11 shrink-0 items-center gap-x-2 rounded-2xl px-5 transition-all ${activeCategory === cat.label
              ? 'bg-primary text-white shadow-lg shadow-primary/20'
              : 'bg-white dark:bg-zinc-800 text-[#171312] dark:text-white border border-zinc-100 dark:border-zinc-700'
              }`}
          >
            <span className="material-symbols-outlined text-xl">{cat.icon}</span>
            <p className="text-sm font-black">{cat.label}</p>
          </button>
        ))}
      </div>

      {/* Discovery Section Title */}
      <div className="flex items-center justify-between px-4 pb-4">
        <h3 className="text-[#171312] dark:text-white text-2xl font-black tracking-tight">Discovery</h3>
        <button className="text-primary text-sm font-bold">View map</button>
      </div>

      {/* Pet Grid */}
      <div className="masonry-grid px-4 pb-8">
        {filteredPets.map((pet, idx) => (
          <div
            key={pet.id}
            onClick={() => navigate(`/pet/${pet.id}`)}
            className={`flex flex-col gap-3 group cursor-pointer ${idx % 2 !== 0 ? 'mt-6' : ''}`}
          >
            <div className={`relative rounded-3xl overflow-hidden shadow-sm ${idx % 2 !== 0 ? 'aspect-[4/6]' : 'aspect-[4/5]'}`}>
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform group-hover:scale-110 duration-700"
                style={{ backgroundImage: `url('${pet.images[0]}')` }}
              />
              <div className="absolute top-4 right-4 z-10">
                <button className="size-9 flex items-center justify-center rounded-full bg-white/30 backdrop-blur-md text-white border border-white/30">
                  <span className="material-symbols-outlined text-xl">favorite</span>
                </button>
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
            </div>
            <div className="px-2">
              <h4 className="text-[#171312] dark:text-white text-lg font-black">{pet.name}</h4>
              <div className="flex items-center justify-between mt-1">
                <p className="text-zinc-400 dark:text-zinc-500 text-xs font-bold">{pet.age} • {pet.sex}</p>
                <div className="flex items-center text-primary font-black text-[10px] uppercase tracking-wider">
                  <span className="material-symbols-outlined text-xs mr-1">location_on</span> {pet.distance}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Discovery;
