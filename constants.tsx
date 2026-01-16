
import { Pet, UserPost, Application } from './types';

export const PETS_DATA: Pet[] = [
  {
    id: 'max-1',
    name: 'Max',
    breed: 'Golden Retriever',
    location: 'San Francisco, CA',
    age: '2 Years',
    sex: 'Male',
    weight: '28 kg',
    energy: 'High',
    isVaccinated: true,
    isNeutered: true,
    isFriendly: true,
    about: 'Max is a gentle soul who loves belly rubs and long walks in the park. He\'s been waiting for his forever home for 3 months now. He is excellent with children and other dogs. Max is looking for an active family who can provide him with the love and attention he deserves.',
    images: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBY6pdrvIhmx8CkzGs8_b2NtBkbjmcJSXW21chqXgRdyM5kOV_9iS2vhKmHWkEd0XaIOT7IXN_Ub1O9zPkk0mmqCB9bLqSi_Qe52WZitazbl0CjExdf2uRJYM9N3ps_pchfIa5tm7KTUvxejjtl75WRVjl1VrFNo1AlxG784tlJG7CnGJWdYlfSCiw2aH-jzTYoGKoy4NHYmOP56efZuUstvNkxHD4nWy0ORCdbJ7mIrbvoHZl6TK7ait6gDhmT3ahNnwzmO2h8u7E',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBLzW0qLdcE2PmskNa1XFJvy25mQ0jzuFE-lNPNs6AyYRPslIDbYPwJgyJQgBbKSoWTgQztSfyWoE-06ZGXxZfYeIZ9RdWK5e-_SBT1yj24hh5rn6ItzbWVqHBZZUmdhHT1JnGbIpMnpoI-5SADoP1YZDyLLrEP9adgAqbVtOk_M244AlIsNwggf0nX0ku3ZBF5UG6b4JnLVoo3wxeQt9nukV1Az3XQZGOtlyz9QI6qohdRrkaojLlCppkW7GHKsOqKVznY1OeeZAo'
    ],
    distance: '2.4 mi',
    category: 'Dogs',
    status: 'Available'
  },
  {
    id: 'oliver-1',
    name: 'Oliver',
    breed: 'Golden Retriever',
    location: 'Oakland, CA',
    age: '6 Months',
    sex: 'Male',
    weight: '12 kg',
    energy: 'High',
    isVaccinated: true,
    isNeutered: false,
    isFriendly: true,
    about: 'Oliver is full of puppy energy! He loves to explore and play fetch.',
    images: ['https://lh3.googleusercontent.com/aida-public/AB6AXuD7APBghKfdXQ2MQOlMjlXvE5MVzlITVbGQ8yBfIVBVEzsIJJ-1PTjGOIBOUmMpZQP1N3g8wvtTAq7gtTQXvZxtLROCMNCR7yKAl8iIjETB1qsTspmyGEluDMjWaQAoeqSkBtgN95Tcd5ifvi8a0tZGJ8bayAtu223UorWF9MnhsZZwhbNK9epbcR3UReyo-4OY0kZQqY6Do_0UUUaJob1kNLz2os4z4wd5g6JyoUBbxIAd2GJLxGGhj9aVPbNAqag4RWU3tZj6HUM'],
    distance: '2.4 mi',
    category: 'Dogs',
    isFeatured: true,
    status: 'Pending'
  },
  {
    id: 'luna-1',
    name: 'Luna',
    breed: 'Turkish Angora',
    location: 'San Francisco, CA',
    age: '2 Years',
    sex: 'Female',
    weight: '4 kg',
    energy: 'Medium',
    isVaccinated: true,
    isNeutered: true,
    isFriendly: true,
    about: 'Luna is a beautiful white cat with blue eyes. She\'s calm and loves to lounge in sunny spots.',
    images: ['https://lh3.googleusercontent.com/aida-public/AB6AXuAwBV3gta7H744xSePR6YJ3rXCehmafz04gJ6F4undSmuH4SVP_w5QmdHyJc2W__sA4o0UX23jhup0CfNdkEilwrlAJRWbnFG18M01Lq2Kxa-LnavXKT7ZbkdGXkgDgHvm4x3IaJRrQGG2XLEzH_fsI0bDhVC2nzy0Uu1wqXlgoeRlUaVjLMqqg3P4MLiO1RzQgr3eUBmt2OXnGD_RtGtfzrbDeSwF90vLK2XXB8J7-EE8nDEOSYxS36SuveBZrfEOfkFBV68fIMwI'],
    distance: '1.2 mi',
    category: 'Cats',
    status: 'Available'
  },
  {
    id: 'cooper-1',
    name: 'Cooper',
    breed: 'German Shepherd',
    location: 'San Jose, CA',
    age: 'Senior',
    sex: 'Male',
    weight: '32 kg',
    energy: 'Low',
    isVaccinated: true,
    isNeutered: true,
    isFriendly: true,
    about: 'Cooper is a dignified senior who just wants a quiet couch and a loyal friend.',
    images: ['https://lh3.googleusercontent.com/aida-public/AB6AXuA5c_Hy_bJ295Cs-sUCNGJ2Afeuyx_yiBheZIwoctN7e096D86AsnXlYrwlDCaeS2TkDoH9gFPisk8qSMSjRDcfbUReKri7I3oR7_cBMRme0q6kqRaZxRuSqFTx_ki87dO2cxF_BoAr0cotovIltibBRqFVti_5HiZ-0onrq3MHbxcoiElffK1xzWxApXH65nYma5moKD4_98UylcglcjdqPVc1VqQICY1DL--LXLKbROYJIlBAgVYfiVRLclfmZsHA2IAAMdtEX7Q'],
    distance: '5.0 mi',
    category: 'Dogs',
    status: 'Adopted'
  },
  {
    id: 'milo-1',
    name: 'Milo',
    breed: 'Angora Rabbit',
    location: 'Richmond, CA',
    age: '4 Months',
    sex: 'Male',
    weight: '1.5 kg',
    energy: 'Medium',
    isVaccinated: true,
    isNeutered: false,
    isFriendly: true,
    about: 'Milo is a tiny fluffball. He enjoys carrots and gentle pets.',
    images: ['https://lh3.googleusercontent.com/aida-public/AB6AXuD4G4676L64XBI2_4agMQpz9ASSzsdRDPzQVA9DEOUAvxoKxe8ANeAA-pp3BqZq5A5STxg9qRX0w-yJQB7XerckMvaUNGVqZw18SqMNbGEMbr2zL_4dtiZ_Bt_Ul7z6V5J4R_3JEoW2Wpiz0PVwcyTaBl9HF78xv66msXFdp48XLUOhuwzAjccnbpfDo3yj4o1OVIr0-zh6KA1jf4teW6wQt1MQH8rBpOLASAjY4a5iYAVhthjy1r_2ZartXGl4kM-mrULqa6wckcQ'],
    distance: '0.8 mi',
    category: 'Rabbits',
    status: 'Available'
  },
  {
    id: 'bella-1',
    name: 'Bella',
    breed: 'Orange Tabby',
    location: 'San Francisco, CA',
    age: '3 Years',
    sex: 'Female',
    weight: '4.5 kg',
    energy: 'Medium',
    isVaccinated: true,
    isNeutered: true,
    isFriendly: true,
    about: 'Bella is super chatty and loves following her humans around.',
    images: ['https://lh3.googleusercontent.com/aida-public/AB6AXuCltJTDrWj8sGK2fJhsvm-G89qfoveyPNycLd9-pzf1alP_3Rd_icqwaVAtCaSCNqpPshmiABnnwYAMltikDGikqqtgVJrn4UkivJNnTNAuvE2CGz742NBkvMDXdBvcwXUtErpmJ2I1M-GpT66kSypUcrEkDdXUvScJrFxIKyHx6na_KQY650NpPhRZiLnckU_Aq_mYAoVjfV-uyh8qSpJXEN-veemq8TeHydomDSOtYFkiACU3DRw_HqXUTI5U_4dk86Iz1hEbLVQ'],
    distance: '3.1 mi',
    category: 'Cats',
    status: 'Available'
  }
];

