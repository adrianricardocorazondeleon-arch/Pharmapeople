import React, { useEffect, useState } from "react";

export default function AdminRoute() {
  const [content, setContent] = useState<any>(null);
  const [password, setPassword] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetch("/api/content").then((r) => r.json()).then(setContent).catch(() => {});
  }, []);

  async function save() {
    setSaving(true);
    try {
      const res = await fetch("/api/content", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password, content }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error || "Error");
      alert("Guardado");
    } catch (err) {
      alert("Error: " + String(err));
    } finally {
      setSaving(false);
    }
  }

  if (!content) return <div style={{ padding: 20 }}>Cargando...</div>;

  return (
    <div style={{ padding: 20 }}>
      <h1>Panel admin (editar contenido)</h1>
      <div style={{ marginBottom: 12 }}>
        <label>Contraseña admin: <input value={password} onChange={(e) => setPassword(e.target.value)} type="password"/></label>
      </div>
      <div>
        <label>Quiénes somos</label>
        <textarea value={content.quienes} onChange={(e) => setContent({ ...content, quienes: e.target.value })} style={{ width: "100%", height: 80 }} />
      </div>
      <div>
        <label>Misión</label>
        <textarea value={content.mision} onChange={(e) => setContent({ ...content, mision: e.target.value })} style={{ width: "100%", height: 80 }} />
      </div>
      <div>
        <label>Visión</label>
        <textarea value={content.vision} onChange={(e) => setContent({ ...content, vision: e.target.value })} style={{ width: "100%", height: 80 }} />
      </div>
      <div style={{ marginTop: 12 }}>
        <button onClick={save} disabled={saving}>Guardar</button>
      </div>

      <section style={{ marginTop: 30 }}>
        <h2>Marcadores guardados</h2>
        <MarkersAdmin />
      </section>

    </div>
  );
}

function MarkersAdmin() {
  const [markers, setMarkers] = useState<any[]>([]);
  const [address, setAddress] = useState("");

  useEffect(() => {
    fetch("/api/markers").then((r) => r.json()).then(setMarkers).catch(() => {});
  }, []);

  async function add() {
    if (!address) return alert("Ingrese una dirección");
    const res = await fetch("/api/markers", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ action: "add", marker: { address } }) });
    if (!res.ok) return alert("Error al agregar");
    const m = await res.json();
    setMarkers((s) => [...s, m]);
    setAddress("");
  }

  async function remove(id: string) {
    await fetch("/api/markers", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ action: "remove", id }) });
    setMarkers((s) => s.filter((x) => x.id !== id));
  }

  return (
    <div>
      <div style={{ display: "flex", gap: 8 }}>
        <input value={address} onChange={(e) => setAddress(e.target.value)} placeholder="Dirección, ciudad, etc" />
        <button onClick={add}>Agregar</button>
      </div>
      <ul>
        {markers.map((m) => (
          <li key={m.id} style={{ marginTop: 8 }}>
            {m.address} ({m.lat?.toFixed?.(4)}, {m.lng?.toFixed?.(4)}) <button onClick={() => remove(m.id)}>Eliminar</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
