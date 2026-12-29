import { createClient } from "npm:@supabase/supabase-js@2.57.4";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Client-Info, Apikey",
};

function json(body: unknown, status: number): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { status: 200, headers: corsHeaders });
  }

  try {
    if (req.method !== "POST") {
      return json({ error: "Method not allowed" }, 405);
    }

    const body = await req.json().catch(() => null);
    const token = typeof body?.token === "string" ? body.token : "";

    if (!token || token.length > 128) {
      return json({ error: "Invalid request" }, 400);
    }

    const supabase = createClient(
      Deno.env.get("SUPABASE_URL") ?? "",
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? "",
    );

    const { data, error } = await supabase.rpc("claim_whatsapp_group_access", {
      p_token: token,
    });

    if (error || !data) {
      console.error("claim failed", error?.message);
      return json({ error: "Registration verification failed. Please contact support through the registration page." }, 403);
    }

    return json({ groupUrl: data }, 200);
  } catch (err) {
    console.error("whatsapp-access error", err);
    return json({ error: "Something went wrong. Please try again." }, 500);
  }
});
