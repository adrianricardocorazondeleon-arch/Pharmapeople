import fs from "fs/promises";
import path from "path";
import { Handler } from "express";

// This file assumes a server environment where process.cwd() is repo root.
// Adjust paths if your runtime differs.

const DATA_FILE = path.join(process.cwd(), "src/data/site-content.json");

export const getHandler: Handler = async (req, res) => {
  try {
    const content = await fs.readFile(DATA_FILE, "utf-8");
    res.setHeader("Content-Type", "application/json");
    res.status(200).send(content);
  } catch (err) {
    res.status(500).json({ error: "No se pudo leer el archivo de contenido" });
  }
};

export const postHandler: Handler = async (req, res) => {
  try {
    const { password, content } = req.body;
    if (process.env.ADMIN_PASSWORD && password !== process.env.ADMIN_PASSWORD) {
      return res.status(401).json({ error: "Unauthorized" });
    }
    if (!content) return res.status(400).json({ error: "Falta el contenido" });
    await fs.writeFile(DATA_FILE, JSON.stringify(content, null, 2), "utf-8");
    // Also write a lightweight log commit file if needed
    res.status(200).json({ ok: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "No se pudo escribir el archivo" });
  }
};

// CommonJS export fallback to support different servers
export default function handler(req: any, res: any) {
  if (req.method === "GET") return getHandler(req, res);
  if (req.method === "POST") return postHandler(req, res);
  res.status(405).end();
}
