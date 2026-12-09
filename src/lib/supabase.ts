import { createClient } from '@supabase/supabase-js'

// Publishable key: intended for browser use. Access is restricted by database RLS.
const defaultUrl = 'https://ttcqejuipfiswzgxzdwk.supabase.co'
const defaultPublishableKey = 'sb_publishable_ld9aGrKGc8vgA8Ozzklr4w_iV5YY9An'
const url = (import.meta.env.VITE_SUPABASE_URL as string | undefined) || defaultUrl
const key = (import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined) || defaultPublishableKey

export const isSupabaseConfigured = Boolean(url && key)
export const supabase = isSupabaseConfigured ? createClient(url, key) : null
