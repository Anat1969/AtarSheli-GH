// ATARSHELI-GH: וואטסאפ לענת על כל פנייה חדשה מהאתר (atar_leads). פרוס ב-ktqmwpbzcnzkhjskqisy, verify_jwt=false.
// נקרא מטריגר במסד אחרי כל הוספה. לא מקבל תוכן מבחוץ: שולח רק שורות שעוד לא דווחו, ולכן קריאה מבחוץ לא יכולה לשלוח ספאם.
// secrets נדרשים: TWILIO_ACCOUNT_SID, TWILIO_AUTH_TOKEN, TWILIO_WHATSAPP_FROM. המספר: yoman_profiles.whatsapp_number.
// בלי ה-secrets הפניות נשמרות וממתינות (notified_at ריק), ונשלחות בקריאה הבאה אחרי שהוגדרו.
import { createClient } from 'npm:@supabase/supabase-js@2'

async function sendWhatsApp(to: string, body: string): Promise<{ ok: boolean; code?: unknown; status?: number }> {
  const sid = Deno.env.get('TWILIO_ACCOUNT_SID')
  const token = Deno.env.get('TWILIO_AUTH_TOKEN')
  if (!sid || !token) return { ok: false, code: 'no twilio secrets' }
  const res = await fetch(`https://api.twilio.com/2010-04-01/Accounts/${sid}/Messages.json`, {
    method: 'POST',
    headers: { Authorization: 'Basic ' + btoa(`${sid}:${token}`), 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({ From: Deno.env.get('TWILIO_WHATSAPP_FROM') ?? 'whatsapp:+14155238886', To: `whatsapp:${to}`, Body: body }),
  })
  if (res.ok) return { ok: true }
  const j = await res.json().catch(() => ({}))
  return { ok: false, status: res.status, code: j.code ?? j.message }
}

const cut = (s: string | null, n: number) => (s && s.length > n ? s.slice(0, n) + '...' : s ?? '')

function message(l: Record<string, string | null>): string {
  if (l.kind === 'news') return `A&I: הרשמה חדשה לכלי החודשי\n${l.email}`
  return [
    'A&I: פנייה חדשה מהאתר',
    `הכאב: ${cut(l.pain, 600)}`,
    l.tool_ref ? `בהמשך לכלי: ${l.tool_ref}` : '',
    l.audience ? `מי: ${l.audience}` : '',
    `${l.name ? l.name + ', ' : ''}${l.email}`,
  ].filter(Boolean).join('\n')
}

Deno.serve(async () => {
  const db = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!)
  const { data: prof } = await db.from('yoman_profiles').select('whatsapp_number').not('whatsapp_number', 'is', null).neq('whatsapp_number', '').limit(1).maybeSingle()
  const to = prof?.whatsapp_number
  if (!to) return Response.json({ sent: 0, reason: 'no number' })

  const { data: leads, error } = await db.from('atar_leads').select('*').is('notified_at', null).order('id').limit(10)
  if (error) return Response.json({ error: error.message }, { status: 500 })

  let sent = 0
  const failures: unknown[] = []
  for (const l of leads ?? []) {
    if (l.tool_ref) {
      const { data: app } = await db.from('aoa_apps').select('data').eq('id', l.tool_ref).maybeSingle()
      if (app?.data?.title || app?.data?.name) l.tool_ref = app.data.title || app.data.name
    }
    const r = await sendWhatsApp(to, message(l))
    if (r.ok) {
      await db.from('atar_leads').update({ notified_at: new Date().toISOString() }).eq('id', l.id)
      sent++
    } else failures.push({ status: r.status, code: r.code })
  }
  return Response.json({ sent, pending: (leads?.length ?? 0) - sent, failures })
})
