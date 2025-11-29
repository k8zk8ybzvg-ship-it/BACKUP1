import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://eggmuvygdeeqcimokdwt.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImVnZ211dnlnZGVlcWNpbW9rZHd0Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjQyNjQ3MTMsImV4cCI6MjA3OTg0MDcxM30.4qdqzFE0tLet8sDaq7udXHXvhW_6xzrk3PT7gge90mI';

const customSupabaseClient = createClient(supabaseUrl, supabaseAnonKey);

export default customSupabaseClient;

export { 
    customSupabaseClient,
    customSupabaseClient as supabase,
};
