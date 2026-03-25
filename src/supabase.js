import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://subktljowunjbugtdleb.supabase.co'
const supabaseKey = 'sb_publishable_LoaEw0BznHdSh0Kt7mbg3Q_Z7uVQjkU'

export const supabase = createClient(supabaseUrl, supabaseKey)