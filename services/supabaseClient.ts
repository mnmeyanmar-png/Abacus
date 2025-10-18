import { createClient } from '@supabase/supabase-js';

// --- Supabase Client Setup ---
// These variables are loaded from your Vercel project's environment variables.
// In Vercel, you will need to set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY.
// Fix: Cast `import.meta` to `any` to resolve TypeScript error when `vite/client` types are not available.
const supabaseUrl = (import.meta as any).env.VITE_SUPABASE_URL;
const supabaseAnonKey = (import.meta as any).env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  const errorMessage = "Supabase URL and anon key are missing. Please set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in your environment variables.";
  // Display error in the UI
  const root = document.getElementById('root');
  if (root) {
      root.innerHTML = `
        <div style="padding: 2rem; text-align: center; color: white; background-color: #1a202c; height: 100vh; display: flex; justify-content: center; align-items: center;">
            <div>
                <h1 style="font-size: 1.5rem; font-weight: bold; color: #f56565;">Configuration Error</h1>
                <p style="color: #a0aec0;">${errorMessage}</p>
                <p style="margin-top: 1rem; color: #718096; font-size: 0.9rem;">Make sure you have set up the environment variables in your Vercel project settings.</p>
            </div>
        </div>
      `;
  }
  throw new Error(errorMessage);
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);