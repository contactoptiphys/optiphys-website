import { createClient } from '@supabase/supabase-js'

const { VITE_SUPABASE_URL: url, VITE_SUPABASE_PUBLISHABLE_KEY: key } = import.meta.env
let client

export function getSupabase() {
  if (!url?.trim() || !key?.trim()) return null
  client ??= createClient(url.trim(), key.trim(), {
    auth: { flowType: 'implicit' },
  })
  return client
}

export function portalFor(user) {
  return user.app_metadata?.role === 'super_admin' ? '/admin' : '/app'
}
