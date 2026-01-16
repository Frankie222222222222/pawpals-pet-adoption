
import { supabase } from '../lib/supabase';
import { Application } from '../types';

export const submitApplication = async (petId: string): Promise<boolean> => {
    const { error } = await supabase
        .from('applications')
        .insert([
            {
                pet_id: petId,
                status: 'Reviewing'
                // user_id: left null or could generate a temporary one
            }
        ]);

    if (error) {
        console.error('Error submitting application:', error);
        return false;
    }
    return true;
};

export const getUserApplications = async (): Promise<Application[]> => {
    // In a real app we'd filter by user_id
    const { data, error } = await supabase
        .from('applications')
        .select(`
      id,
      status,
      submitted_at,
      pets (
        name,
        images
      )
    `)
        .order('submitted_at', { ascending: false });

    if (error) {
        console.error('Error fetching applications:', error);
        return [];
    }

    return data.map((app: any) => ({
        id: app.id,
        petName: app.pets?.name || 'Unknown Pet',
        petImage: app.pets?.images?.[0] || '',
        submittedDate: new Date(app.submitted_at).toLocaleDateString(),
        status: app.status,
    }));
};
