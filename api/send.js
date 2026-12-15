// POST /api/send  { day, question, answer }  — only called when SHE taps "Send to Santa"
const { redis } = require("./_redis");
const DAYS = [19, 20, 21, 22, 23, 24, 101];

module.exports = async (req, res) => {
  if (req.method !== "POST") return res.status(405).json({ ok: false });
  try {
    const { day, question, answer } = req.body || {};
    const d = Number(day), a = String(answer || "").trim();
    if (!DAYS.includes(d) || !a) return res.status(400).json({ ok: false, error: "bad-input" });
    const entry = {
      day: d,
      question: String(question || "").slice(0, 300),
      answer: a.slice(0, 3000),
      at: new Date().toISOString(),
    };
    await redis("LPUSH", "answers", JSON.stringify(entry));
    await redis("LTRIM", "answers", 0, 499); // keep it small
    res.status(200).json({ ok: true });
  } catch (e) {
    res.status(e.message === "db-not-configured" ? 503 : 500).json({ ok: false, error: e.message });
  }
};
