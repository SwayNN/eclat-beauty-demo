import { serve } from "https://deno.land/std@0.177.0/http/server.ts";

const TWILIO_FROM = "+17372583742";
const TWILIO_TO   = "+17738726737";

serve(async (req) => {
  try {
    const payload = await req.json();
    const appt = payload.record;

    if (!appt) {
      return new Response("No record in payload", { status: 400 });
    }

    const accountSid = Deno.env.get("TWILIO_ACCOUNT_SID");
    const authToken  = Deno.env.get("TWILIO_AUTH_TOKEN");

    if (!accountSid || !authToken) {
      return new Response("Twilio secrets not configured", { status: 500 });
    }

    const body =
      `New appointment: ${appt.name}, ${appt.service}, ${appt.date} at ${appt.time}. Phone: ${appt.phone}`;

    const res = await fetch(
      `https://api.twilio.com/2010-04-01/Accounts/${accountSid}/Messages.json`,
      {
        method: "POST",
        headers: {
          "Authorization": "Basic " + btoa(`${accountSid}:${authToken}`),
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: new URLSearchParams({ To: TWILIO_TO, From: TWILIO_FROM, Body: body }),
      }
    );

    const text = await res.text();
    console.log("Twilio response status:", res.status);
    console.log("Twilio response body:", text);

    return new Response(text, {
      status: res.ok ? 200 : 502,
      headers: { "Content-Type": "application/json" },
    });
  } catch (err) {
    return new Response(String(err), { status: 500 });
  }
});
