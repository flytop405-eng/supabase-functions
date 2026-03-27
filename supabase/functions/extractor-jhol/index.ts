import { serve } from "https://deno.land/std@0.168.0/http/server.ts"

serve(async (req) => {
  // CORS bypass headers taaki Lovable ise access kar sake
  const corsHeaders = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  }

  // Handle OPTIONS request (Browser security check)
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }

  try {
    const { targetUrl } = await req.json()
    
    // Server-side fetch (No CORS restriction here!)
    const response = await fetch(targetUrl, {
      headers: { "User-Agent": "Mozilla/5.0" }
    })
    const html = await response.text()

    // Iframe dhoondhne ka logic
    const match = html.match(/<iframe[^>]+src="([^">]+)"/)
    const serverLink = match ? match[1] : "No link found"

    return new Response(JSON.stringify({ serverLink }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    })
  } catch (err) {
    return new Response(JSON.stringify({ error: err.message }), { 
      status: 500, 
      headers: corsHeaders 
    })
  }
})
