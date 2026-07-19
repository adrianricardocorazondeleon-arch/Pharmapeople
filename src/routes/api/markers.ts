import fs from "fs/promises";
import path from "path";
import fetch from "node-fetch";

const DATA_FILE = path.join(process.cwd(), "src/data/markers.json");

export default async function handler(req: any, res: any) {
  try {
    if (req.method === "GET") {
      const data = await fs.readFile(DATA_FILE, "utf-8");
      return res.status(200).json(JSON.parse(data || "[]"));
    }

    if (req.method === "POST") {
      const body = req.body || {};
      // Expect actions: add, remove, replace
      const action = body.action;
      const markersRaw = await fs.readFile(DATA_FILE, "utf-8");
      const markers = JSON.parse(markersRaw || "[]");
      if (action === "add") {
        let marker = body.marker;
        // If marker provides address but no coords, geocode
        if (marker.address && (!marker.lat || !marker.lng)) {
          const q = encodeURIComponent(marker.address + ", Venezuela");
          const nomUrl = `https://nominatim.openstreetmap.org/search?format=json&q=${q}`;
          const r = await fetch(nomUrl, { headers: { "User-Agent": "Pharmapeople/1.0" } });
          const results = await r.json();
          if (!results || results.length === 0) {
            return res.status(400).json({ error: "Dirección no encontrada" });
          }
          marker.lat = parseFloat(results[0].lat);
          marker.lng = parseFloat(results[0].lon);
        }
        marker.id = String(Date.now());
        markers.push(marker);
        await fs.writeFile(DATA_FILE, JSON.stringify(markers, null, 2), "utf-8");
        return res.status(200).json(marker);
      }

      if (action === "replace") {
        const newMarkers = body.markers || [];
        await fs.writeFile(DATA_FILE, JSON.stringify(newMarkers, null, 2), "utf-8");
        return res.status(200).json({ ok: true });
      }

      if (action === "remove") {
        const id = body.id;
        const filtered = markers.filter((m: any) => m.id !== id);
        await fs.writeFile(DATA_FILE, JSON.stringify(filtered, null, 2), "utf-8");
        return res.status(200).json({ ok: true });
      }

      return res.status(400).json({ error: "Acción desconocida" });
    }

    res.status(405).end();
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error interno" });
  }
}
