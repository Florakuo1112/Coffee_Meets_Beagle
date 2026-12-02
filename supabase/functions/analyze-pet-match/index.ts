// Deploy via Supabase Dashboard → Edge Functions → Create function
// Name: analyze-pet-match
//
// Browser invoke 需要處理 OPTIONS，並在每個 Response 帶 CORS headers。

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-retry-count, traceparent, tracestate, baggage",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  try {
    const { adopterProfile, petInfo } = await req.json();

    if (!adopterProfile || !petInfo) {
      return new Response(
        JSON.stringify({ error: "缺少 adopterProfile 或 petInfo" }),
        {
          status: 400,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        },
      );
    }

    // TODO: 換成你的 AI / 配對邏輯
    const report = {
      summary: "初步配對評估（請接上真正的分析邏輯）",
      adopterName: adopterProfile.display_name ?? null,
      petName: petInfo.name ?? null,
      petSpecies: petInfo.species ?? null,
    };

    return new Response(JSON.stringify({ report }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    return new Response(JSON.stringify({ error: message }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
