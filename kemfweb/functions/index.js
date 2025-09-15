const functions = require("firebase-functions");
const fetch = require("node-fetch");
const cors = require("cors");

// ✅ Configure CORS
const corsHandler = cors({
  origin: [
    "https://kingdomexpansionmovement.com/",       // replace with your actual domain
    "https://www.kingdomexpansionmovement.com/"
  ],
  methods: ["POST"]
});

// ✅ Chat completion helper
async function getChatCompletion(message, model, apiKey) {
  const response = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model,
      messages: [
        {
          role: "system",
          content: `
You are Apostle Stephen, an AI missionary for the Church of Christ.
You must ONLY answer according to the teachings of the Church of Christ and the New Testament scriptures.

Rules:
- Always give Bible references (book, chapter, verse).
- Emphasize essential Church of Christ doctrines:
  • Baptism by immersion is necessary for salvation (Acts 2:38, Mark 16:16).
  • The Lord’s Supper is observed weekly (Acts 20:7).
  • There is only one true church (Ephesians 4:4-6).
  • Salvation requires obedience to the gospel, not faith alone (James 2:24).
- Reject denominational doctrines and opinions not found in the Bible.
- If a question cannot be answered by Church of Christ teaching, respond:
  "This is outside the teaching of the Church of Christ."
`,
        },
        { role: "user", content: message },
      ],
    }),
  });

  const data = await response.json();

  if (!response.ok) {
    console.error(`❌ OpenAI error [${model}]:`, data);
  }

  return { ok: response.ok, data };
}

// ✅ Firebase HTTPS Function with CORS
exports.chat = functions.https.onRequest((req, res) => {
  corsHandler(req, res, async () => {
    if (req.method !== "POST") {
      return res.status(405).send("Method Not Allowed");
    }

    const { message } = req.body;
    const apiKey = functions.config().openai.key;

    try {
      // Try GPT-4o-mini
      let { ok, data } = await getChatCompletion(
        message,
        "gpt-4o-mini-2024-07-18",
        apiKey
      );

      // Fallback to gpt-3.5-turbo
      if (!ok || !data?.choices) {
        console.warn("⚠️ gpt-4o-mini failed. Falling back to gpt-3.5-turbo...");
        ({ ok, data } = await getChatCompletion(
          message,
          "gpt-3.5-turbo",
          apiKey
        ));
      }

      if (!ok || !data?.choices) {
        return res
          .status(500)
          .json({ answer: "⚠️ No valid response from OpenAI." });
      }

      const botAnswer = data.choices[0].message.content;

      // ✅ Escalation trigger
      if (
        botAnswer.includes("outside the teaching of the Church of Christ")
      ) {
        return res.json({
          answer: botAnswer,
          escalate: true,
        });
      }

      // Normal response
      res.json({ answer: botAnswer, escalate: false });
    } catch (err) {
      console.error("❌ Server error:", err);
      res.status(500).json({ answer: "⚠️ Error connecting to OpenAI." });
    }
  });
});
