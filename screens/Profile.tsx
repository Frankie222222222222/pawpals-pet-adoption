
import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { getUserApplications } from '../services/applicationService';
import { Application } from '../types';

const Profile: React.FC = () => {
  const navigate = useNavigate();
  const applicationsRef = useRef<HTMLDivElement>(null);
  const [userName, setUserName] = useState('Alex Johnson');
  const [applications, setApplications] = useState<Application[]>([]);

  useEffect(() => {
    // Sync User Name
    const storedName = localStorage.getItem('userName');
    if (storedName) {
      setUserName(storedName);
    }

    // Sync Applications
    const fetchApplications = async () => {
      const apps = await getUserApplications();
      setApplications(apps);
    };
    fetchApplications();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('userName');
    navigate('/');
  };

  const scrollToApplications = () => {
    applicationsRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#fdfdfb] dark:bg-background-dark pb-32">
      {/* Header */}
      <div className="flex items-center p-4 justify-between sticky top-0 z-10 bg-[#fdfdfb]/80 dark:bg-background-dark/80 backdrop-blur-md">
        <button onClick={() => navigate('/discovery')} className="text-[#171312] dark:text-white flex size-12 items-center">
          <span className="material-symbols-outlined text-3xl">chevron_left</span>
        </button>
        <h2 className="text-[#171312] dark:text-white text-xl font-black flex-1 text-center tracking-tight">My Profile</h2>
        <div className="flex w-12 items-center justify-end">
          <button className="text-primary active:scale-90 transition-transform">
            <span className="material-symbols-outlined text-2xl">settings</span>
          </button>
        </div>
      </div>

      {/* User Info */}
      <div className="flex flex-col items-center gap-4 mt-8">
        <div className="relative group">
          <div
            className="size-32 rounded-full border-[6px] border-white dark:border-zinc-800 shadow-2xl bg-cover bg-center transition-transform group-hover:scale-105 duration-300"
            style={{ backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuA73DQ_tCva9KAtc1vQT6A8-r3tIn2hd0UU9t-YGfvARPbYpCVAxORnk7vFei9sbd2gVMT_M07bd9nMW4QWmUqDEtSJYwZuc6IG4hTgi82A1-Qv45ehcRE8JxV3nntD3OOgZovSFXHbSBxMQlVpr5qAMFT36nvbGKqkq5B7cY2Y-1Ara1OOPGp5G0Ok2Q_KDxtJGwbJSxGS12JevqrhOPU8Z0QZvKxWcpUuZ3s0E8ZSYtieM99dzw1utFX6zbj9IShO2fEQO-nPu10')` }}
          />
          <div className="absolute bottom-1 right-1 size-8 bg-primary rounded-full border-4 border-white dark:border-zinc-800 flex items-center justify-center shadow-lg">
            <span className="material-symbols-outlined text-white text-base">edit</span>
          </div>
        </div>
        <div className="text-center px-4">
          <h1 className="text-[#171312] dark:text-white text-3xl font-black tracking-tight truncate max-w-xs">{userName}</h1>
          <p className="text-zinc-400 dark:text-zinc-500 font-bold mt-1 text-sm">Pet Enthusiast • Member since Oct 2023</p>
        </div>
      </div>

      {/* Stats Row */}
      <div className="flex px-4 gap-4 my-10">
        {[
          { count: 12, label: 'SAVED', onClick: () => { } },
          { count: applications.length, label: 'APPLICATIONS', onClick: scrollToApplications },
          { count: 1, label: 'POSTINGS', onClick: () => { } }
        ].map(stat => (
          <button
            key={stat.label}
            onClick={stat.onClick}
            className="flex-1 bg-white dark:bg-zinc-900 py-6 rounded-3xl shadow-[0_10px_30px_rgba(0,0,0,0.02)] border border-zinc-100/50 dark:border-zinc-800 flex flex-col items-center active:scale-[0.97] transition-all"
          >
            <span className="text-primary font-black text-3xl">{stat.count}</span>
            <span className="text-[10px] text-zinc-400 dark:text-zinc-500 uppercase tracking-widest font-black mt-2 text-center px-1">{stat.label}</span>
          </button>
        ))}
      </div>

      {/* My Applications Section */}
      <div ref={applicationsRef} className="flex items-center justify-between px-6 pb-4 scroll-mt-20">
        <h3 className="text-[#171312] dark:text-white text-xl font-black tracking-tight">My Applications</h3>
        <button className="text-primary text-xs font-black uppercase tracking-widest">View All</button>
      </div>

      <div className="flex flex-col gap-4 px-4 mb-10">
        {applications.length > 0 ? applications.map(app => (
          <div key={app.id} className="flex items-center gap-4 bg-white dark:bg-zinc-900 p-4 rounded-3xl border border-zinc-100/50 dark:border-zinc-800 shadow-sm justify-between group active:scale-[0.99] transition-all">
            <div className="flex items-center gap-4 overflow-hidden">
              <div
                className="size-16 rounded-2xl bg-cover bg-center shrink-0 border border-zinc-50 dark:border-zinc-800"
                style={{ backgroundImage: `url('${app.petImage}')` }}
              />
              <div className="flex flex-col gap-1 overflow-hidden">
                <p className="text-[#171312] dark:text-white text-lg font-black truncate tracking-tight">{app.petName}</p>
                <p className="text-zinc-400 dark:text-zinc-500 text-[11px] font-bold">
                  Submitted {app.submittedDate} • {app.status}
                </p>
              </div>
            </div>
            <div className={`flex items-center gap-2 px-3 py-1.5 rounded-full shrink-0 ${app.status === 'Approved' ? 'bg-emerald-50 dark:bg-emerald-900/10' : 'bg-amber-50 dark:bg-amber-900/10'
              }`}>
              <div className={`size-1.5 rounded-full ${app.status === 'Approved' ? 'bg-emerald-500' : 'bg-amber-500'}`} />
              <span className={`text-[9px] font-black uppercase tracking-widest ${app.status === 'Approved' ? 'text-emerald-700 dark:text-emerald-400' : 'text-amber-700 dark:text-amber-400'
                }`}>{app.status}</span>
            </div>
          </div>
        )) : (
          <div className="bg-white dark:bg-zinc-900 p-10 rounded-3xl border border-dashed border-zinc-200 dark:border-zinc-800 text-center">
            <p className="text-zinc-400 font-bold italic">No applications found.</p>
          </div>
        )}
      </div>

      {/* Account Actions Section */}
      <div className="px-6 pb-4">
        <h3 className="text-[#171312] dark:text-white text-xl font-black tracking-tight">Account Actions</h3>
      </div>

      <div className="flex flex-col gap-3 px-4 mb-12">
        <button className="flex items-center justify-between w-full p-5 bg-white dark:bg-zinc-900 rounded-3xl border border-zinc-100/50 dark:border-zinc-800 shadow-sm active:scale-[0.98] transition-all group text-left">
          <div className="flex items-center gap-4">
            <div className="bg-primary/10 p-3 rounded-2xl text-primary group-hover:bg-primary group-hover:text-white transition-colors">
              <span className="material-symbols-outlined text-2xl">favorite</span>
            </div>
            <div>
              <p className="font-black text-base text-[#171312] dark:text-white">Saved Pets</p>
              <p className="text-[11px] text-zinc-400 font-bold uppercase tracking-wider">View your wishlist</p>
            </div>
          </div>
          <span className="material-symbols-outlined text-zinc-300">chevron_right</span>
        </button>

        <button
          onClick={handleLogout}
          className="flex items-center justify-between w-full p-5 bg-white dark:bg-zinc-900 rounded-3xl border border-zinc-100/50 dark:border-zinc-800 shadow-sm active:scale-[0.98] transition-all group text-left"
        >
          <div className="flex items-center gap-4">
            <div className="bg-red-50 dark:bg-red-900/10 p-3 rounded-2xl text-red-500 group-hover:bg-red-500 group-hover:text-white transition-colors">
              <span className="material-symbols-outlined text-2xl">logout</span>
            </div>
            <div>
              <p className="font-black text-base text-[#171312] dark:text-white">Log Out</p>
              <p className="text-[11px] text-zinc-400 font-bold uppercase tracking-wider">Sign out of your account</p>
            </div>
          </div>
          <span className="material-symbols-outlined text-zinc-300">chevron_right</span>
        </button>
      </div>
    </div>
  );
};

export default Profile;
