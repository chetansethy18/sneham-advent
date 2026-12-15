// GET /api/answers  (header: x-santa-key)  — read by Santa's dashboard only
const { redis } = require("./_redis");

module.exports = async (req, res) => {
  const key = process.env.SANTA_KEY;
  if (!key) return res.status(503).json({ ok: false, error: "santa-key-not-set" });
  if (req.headers["x-santa-key"] !== key) return res.status(401).json({ ok: false, error: "wrong-key" });
  try {
    const list = (await redis("LRANGE", "answers", 0, 499)) || [];
    res.setHeader("Cache-Control", "no-store");
    res.status(200).json({ ok: true, answers: list.map((s) => ({ ...JSON.parse(s), raw: s })) });
  } catch (e) {
    res.status(e.message === "db-not-configured" ? 503 : 500).json({ ok: false, error: e.message });
  }
};
