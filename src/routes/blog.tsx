import React, { useEffect, useState } from "react";
import FloatingSocials from "../components/FloatingSocials";
import MapVenezuela from "../components/MapVenezuela";

type Post = { id: string; title: string; category: string; excerpt?: string };

export default function BlogRoute() {
  const [posts] = useState<Post[]>([
    { id: "1", title: "Beneficios de la manzanilla", category: "Bienestar" },
    { id: "2", title: "Suplementos para la energía", category: "Suplementos" },
    { id: "3", title: "Cómo mejorar tu sueño", category: "Bienestar" },
  ]);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [content, setContent] = useState<any>(null);

  useEffect(() => {
    fetch("/api/content").then((r) => r.json()).then(setContent).catch(() => {});
  }, []);

  const filtered = posts.filter((p) => {
    if (category !== "all" && p.category !== category) return false;
    if (query && !p.title.toLowerCase().includes(query.toLowerCase())) return false;
    return true;
  });

  return (
    <div style={{ padding: 20 }}>
      <FloatingSocials />
      <header style={{ marginBottom: 20 }}>
        <h1>{content?.blog?.slogan || "Medícate con Pharmapeople"}</h1>
        <p>{content?.blog?.subtitle || "Aprende que tan buena es la medicina natural para tu bienestar"}</p>
      </header>

      <section style={{ marginBottom: 20 }}>
        <label>
          Buscar:
          <input value={query} onChange={(e) => setQuery(e.target.value)} style={{ marginLeft: 8 }} />
        </label>
        <label style={{ marginLeft: 16 }}>
          Filtro:
          <select value={category} onChange={(e) => setCategory(e.target.value)} style={{ marginLeft: 8 }}>
            <option value="all">Todos</option>
            <option value="Bienestar">Bienestar</option>
            <option value="Suplementos">Suplementos</option>
            <option value="Educación">Educación</option>
          </select>
        </label>
      </section>

      <ul>
        {filtered.map((p) => (
          <li key={p.id} style={{ padding: 8, borderBottom: "1px solid #eee" }}>
            <strong>{p.title}</strong> <em style={{ marginLeft: 8 }}>{p.category}</em>
          </li>
        ))}
      </ul>

      <section style={{ marginTop: 40 }}>
        <h2>Mapa</h2>
        <MapVenezuela />
      </section>
    </div>
  );
}
