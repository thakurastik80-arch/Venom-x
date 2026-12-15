
export default async (req) => {
  if (req.method !== "POST") {
    return new Response(
      JSON.stringify({ error: "POST only" }),
      { status: 405 }
    );
  }

  try {
    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      return Response.json(
        { error: "AI key not configured" },
        { status: 500 }
      );
    }

    const body = await req.json();
    const message = String(body.message || "").trim();

    if (!message || message.length > 4000) {
      return Response.json(
        { error: "Invalid message" },
        { status: 400 }
      );
    }

    const response = await fetch(
      "https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": apiKey
        },
        body: JSON.stringify({
          systemInstruction: {
            parts: [{
              text: "You are VENOM X, a helpful futuristic AI assistant. Reply naturally in Hindi or English according to the user's language. Be intelligent, concise and respectful. Never claim to control a device unless an authorized action actually happened."
            }]
          },
          contents: [{
            role: "user",
            parts: [{ text: message }]
          }]
        })
      }
    );

    const data = await response.json();

    if (!response.ok) {
      return Response.json(
        { error: "Gemini API request failed", details: data.error?.message || "Unknown error" },
        { status: 502 }
      );
    }

    const reply =
      data.candidates?.[0]?.content?.parts
        ?.map(p => p.text || "")
        .join("") || "No response generated.";

    return Response.json({ reply });

  } catch (error) {
    return Response.json(
      { error: "Server error" },
      { status: 500 }
    );
  }
};

export default async (req) => {
  if (req.method !== "POST") {
    return new Response(
      JSON.stringify({ error: "POST only" }),
      { status: 405 }
    );
  }

  try {
    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      return Response.json(
        { error: "AI key not configured" },
        { status: 500 }
      );
    }

    const body = await req.json();
    const message = String(body.message || "").trim();

    if (!message || message.length > 4000) {
      return Response.json(
        { error: "Invalid message" },
        { status: 400 }
      );
    }

    const response = await fetch(
      "https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": apiKey
        },
        body: JSON.stringify({
          systemInstruction: {
            parts: [{
              text: "You are VENOM X, a helpful futuristic AI assistant. Reply naturally in Hindi or English according to the user's language. Be intelligent, concise and respectful. Never claim to control a device unless an authorized action actually happened."
            }]
          },
          contents: [{
            role: "user",
            parts: [{ text: message }]
          }]
        })
      }
    );

    const data = await response.json();

    if (!response.ok) {
      return Response.json(
        { error: "Gemini API request failed", details: data.error?.message || "Unknown error" },
        { status: 502 }
      );
    }

    const reply =
      data.candidates?.[0]?.content?.parts
        ?.map(p => p.text || "")
        .join("") || "No response generated.";

    return Response.json({ reply });

  } catch (error) {
    return Response.json(
      { error: "Server error" },
      { status: 500 }
    );
  }
};
