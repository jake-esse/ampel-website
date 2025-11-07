import { createClient } from '@supabase/supabase-js';

/**
 * Supabase Client for Ampel Website
 *
 * This client is configured for read-only access to public data.
 * The website does NOT handle user authentication - it only displays
 * public information like user counts, discussion posts, etc.
 *
 * Note: This uses the same Supabase instance as the mobile app,
 * but with a simplified, read-only configuration.
 */

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

if (!supabaseUrl || !supabaseAnonKey) {
  console.warn(
    'Missing Supabase environment variables. Public data features will not work.'
  );
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    persistSession: false, // No session persistence for website
    autoRefreshToken: false, // No auto refresh needed
    detectSessionInUrl: false, // Don't detect OAuth callbacks
  },
});
