
import { supabase } from '../lib/supabase';
import { UserPost } from '../types';

export const getPosts = async (): Promise<UserPost[]> => {
    const { data, error } = await supabase
        .from('posts')
        .select('*')
        .order('created_at', { ascending: false });

    if (error) {
        console.error('Error fetching posts:', error);
        return [];
    }

    return data.map((post: any) => ({
        id: post.id,
        userName: post.user_name,
        userAvatar: post.user_avatar,
        timeAgo: calculateTimeAgo(post.created_at), // Helper function needed or just use raw string if matches? schema puts timestamp. Frontend expects string "2 hours ago".
        image: post.image,
        caption: post.caption,
        likes: post.likes.toString(), // Frontend expects string like '1.2k' or just plain string
        comments: post.comments,
        isFollowing: post.is_following,
    }));
};

function calculateTimeAgo(dateString: string): string {
    const date = new Date(dateString);
    const now = new Date();
    const seconds = Math.floor((now.getTime() - date.getTime()) / 1000);

    let interval = seconds / 31536000;
    if (interval > 1) return Math.floor(interval) + " years ago";

    interval = seconds / 2592000;
    if (interval > 1) return Math.floor(interval) + " months ago";

    interval = seconds / 86400;
    if (interval > 1) return Math.floor(interval) + " days ago";

    interval = seconds / 3600;
    if (interval > 1) return Math.floor(interval) + " hours ago";

    interval = seconds / 60;
    if (interval > 1) return Math.floor(interval) + " minutes ago";

    return Math.floor(seconds) + " seconds ago";
}
