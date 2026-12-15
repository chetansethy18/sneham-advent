// POST /api/delete  (header: x-santa-key)  { raw }  — removes one message from Santa's mailbox
const { redis } = require("./_redis");

module.exports = async (req, res) => {
  if (req.method !== "POST") return res.status(405).json({ ok: false });
  const key = process.env.SANTA_KEY;
  if (!key) return res.status(503).json({ ok: false, error: "santa-key-not-set" });
  if (req.headers["x-santa-key"] !== key) return res.status(401).json({ ok: false, error: "wrong-key" });
  try {
    const raw = String((req.body || {}).raw || "");
    if (!raw) return res.status(400).json({ ok: false, error: "bad-input" });
    const removed = await redis("LREM", "answers", 1, raw);
    res.status(200).json({ ok: true, removed });
  } catch (e) {
    res.status(500).json({ ok: false, error: e.message });
  }
};
