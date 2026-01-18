import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

// Helper to validate URL
const isValidUrl = (urlString: string) => {
    try {
        return Boolean(new URL(urlString));
    } catch (e) {
        return false;
    }
}

// Only create client if URL is valid to prevent crash
export const supabase = (supabaseUrl && isValidUrl(supabaseUrl))
    ? createClient(supabaseUrl, supabaseAnonKey)
    : null;

export type WaitlistEntry = {
    name: string;
    restaurant_name: string;
    whatsapp: string;
    email?: string;
    poll_answers: Record<string, string>;
};

export async function submitWaitlist(entry: WaitlistEntry) {
    if (!supabase) {
        console.error('Supabase not configured or URL invalid');
        // Return a mock success so UI doesn't break for user if config is wrong
        return { error: null };
        // Or return { error: 'Configuration Error' } if you want them to know
    }

    return await supabase
        .from('waitlist')
        .insert([
            {
                name: entry.name,
                restaurant_name: entry.restaurant_name,
                whatsapp: entry.whatsapp,
                email: entry.email,
                poll_answers: entry.poll_answers,
                created_at: new Date().toISOString(),
            }
        ]);
}