export const POSTS_DATA: UserPost[] = [
  {
    id: 'post-1',
    userName: 'Maya Henderson',
    userAvatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBtY8cvna1w146QUn06HUsgSW797DclzPYv8h8BZx0FB1NQaA2tn2zIVS1ldOBbwU-lEAhHxQFo2fFUtQKdADmStm_dACzypN3uqrqjM2ZIrwlXv6VlR5su-rWF9ktbGRG7ksgM_9DaTxRdohHVhQJHFUt3nryPer3pkw2BaYmH4RARE-zRoJZHXVI5AaARwwytDZwpOmOzcKKhPIuXoad97uMOwI7Uk5av82-Zl6wjpDjDSdl8ZkYCF9ehg-ncbbW9EBMJ-10JeN0',
    timeAgo: '2 hours ago',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDKGKZB7eJ8w0dx06qgvYlBFlJVIa0q4-LCA_MSpDKdCZd4WbMrx0JmU444uxP58LJeJ35W6WisrVHZYhEyTHgm0jk3ZscJ-zSHg9JK6Tf8T_Py3UbuWKrPAXQd9RRvOLSpnqz-bTgeQIl34PkFH-XC16bg6DNp3tDhs3LuRUBJ048KC8VBzTKT-iFL0plI6rCw0DOcIfDSF3MfS6uCUKYXxqq17YCdvxNZBvFGJaH-Li5ltHI9nLvwezYhPkQ3hPBLVggsANsx_sg',
    caption: 'Just look at this face! Cooper had his first park day since being adopted, and I think it\'s safe to say he loves his new life. 🦴🌻 #RescueDog #HappyDays',
    likes: '1.2k',
    comments: 48,
    isFollowing: true
  },
  {
    id: 'post-2',
    userName: 'David Chen',
    userAvatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBxx7b4ccIknlRHPW2nycmLJTUTg2Fo05n-xvMw9ZdePaF5-U-ZwTfqiSPk21iHsHwP1QS4lbuN3m_camQm9yWDtXTMlyiDfggnivRGvm42r_M1DjklBXz8MGek5NK4Zfj7GGTJde4idFxpDTs5xbmVa9bjdRbFjdzANbFVPXVccEvlal3fhdowMkDbUwaL4gRyybMmXdYRaLrTu4eiQ8UU6qxDMZguRT9gZgoB8BV7zBIZYoi2g0KO_BcaSHrD2iGhnvFW8EAJxdQ',
    timeAgo: '5 hours ago',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBt8_RTPei-86pe4GxTatCx6HB_Ef5jVTgTx1VIgpBfzMq48z3SwRLLCqV7l5eh2_Bm_DCbSAS1XMTX0WNyIrLO0Y3HHV4t9iEafkxo7Essl8J-m7wmQ1W0Yc9KsS5tVFcshY2UOg7q4gywJ9xvx29d2mxtm5WfYohjBrOlXeiA8bG2lMLFqaovg2mfnkcCFpVtZZv5-9yI7ePwnvxyHEwGW1S4kAbgQfkhU1FENQpeVykBs7Bwi28LOTW-G2mkjMW5stk1x04ITmU',
    caption: 'Luna found her favorite spot in the new apartment. If you need her, check the top shelf! 🐈‍⬛✨',
    likes: '856',
    comments: 22,
    isFollowing: false
  }
];

