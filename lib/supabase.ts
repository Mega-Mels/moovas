import { createClient } from '@supabase/supabase-js'

const supabaseUrl = "https://suawsfooqxcnvhqhugkr.supabase.co"
const supabaseKey = "sb_publishable_bdYRSsKxvQok519hcnuoQw_zxHZKDoz"

export const supabase = createClient(supabaseUrl, supabaseKey)