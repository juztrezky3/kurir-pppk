/// <reference types="vite/client" />
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://xmfuswrgxweevmtpdcqn.supabase.co';
const supabaseKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY || 'sb_publishable_DUHamrHnZYkoayQvFJHcig_d4opoUrx';

export const supabase = createClient(supabaseUrl, supabaseKey);

// Database schema
// Table 'products': id, name, price, description, category, vendorName, imageUrl, created_at
// Table 'settings': id (1), platformName, waNumber, logoUrl, ctaColor, created_at
