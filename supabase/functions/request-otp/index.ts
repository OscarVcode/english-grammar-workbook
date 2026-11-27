import { createClient } from 'npm:@supabase/supabase-js@2';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
};

function jsonResponse(body: Record<string, unknown>, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      ...corsHeaders,
      'Content-Type': 'application/json',
    },
  });
}

Deno.serve(async (req: Request) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  if (req.method !== 'POST') {
    return jsonResponse({ error: 'Method not allowed.' }, 405);
  }

  try {
    const payload = (await req.json()) as { email?: string; redirectTo?: string };
    const normalizedEmail = (payload.email ?? '').trim().toLowerCase();

    if (!normalizedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
      return jsonResponse({ error: 'Please enter a valid email address.' }, 400);
    }

    const supabaseUrl = Deno.env.get('SUPABASE_URL');
    const serviceRoleKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');
    const anonKey = Deno.env.get('SUPABASE_ANON_KEY');

    if (!supabaseUrl || !serviceRoleKey || !anonKey) {
      return jsonResponse({ error: 'Server authentication configuration is incomplete.' }, 500);
    }

    const adminClient = createClient(supabaseUrl, serviceRoleKey, {
      auth: { autoRefreshToken: false, persistSession: false },
    });

    const { data: allowed, error: allowlistError } = await adminClient
      .from('allowed_emails')
      .select('email')
      .eq('email', normalizedEmail)
      .maybeSingle();

    if (allowlistError) {
      return jsonResponse({ error: 'Unable to verify access permissions right now.' }, 500);
    }

    if (!allowed) {
      return jsonResponse({ error: 'This email address is not authorized for access.' }, 403);
    }

    // Pre-confirm allowlisted users so Supabase Auth always dispatches the Magic Link / OTP
    // template instead of a first-time "Confirm signup" redirect link.
    await adminClient.auth.admin.createUser({
      email: normalizedEmail,
      email_confirm: true,
    });

    const publicClient = createClient(supabaseUrl, anonKey, {
      auth: { autoRefreshToken: false, persistSession: false },
    });

    const redirectTarget = payload.redirectTo || Deno.env.get('SITE_URL') || undefined;

    const { error: otpError } = await publicClient.auth.signInWithOtp({
      email: normalizedEmail,
      options: {
        shouldCreateUser: false,
        ...(redirectTarget ? { emailRedirectTo: redirectTarget } : {}),
      },
    });

    if (otpError) {
      const status = otpError.status && otpError.status >= 400 ? otpError.status : 400;
      return jsonResponse({ error: otpError.message }, status);
    }

    return jsonResponse({ ok: true }, 200);
  } catch {
    return jsonResponse({ error: 'Invalid request payload.' }, 400);
  }
});
