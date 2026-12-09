// Export temporaire (anonymisé) pour l'étude des profils analysés — à supprimer après usage
import { createClient } from '@supabase/supabase-js'

export const dynamic = 'force-dynamic'

export async function GET() {
  const supabase = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!)
  const audits: Record<string, unknown>[] = []
  for (let from = 0; ; from += 1000) {
    const { data, error } = await supabase.from('linkedin_audits').select('*').range(from, from + 999)
    if (error) return Response.json({ error: error.message }, { status: 500 })
    audits.push(...(data ?? []))
    if (!data || data.length < 1000) break
  }
  const strip = ['first_name', 'last_name', 'linkedin_url', 'photo_url', 'cover_url', 'email', 'selection_link', 'selection_images']
  const clean = audits.map(a => Object.fromEntries(Object.entries(a).filter(([k]) => !strip.includes(k))))
  const { data: legacy } = await supabase.from('legacy_leads').select('note, tag_activite, pays, intitule, derniere_utilisation, check_result').limit(5000)
  return Response.json({ audits: clean, legacy })
}
