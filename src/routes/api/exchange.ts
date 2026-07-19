export default async function handler(req: any, res: any) {
  try {
    // Try exchangerate.host first
    const r = await fetch("https://api.exchangerate.host/latest?base=USD&symbols=VES");
    const data = await r.json();
    if (data && data.rates && data.rates.VES) {
      return res.status(200).json({ source: "exchangerate.host", rate: data.rates.VES, raw: data });
    }
    // fallback
    const r2 = await fetch("https://open.er-api.com/v6/latest/USD");
    const d2 = await r2.json();
    if (d2 && d2.rates && d2.rates.VES) {
      return res.status(200).json({ source: "er-api", rate: d2.rates.VES, raw: d2 });
    }
    return res.status(500).json({ error: "No se pudo obtener la tasa" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error al consultar APIs externas" });
  }
}
