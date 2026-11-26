import { createBrowserClient } from '@supabase/ssr'

export const SUPABASE_URL = "https://qoyyfjaxxhjrpkgzkuby.supabase.co"
export const SUPABASE_ANON_KEY = "sb_publishable_Qc1hUwDlf90V3WNSzxBpog_ddx5HpQG"

export function createClient() {
  return createBrowserClient(SUPABASE_URL, SUPABASE_ANON_KEY)
}