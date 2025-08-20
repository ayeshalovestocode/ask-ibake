// pages/api/chat.js

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const { message } = req.body;

  // Fake response for now (later we connect GPT-5 API)
  return res.status(200).json({
    reply: `🍪 Hi, I’m Baker Aisha! You asked: "${message}"`,
  });
}
