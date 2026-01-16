
import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { getPetById } from '../services/petService';
import { submitApplication as submitApplicationService } from '../services/applicationService';
import { Pet } from '../types';

const Application: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const petId = searchParams.get('petId');

  const [step, setStep] = useState(1);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [selectedPet, setSelectedPet] = useState<Pet | null>(null);

  useEffect(() => {
    const fetchPet = async () => {
      if (petId) {
        const pet = await getPetById(petId);
        if (pet) setSelectedPet(pet);
      }
    };
    fetchPet();
  }, [petId]);

  // Form State
  const [housing, setHousing] = useState('apartment');
  const [hasPets, setHasPets] = useState('no');
  const [experience, setExperience] = useState('first');
  const [phone, setPhone] = useState('');

  const handleNext = () => {
    if (step < 3) {
      setStep(step + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      submitApplication();
    }
  };

  const submitApplication = async () => {
    if (!selectedPet) return;

    // In a real app we'd pass the form data too (housing, experience, phone)
    // For this MVP we just link the pet.
    const success = await submitApplicationService(selectedPet.id);
    if (success) {
      setIsSubmitted(true);
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1);
    } else {
      navigate(-1);
    }
  };

  if (isSubmitted) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen px-8 text-center bg-[#fdfdfb] dark:bg-background-dark">
        <div className="bg-primary/10 p-8 rounded-full mb-8 animate-in zoom-in duration-500">
          <span className="material-symbols-outlined text-primary text-7xl filled-icon">check_circle</span>
        </div>
        <h2 className="text-3xl font-black mb-4 text-[#171312] dark:text-white tracking-tight">Application Sent!</h2>
        <p className="text-zinc-500 dark:text-zinc-400 mb-10 leading-relaxed font-medium">
          Your adoption application for <span className="text-primary font-bold">{selectedPet?.name || 'your new friend'}</span> has been received. Our team will contact you soon!
        </p>
        <button
          onClick={() => navigate('/profile')}
          className="w-full bg-primary text-white font-black py-5 rounded-2xl shadow-xl shadow-primary/20 active:scale-[0.98] transition-all text-lg"
        >
          Track My Application
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen bg-[#fdfdfb] dark:bg-background-dark overflow-y-auto pb-12">
      {/* Top Nav */}
      <div className="sticky top-0 z-50 bg-[#fdfdfb]/90 dark:bg-background-dark/90 backdrop-blur-md px-4 py-4 flex items-center justify-between">
        <button onClick={handleBack} className="w-12 h-12 flex items-center justify-center rounded-full bg-white dark:bg-zinc-800 shadow-sm border border-zinc-100 dark:border-zinc-700">
          <span className="material-symbols-outlined text-primary text-2xl">
            {step === 1 ? 'close' : 'arrow_back_ios'}
          </span>
        </button>
        <h2 className="text-[#171312] dark:text-white text-lg font-black tracking-tight">Adoption Application</h2>
        <button className="w-12 text-primary font-black text-sm uppercase tracking-widest">Save</button>
      </div>

      {/* Progress Indicator */}
      <div className="px-6 pt-6 pb-2">
        <div className="flex justify-between items-end mb-3">
          <div>
            <p className="text-[10px] font-black uppercase tracking-widest text-primary/70">
              STEP {step} OF 3
            </p>
            <p className="text-[#171312] dark:text-white text-xl font-black mt-1 tracking-tight">
              {step === 1 && 'Environment & Lifestyle'}
              {step === 2 && 'Experience'}
              {step === 3 && 'Contact Info'}
            </p>
          </div>
          <p className="text-[#171312] dark:text-white text-sm font-black">
            {Math.round((step / 3) * 100)}%
          </p>
        </div>
        <div className="h-2.5 w-full bg-zinc-100 dark:bg-zinc-800 rounded-full overflow-hidden">
          <div
            className="h-full bg-primary transition-all duration-700 ease-out shadow-[0_0_10px_rgba(250,198,56,0.3)]"
            style={{ width: `${(step / 3) * 100}%` }}
          />
        </div>
      </div>

      {/* Content Area */}
      <div className="flex-1 px-6 pt-8">
        {step === 1 && (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="pb-8">
              <div className="bg-primary/10 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 shadow-sm border border-primary/10">
                <span className="material-symbols-outlined text-primary text-3xl">apartment</span>
              </div>
              <h1 className="text-[#171312] dark:text-white text-3xl font-black leading-tight mb-3 tracking-tight">
                Tell us about your home
              </h1>
              <p className="text-zinc-500 dark:text-zinc-400 text-sm leading-relaxed font-medium">
                This helps us match you with a pet that will thrive in your specific living environment.
              </p>
            </div>

            <div className="space-y-8">
              <div>
                <h3 className="text-[#171312] dark:text-white text-lg font-black mb-4">What type of home do you live in?</h3>
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { id: 'apartment', label: 'Apartment', icon: 'apartment' },
                    { id: 'house', label: 'House', icon: 'home' }
                  ].map(opt => (
                    <button
                      key={opt.id}
                      onClick={() => setHousing(opt.id)}
                      className={`flex flex-col gap-3 p-6 rounded-3xl border-2 transition-all text-left group active:scale-95 ${housing === opt.id ? 'border-primary bg-primary/5 shadow-md shadow-primary/5' : 'border-zinc-100 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-sm'
                        }`}
                    >
                      <div className={`size-10 rounded-xl flex items-center justify-center transition-colors ${housing === opt.id ? 'bg-primary text-white' : 'bg-zinc-50 dark:bg-zinc-800 text-zinc-400'}`}>
                        <span className="material-symbols-outlined text-2xl">{opt.icon}</span>
                      </div>
                      <span className="font-black text-base text-[#171312] dark:text-white">{opt.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-[#171312] dark:text-white text-lg font-black mb-4">Are there other pets?</h3>
                <div className="flex gap-2 bg-zinc-100 dark:bg-zinc-900 p-1.5 rounded-2xl">
                  {[
                    { id: 'no', label: "No, I'm alone" },
                    { id: 'yes', label: "Yes, I have others" }
                  ].map(val => (
                    <button
                      key={val.id}
                      onClick={() => setHasPets(val.id)}
                      className={`flex-1 py-3.5 rounded-xl text-sm font-black transition-all ${hasPets === val.id ? 'bg-white dark:bg-zinc-800 text-primary shadow-sm' : 'text-zinc-400 dark:text-zinc-500'
                        }`}
                    >
                      {val.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="pb-8">
              <div className="bg-primary/10 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 shadow-sm border border-primary/10">
                <span className="material-symbols-outlined text-primary text-3xl">psychology</span>
              </div>
              <h1 className="text-[#171312] dark:text-white text-3xl font-black leading-tight mb-3 tracking-tight">
                Your Experience
              </h1>
              <p className="text-zinc-500 dark:text-zinc-400 text-sm leading-relaxed font-medium">
                We want to ensure you're prepared for the unique needs of your new companion.
              </p>
            </div>

            <div className="space-y-4">
              {[
                { id: 'first', label: 'First-time owner', desc: "I haven't owned pets before", icon: 'history_edu' },
                { id: 'experienced', label: 'Experienced', desc: 'I have experience with pets', icon: 'school' }
              ].map(opt => (
                <button
                  key={opt.id}
                  onClick={() => setExperience(opt.id)}
                  className={`w-full p-6 rounded-3xl border-2 text-left flex items-center gap-5 transition-all active:scale-[0.98] ${experience === opt.id ? 'border-primary bg-primary/5 shadow-md shadow-primary/5' : 'border-zinc-100 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-sm'
                    }`}
                >
                  <div className={`size-12 rounded-2xl flex items-center justify-center transition-colors ${experience === opt.id ? 'bg-primary text-white' : 'bg-zinc-50 dark:bg-zinc-800 text-zinc-400'}`}>
                    <span className="material-symbols-outlined">{opt.icon}</span>
                  </div>
                  <div className="flex-1">
                    <p className="font-black text-lg text-[#171312] dark:text-white">{opt.label}</p>
                    <p className="text-sm font-semibold text-zinc-400">{opt.desc}</p>
                  </div>
                  <div className={`size-6 rounded-full border-2 flex items-center justify-center transition-colors ${experience === opt.id ? 'border-primary' : 'border-zinc-200 dark:border-zinc-700'}`}>
                    <div className={`size-3 bg-primary rounded-full transition-opacity ${experience === opt.id ? 'opacity-100' : 'opacity-0'}`} />
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="pb-8">
              <div className="bg-primary/10 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 shadow-sm border border-primary/10">
                <span className="material-symbols-outlined text-primary text-3xl">call</span>
              </div>
              <h1 className="text-[#171312] dark:text-white text-3xl font-black leading-tight mb-3 tracking-tight">
                Contact Info
              </h1>
              <p className="text-zinc-500 dark:text-zinc-400 text-sm leading-relaxed font-medium">
                Last step! We'll use this to get in touch with you.
              </p>
            </div>

            <div className="space-y-6">
              <div className="space-y-2">
                <label className="text-sm font-black text-[#171312] dark:text-zinc-300 ml-1 uppercase tracking-widest text-[10px]">Phone Number</label>
                <div className="relative">
                  <span className="material-symbols-outlined absolute left-5 top-1/2 -translate-y-1/2 text-zinc-400">phone</span>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full h-16 pl-14 pr-4 bg-white dark:bg-zinc-900 border-none rounded-3xl shadow-sm text-base focus:ring-2 focus:ring-primary outline-none"
                    placeholder="(555) 000-0000"
                  />
                </div>
              </div>
              <div className="p-5 bg-primary/5 rounded-2xl border border-primary/10">
                <p className="text-xs text-zinc-500 leading-relaxed font-semibold">
                  By clicking submit, you agree to our terms of service. Our team will verify the details and reach out for a virtual home check.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Submit Button */}
        <div className="mt-12">
          <button
            onClick={handleNext}
            className="w-full h-16 bg-primary text-white font-black text-lg rounded-2xl shadow-xl shadow-primary/20 flex items-center justify-center gap-3 active:scale-95 transition-all group"
          >
            {step === 3 ? 'Send Application' : 'Continue to Next Step'}
            <span className="material-symbols-outlined font-bold transition-transform group-hover:translate-x-1">arrow_forward</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Application;
