import express from "express";
import path from "node:path";
import { fileURLToPath } from "node:url";

const app = express();
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = process.env.PORT || 3000;

app.use(express.json({ limit: "1mb" }));
app.use(express.static(path.join(__dirname, "public")));

app.post("/api/chat", async (req, res) => {
  try {
    const message = req.body?.message;
    if (typeof message !== "string" || !message.trim()) {
      return res.status(400).json({ error: "Please enter a message." });
    }
    if (message.length > 12000) {
      return res.status(413).json({ error: "Message is too long." });
    }

    const apiKey = process.env.OPENAI_API_KEY;
    if (!apiKey) {
      return res.status(503).json({
        error: "ZORAWAR is not connected yet. Add OPENAI_API_KEY in your hosting provider's Secrets."
      });
    }

    // Set OPENAI_MODEL in your host's Secrets if you want to choose another
    // model available to your API account. The default is a commonly available
    // low-cost model; verify current availability in the OpenAI model docs.
    const model = process.env.OPENAI_MODEL || "gpt-4.1-mini";

    const upstream = await fetch("https://api.openai.com/v1/responses", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        model,
        instructions: [
          "You are ZORAWAR, the user's personal AI assistant.",
          "Be warm, capable, clear, and concise.",
          "Understand and respond in Hindi or English, matching the user's language.",
          "Help with learning, planning, writing, and everyday questions.",
          "Never claim to have called someone, sent a message, set an alarm, changed a phone setting, or performed another real-world action unless a connected tool confirms it."
        ].join(" "),
        input: message
      })
    });

    const data = await upstream.json();
    if (!upstream.ok) {
      return res.status(upstream.status).json({
        error: data?.error?.message || "The AI service returned an error."
      });
    }

    const reply = (data.output || [])
      .flatMap(item => item.content || [])
      .filter(part => part.type === "output_text")
      .map(part => part.text)
      .join("\n")
      .trim();

    return res.json({ reply: reply || "I couldn't create a reply. Please try again." });
  } catch (error) {
    console.error("Chat request failed:", error);
    return res.status(500).json({ error: "Something went wrong. Please try again." });
  }
});

app.get("/health", (_req, res) => res.json({ ok: true, app: "ZORAWAR AI" }));

app.listen(PORT, "0.0.0.0", () => {
  console.log(`ZORAWAR AI listening on port ${PORT}`);
});