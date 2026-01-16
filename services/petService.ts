
import { supabase } from '../lib/supabase';
import { Pet } from '../types';

export const getPets = async (): Promise<Pet[]> => {
    const { data, error } = await supabase
        .from('pets')
        .select('*');

    if (error) {
        console.error('Error fetching pets:', error);
        return [];
    }

    // Map database snake_case to frontend camelCase
    return data.map((pet: any) => ({
        id: pet.id,
        name: pet.name,
        breed: pet.breed,
        location: pet.location,
        age: pet.age,
        sex: pet.sex,
        weight: pet.weight,
        energy: pet.energy,
        isVaccinated: pet.is_vaccinated,
        isNeutered: pet.is_neutered,
        isFriendly: pet.is_friendly,
        about: pet.about,
        images: pet.images || [],
        distance: pet.distance, // In a real app, calculate this based on user location
        category: pet.category,
        isFeatured: pet.is_featured,
        status: pet.status,
    }));
};

export const getPetById = async (id: string): Promise<Pet | null> => {
    const { data, error } = await supabase
        .from('pets')
        .select('*')
        .eq('id', id)
        .single();

    if (error) {
        console.error('Error fetching pet:', error);
        return null;
    }

    return {
        id: data.id,
        name: data.name,
        breed: data.breed,
        location: data.location,
        age: data.age,
        sex: data.sex,
        weight: data.weight,
        energy: data.energy,
        isVaccinated: data.is_vaccinated,
        isNeutered: data.is_neutered,
        isFriendly: data.is_friendly,
        about: data.about,
        images: data.images || [],
        distance: data.distance,
        category: data.category,
        isFeatured: data.is_featured,
        status: data.status,
    };
};
