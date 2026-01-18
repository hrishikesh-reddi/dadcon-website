
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://hvjffgvlxminnfkayegd.supabase.co';
const supabaseKey = 'sb_publishable_f_5RQyeLRE1XoYuAa6iKKA_IHaskomM';

export const supabase = createClient(supabaseUrl, supabaseKey);
