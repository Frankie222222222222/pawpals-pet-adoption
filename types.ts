
export interface Pet {
  id: string;
  name: string;
  breed: string;
  location: string;
  age: string;
  sex: 'Male' | 'Female';
  weight: string;
  energy: 'Low' | 'Medium' | 'High';
  isVaccinated: boolean;
  isNeutered: boolean;
  isFriendly: boolean;
  about: string;
  images: string[];
  distance: string;
  category: 'Dogs' | 'Cats' | 'Rabbits';
  isFeatured?: boolean;
  status: 'Available' | 'Pending' | 'Adopted';
}

export interface UserPost {
  id: string;
  userName: string;
  userAvatar: string;
  timeAgo: string;
  image: string;
  caption: string;
  likes: string;
  comments: number;
  isFollowing: boolean;
}

export interface Application {
  id: string;
  petName: string;
  petImage: string;
  submittedDate: string;
  status: 'Reviewing' | 'Approved' | 'Rejected';
}
