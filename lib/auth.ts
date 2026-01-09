import { createClient } from '@supabase/supabase-js';
import type { SupabaseClient } from '@supabase/supabase-js';

// Initialize Supabase client for server-side helpers
export const supabaseServer: SupabaseClient = createClient(
    process.env.SUPABASE_URL ?? '',
    process.env.SUPABASE_SERVICE_ROLE_KEY ?? ''
);

// Placeholder: a small helper to check session server-side
export async function getSession() {
    // Use Supabase auth or Auth.js adapters in a real app
    return null;
}

export function requireAuth() {
    throw new Error('Not implemented');
}
