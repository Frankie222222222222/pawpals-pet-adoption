
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getPetById } from '../services/petService';
import { Pet } from '../types';

const PetDetails: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [activeSlide, setActiveSlide] = useState(0);
  const [pet, setPet] = useState<Pet | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPet = async () => {
      if (!id) return;
      try {
        const data = await getPetById(id);
        setPet(data);
      } catch (error) {
        console.error("Failed to fetch pet", error);
      } finally {
        setLoading(false);
      }
    };
    fetchPet();
  }, [id]);

  if (loading) return <div className="p-10 text-center text-zinc-500">Loading...</div>;
  if (!pet) return <div className="p-10 text-center text-zinc-500">Pet not found</div>;

  const getStatusStyles = (status: string) => {
    switch (status) {
      case 'Available':
        return 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400';
      case 'Pending':
        return 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400';
      case 'Adopted':
        return 'bg-zinc-100 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400';
      default:
        return 'bg-blue-100 text-blue-700';
    }
  };

  return (
    <div className="flex flex-col bg-background-light dark:bg-background-dark min-h-screen">
      <nav className="sticky top-0 z-50 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md flex items-center justify-between px-4 h-16">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center justify-center size-10 rounded-full bg-white dark:bg-zinc-800 shadow-sm border border-zinc-100 dark:border-zinc-700"
        >
          <span className="material-symbols-outlined">arrow_back_ios_new</span>
        </button>
        <h2 className="text-lg font-bold tracking-tight text-[#171312] dark:text-white">Pet Details</h2>
        <button className="flex items-center justify-center size-10 rounded-full bg-white dark:bg-zinc-800 shadow-sm border border-zinc-100 dark:border-zinc-700">
          <span className="material-symbols-outlined text-primary filled-icon">favorite</span>
        </button>
      </nav>

      <main className="flex-1 pb-32">
        <div className="relative px-4 pt-2">
          <div className="flex gap-3 overflow-x-auto hide-scrollbar snap-x">
            {pet.images.map((img, idx) => (
              <div key={idx} className="shrink-0 w-[85%] snap-center">
                <div
                  className="aspect-[3/4] w-full bg-zinc-200 dark:bg-zinc-800 rounded-xl overflow-hidden bg-cover bg-center"
                  style={{ backgroundImage: `url('${img}')` }}
                />
              </div>
            ))}
          </div>
          <div className="flex justify-center gap-1.5 mt-4">
            {pet.images.map((_, idx) => (
              <div
                key={idx}
                className={`size-2 rounded-full transition-all ${idx === activeSlide ? 'bg-primary w-4' : 'bg-zinc-300 dark:bg-zinc-600'}`}
              />
            ))}
          </div>
        </div>

        <div className="px-4 pt-6">
          <div className="flex justify-between items-start">
            <div>
              <h1 className="text-4xl font-bold tracking-tight text-[#171312] dark:text-white">{pet.name}</h1>
              <div className="flex flex-col gap-2 mt-2">
                <p className="text-zinc-500 dark:text-zinc-400 text-lg flex items-center gap-1 font-semibold">
                  <span className="material-symbols-outlined text-sm">location_on</span>
                  {pet.location}
                </p>
                <div className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider w-fit ${getStatusStyles(pet.status || 'Available')}`}>
                  <span className="size-1.5 rounded-full bg-current"></span>
                  {pet.status || 'Available'}
                </div>
              </div>
            </div>
            <div className="bg-primary/10 text-primary px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider">
              {pet.breed}
            </div>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 px-4 mt-6">
          {pet.isVaccinated && (
            <div className="flex items-center gap-1.5 px-3 py-2 bg-white dark:bg-zinc-800 border border-zinc-100 dark:border-zinc-700 rounded-lg shadow-sm">
              <span className="material-symbols-outlined text-green-500 text-xl">verified_user</span>
              <span className="text-sm font-bold text-zinc-600 dark:text-zinc-300">Vaccinated</span>
            </div>
          )}
          {pet.isNeutered && (
            <div className="flex items-center gap-1.5 px-3 py-2 bg-white dark:bg-zinc-800 border border-zinc-100 dark:border-zinc-700 rounded-lg shadow-sm">
              <span className="material-symbols-outlined text-blue-500 text-xl">content_cut</span>
              <span className="text-sm font-bold text-zinc-600 dark:text-zinc-300">Neutered</span>
            </div>
          )}
          {pet.isFriendly && (
            <div className="flex items-center gap-1.5 px-3 py-2 bg-white dark:bg-zinc-800 border border-zinc-100 dark:border-zinc-700 rounded-lg shadow-sm">
              <span className="material-symbols-outlined text-yellow-500 text-xl">sentiment_very_satisfied</span>
              <span className="text-sm font-bold text-zinc-600 dark:text-zinc-300">Friendly</span>
            </div>
          )}
        </div>

        <div className="px-4 mt-8">
          <h3 className="text-xl font-black text-[#171312] dark:text-white mb-3 tracking-tight">About {pet.name}</h3>
          <p className="text-zinc-500 dark:text-zinc-400 leading-relaxed font-medium">
            {pet.about}
            <button className="text-primary font-black ml-1">Read More</button>
          </p>
        </div>

        <div className="px-4 mt-8">
          <div className="grid grid-cols-2 gap-4">
            {[
              { label: 'Age', value: pet.age },
              { label: 'Sex', value: pet.sex },
              { label: 'Weight', value: pet.weight },
              { label: 'Energy', value: pet.energy }
            ].map((stat) => (
              <div key={stat.label} className="p-4 bg-white dark:bg-zinc-800 rounded-2xl border border-zinc-100 dark:border-zinc-700 shadow-sm">
                <p className="text-[10px] text-zinc-400 uppercase tracking-widest font-black">{stat.label}</p>
                <p className="text-lg font-black text-[#171312] dark:text-white mt-1">{stat.value}</p>
              </div>
            ))}
          </div>
        </div>
      </main>

      <div className="fixed bottom-0 left-0 right-0 max-w-[480px] mx-auto bg-white/90 dark:bg-background-dark/90 backdrop-blur-xl border-t border-zinc-100 dark:border-zinc-800 px-4 pt-4 pb-8 flex gap-4 z-40">
        <button className="flex items-center justify-center size-14 rounded-2xl bg-primary/10 text-primary border border-primary/20 shrink-0">
          <span className="material-symbols-outlined">chat_bubble</span>
        </button>
        <button
          onClick={() => navigate(`/application?petId=${pet.id}`)}
          disabled={pet.status === 'Adopted'}
          className={`flex-1 font-black text-lg rounded-2xl flex items-center justify-center gap-2 shadow-lg active:scale-95 transition-all ${pet.status === 'Adopted'
            ? 'bg-zinc-300 text-zinc-500 cursor-not-allowed shadow-none'
            : 'bg-primary text-white shadow-primary/25'
            }`}
        >
          {pet.status === 'Adopted' ? 'Already Adopted' : 'Adopt Me'}
          <span className="material-symbols-outlined font-bold">pets</span>
        </button>
      </div>
    </div>
  );
};

export default PetDetails;