export const APPLICATIONS_DATA: Application[] = [
  {
    id: 'app-1',
    petName: 'Luna',
    petImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAwBV3gta7H744xSePR6YJ3rXCehmafz04gJ6F4undSmuH4SVP_w5QmdHyJc2W__sA4o0UX23jhup0CfNdkEilwrlAJRWbnFG18M01Lq2Kxa-LnavXKT7ZbkdGXkgDgHvm4x3IaJRrQGG2XLEzH_fsI0bDhVC2nzy0Uu1wqXlgoeRlUaVjLMqqg3P4MLiO1RzQgr3eUBmt2OXnGD_RtGtfzrbDeSwF90vLK2XXB8J7-EE8nDEOSYxS36SuveBZrfEOfkFBV68fIMwI',
    submittedDate: 'Oct 12',
    status: 'Reviewing'
  },
  {
    id: 'app-2',
    petName: 'Milo',
    petImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD4G4676L64XBI2_4agMQpz9ASSzsdRDPzQVA9DEOUAvxoKxe8ANeAA-pp3BqZq5A5STxg9qRX0w-yJQB7XerckMvaUNGVqZw18SqMNbGEMbr2zL_4dtiZ_Bt_Ul7z6V5J4R_3JEoW2Wpiz0PVwcyTaBl9HF78xv66msXFdp48XLUOhuwzAjccnbpfDo3yj4o1OVIr0-zh6KA1jf4teW6wQt1MQH8rBpOLASAjY4a5iYAVhthjy1r_2ZartXGl4kM-mrULqa6wckcQ',
    submittedDate: 'Oct 05',
    status: 'Approved'
  }
];
