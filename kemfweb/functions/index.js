// const { onRequest } = require("firebase-functions/v2/https");
// const { defineSecret } = require("firebase-functions/params");
// const fetch = require("node-fetch");
// const cors = require("cors");

// // ✅ Use Firebase Secret (must be set with `firebase functions:secrets:set OPENAI_API_KEY`)
// const OPENAI_API_KEY = defineSecret("OPENAI_API_KEY");

// // ✅ Configure CORS (no trailing slashes)
// const corsHandler = cors({
//   origin: [
//     "https://kingdomexpansionmovement.com",
//     "https://www.kingdomexpansionmovement.com",
//     "http://localhost:3000",
//   ],
//   methods: ["POST", "OPTIONS"], // allow preflight
//   allowedHeaders: ["Content-Type"], // allow headers used by fetch
// });

// // ✅ Chat completion helper
// async function getChatCompletion(message, model, apiKey) {
//   const response = await fetch("https://api.openai.com/v1/chat/completions", {
//     method: "POST",
//     headers: {
//       "Content-Type": "application/json",
//       Authorization: `Bearer ${apiKey}`,
//     },
//     body: JSON.stringify({
//       model,
//       messages: [
//         {
//           role: "system",
//           content: `
// You are Apostle Stephen, an AI missionary for the Church of Christ.
// You must ONLY answer according to the teachings of the Church of Christ and the New Testament scriptures.
// ...
// `,
//         },
//         { role: "user", content: message },
//       ],
//     }),
//   });

//   const data = await response.json();

//   if (!response.ok) {
//     console.error(`❌ OpenAI error [${model}]:`, data);
//   }

//   return { ok: response.ok, data };
// }

// // ✅ HTTPS Function with CORS + Secret
// exports.chat = onRequest({ secrets: [OPENAI_API_KEY] }, (req, res) => {
//   corsHandler(req, res, async () => {
//     // ✅ Handle OPTIONS preflight
//     if (req.method === "OPTIONS") {
//       return res.status(204).send(""); // No content, but with CORS headers
//     }

//     if (req.method !== "POST") {
//       return res.status(405).send("Method Not Allowed");
//     }

//     const { message } = req.body;
//     const apiKey = OPENAI_API_KEY.value();

//     try {
//       // Try GPT-4o-mini
//       let { ok, data } = await getChatCompletion(
//         message,
//         "gpt-4o-mini-2024-07-18",
//         apiKey
//       );

//       // Fallback to gpt-3.5-turbo
//       if (!ok || !data?.choices) {
//         console.warn("⚠️ gpt-4o-mini failed. Falling back to gpt-3.5-turbo...");
//         ({ ok, data } = await getChatCompletion(
//           message,
//           "gpt-3.5-turbo",
//           apiKey
//         ));
//       }

//       if (!ok || !data?.choices) {
//         return res
//           .status(500)
//           .json({ answer: "⚠️ No valid response from OpenAI." });
//       }

//       const botAnswer = data.choices[0].message.content;

//       // ✅ Escalation trigger
//       if (botAnswer.includes("outside the teaching of the Church of Christ")) {
//         return res.json({
//           answer: botAnswer,
//           escalate: true,
//         });
//       }

//       // Normal response
//       res.json({ answer: botAnswer, escalate: false });
//     } catch (err) {
//       console.error("❌ Server error:", err);
//       res.status(500).json({ answer: "⚠️ Error connecting to OpenAI." });
//     }
//   });
// });














const functions = require("firebase-functions/v2/https");
const { onRequest } = require("firebase-functions/v2/https");
const cors = require("cors");

// ✅ Use built-in fetch in Node.js 18+/22 (no node-fetch required)
const corsHandler = cors({
  origin: [
    "https://kingdomexpansionmovement.com",
    "https://www.kingdomexpansionmovement.com",
    "http://localhost:3000",
  ],
  methods: ["POST", "OPTIONS"],
  allowedHeaders: ["Content-Type"],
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
- Always give Bible references.
- Emphasize baptism, Lord’s Supper, one true church, obedience (not faith alone).
- Reject denominational doctrines.
- If outside Church of Christ teaching: reply "This is outside the teaching of the Church of Christ."
          `,
        },
        { role: "user", content: message },
      ],
    }),
  });

  const data = await response.json();

  if (!response.ok) {
    console.error(`❌ OpenAI error [${model}]:`, data);
    throw new Error(data.error?.message || "Unknown OpenAI error");
  }

  return data;
}

// ✅ Firebase HTTPS Function
exports.chat = onRequest((req, res) => {
  corsHandler(req, res, async () => {
    if (req.method === "OPTIONS") {
      return res.status(204).send("");
    }

    if (req.method !== "POST") {
      return res.status(405).send("Method Not Allowed");
    }

    const { message } = req.body;
    const apiKey = process.env.OPENAI_API_KEY; // ✅ Use secret env

    try {
      // First try GPT-4o-mini
      let data = await getChatCompletion(message, "gpt-4o-mini", apiKey);

      // Fallback to gpt-3.5-turbo
      if (!data?.choices) {
        console.warn("⚠️ gpt-4o-mini failed. Falling back to gpt-3.5-turbo...");
        data = await getChatCompletion(message, "gpt-3.5-turbo", apiKey);
      }

      if (!data?.choices) {
        return res
          .status(500)
          .json({ answer: "⚠️ No valid response from OpenAI." });
      }

      const botAnswer = data.choices[0].message.content;

      // Escalation
      if (botAnswer.includes("outside the teaching of the Church of Christ")) {
        return res.json({ answer: botAnswer, escalate: true });
      }

      res.json({ answer: botAnswer, escalate: false });
    } catch (err) {
      console.error("❌ Server error:", err);
      res.status(500).json({ answer: "⚠️ Error connecting to OpenAI." });
    }
  });
});
