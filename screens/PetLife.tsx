
import React, { useState, useEffect } from 'react';
import { getPosts } from '../services/postService';
import { UserPost } from '../types';

const PetLife: React.FC = () => {
  const [posts, setPosts] = useState<UserPost[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const data = await getPosts();
        setPosts(data);
      } catch (error) {
        console.error("Failed to load posts", error);
      } finally {
        setLoading(false);
      }
    };
    fetchPosts();
  }, []);

  return (
    <div className="min-h-screen bg-white dark:bg-[#201512]">
      <header className="sticky top-0 z-30 bg-white/80 dark:bg-[#201512]/80 backdrop-blur-md px-4 py-3 border-b border-[#f4f1f0] dark:border-[#352a28] flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="size-8 bg-primary rounded-lg flex items-center justify-center">
            <span className="material-symbols-outlined text-white text-xl">pets</span>
          </div>
          <h1 className="text-xl font-bold tracking-tight text-[#171312] dark:text-white">Pet Life</h1>
        </div>
        <div className="flex items-center gap-3">
          <button className="p-2 rounded-full hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors">
            <span className="material-symbols-outlined text-2xl">search</span>
          </button>
          <div className="relative">
            <button className="p-2 rounded-full hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors">
              <span className="material-symbols-outlined text-2xl">notifications</span>
            </button>
            <span className="absolute top-2 right-2 size-2 bg-primary rounded-full border-2 border-white dark:border-[#201512]"></span>
          </div>
        </div>
      </header>

      <nav className="bg-white dark:bg-[#201512] sticky top-14 z-20">
        <div className="flex px-4 gap-6 border-b border-[#f4f1f0] dark:border-[#352a28]">
          {['For You', 'Following', 'Stories'].map((tab, idx) => (
            <button key={tab} className={`py-3 ${idx === 0 ? 'border-b-2 border-primary' : ''}`}>
              <p className={`text-sm font-bold ${idx === 0 ? 'text-primary' : 'text-[#866b65] dark:text-[#a08b86]'}`}>{tab}</p>
            </button>
          ))}
        </div>
      </nav>

      <main className="flex-1 pb-24">
        {loading ? <div className="p-4 text-center">Loading...</div> : posts.map(post => (
          <article key={post.id} className="bg-white dark:bg-[#2a1f1d] mb-4 overflow-hidden border-b border-zinc-100 dark:border-zinc-800 last:border-0">
            <div className="flex items-center justify-between px-4 py-3">
              <div className="flex items-center gap-3">
                <div className="size-10 rounded-full border-2 border-teal-accent overflow-hidden">
                  <div className="w-full h-full bg-center bg-cover" style={{ backgroundImage: `url('${post.userAvatar}')` }} />
                </div>
                <div>
                  <p className="text-sm font-bold leading-none">{post.userName}</p>
                  <p className="text-[12px] text-[#866b65] dark:text-[#a08b86] mt-1">{post.timeAgo}</p>
                </div>
              </div>
              <button className={`px-4 py-1.5 rounded-full text-xs font-bold transition-colors ${post.isFollowing ? 'bg-primary/10 text-primary' : 'bg-primary text-white'
                }`}>
                {post.isFollowing ? 'Following' : 'Follow'}
              </button>
            </div>

            <div className="px-2">
              <div className="w-full aspect-square rounded-xl bg-center bg-cover shadow-sm" style={{ backgroundImage: `url('${post.image}')` }} />
            </div>

            <div className="px-4 py-2 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <button className="flex items-center gap-1.5 text-[#171312] dark:text-white">
                  <span className="material-symbols-outlined filled-icon text-primary">favorite</span>
                  <span className="text-sm font-semibold">{post.likes}</span>
                </button>
                <button className="flex items-center gap-1.5 text-[#866b65] dark:text-[#a08b86]">
                  <span className="material-symbols-outlined">chat_bubble</span>
                  <span className="text-sm font-semibold">{post.comments}</span>
                </button>
                <button className="flex items-center gap-1.5 text-[#866b65] dark:text-[#a08b86]">
                  <span className="material-symbols-outlined">share</span>
                </button>
              </div>
              <button className="text-[#866b65] dark:text-[#a08b86]">
                <span className="material-symbols-outlined">bookmark</span>
              </button>
            </div>

            <div className="px-4 pb-4">
              <p className="text-sm leading-relaxed">
                <span className="font-bold">{post.userName}</span> {post.caption}
              </p>
              <button className="text-xs text-[#866b65] dark:text-[#a08b86] mt-2 font-medium">View all comments</button>
            </div>
          </article>
        ))}
      </main>

      <button className="fixed bottom-24 right-6 size-14 bg-primary text-white rounded-full shadow-lg shadow-primary/40 flex items-center justify-center active:scale-95 transition-transform z-50">
        <span className="material-symbols-outlined text-3xl">add</span>
      </button>
    </div>
  );
};

export default PetLife;
