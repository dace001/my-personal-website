require("dotenv").config();
const express = require("express");

const app = express();
const port = 3001;
const model = "gemini-3.5-flash-lite";

app.use(express.json());
app.use(express.static(__dirname));

app.post("/api/chat", async (req, res) => {
  console.log("DACE AI: Backend received a message");
  try {
    const { message } = req.body;
    if (!message || typeof message !== "string") {
      return res.status(400).json({ error: "Please enter a message." });
    }

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": process.env.GEMINI_API_KEY
        },
        body: JSON.stringify({
          system_instruction: {
            parts: [{ text: "You are DACE AI, a friendly assistant on the DACE personal portfolio website. Keep answers short." }]
          },
          contents: [{ role: "user", parts: [{ text: message }] }]
        })
      }
    );

    const data = await response.json();
    if (!response.ok) {
      throw new Error(`${response.status} ${data.error?.message}`);
    }

    const reply = data.candidates?.[0]?.content?.parts
      ?.map((part) => part.text || "")
      .join("");
    if (!reply) throw new Error("Gemini sent an empty reply");

    res.json({ reply });
  } catch (error) {
    console.log("AI Error:", error.message);
    res.status(500).json({ error: "Sorry, DACE AI is temporarily unavailable." });
  }
});

app.listen(port, () => {
  console.log(`DACE AI server running at http://localhost:${port}`);
});