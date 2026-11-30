import { createClient } from '@supabase/supabase-js';

const BUILD_URL = 'http://localhost';
const BUILD_KEY = 'build-without-keys';

const supabaseUrl =
  import.meta.env.VITE_SUPABASE_URL ||
  (import.meta.env.SSR ? BUILD_URL : import.meta.env.VITE_SUPABASE_URL);

const supabaseKey =
  import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY ||
  (import.meta.env.SSR
    ? BUILD_KEY
    : import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY);

export const supabase = createClient(supabaseUrl, supabaseKey);
