import { supabase, dashboardAdminEmail } from '@/lib/supabaseClient';

const adminStorageKey = 'minipany_admin_session';

export function isAdminAuthenticated() {
    if (typeof window === 'undefined') return false;
    return window.localStorage.getItem(adminStorageKey) === 'authenticated';
}

export async function signInAdmin(email: string, password: string) {
    if (email !== dashboardAdminEmail) {
        return { success: false, message: 'Unauthorized email' };
    }

    if (!supabase) {
        if (password === 'minipany-demo') {
            if (typeof window !== 'undefined') {
                window.localStorage.setItem(adminStorageKey, 'authenticated');
            }
            return { success: true };
        }

        return {
            success: false,
            message: 'Supabase not configured. Use the local demo password minipany-demo or set environment variables.'
        };
    }

    const result = await supabase.auth.signInWithPassword({ email, password });
    if (result.error) {
        return { success: false, message: result.error.message };
    }
    if (typeof window !== 'undefined') {
        window.localStorage.setItem(adminStorageKey, 'authenticated');
    }
    return { success: true };
}

export function signOutAdmin() {
    if (typeof window !== 'undefined') {
        window.localStorage.removeItem(adminStorageKey);
    }
    return supabase?.auth.signOut();
}
