import React, { useEffect, useRef } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

type MarkerItem = {
  id: string;
  lat: number;
  lng: number;
  label?: string;
  address?: string;
};

export default function MapVenezuela({ onAdd }: { onAdd?: (m: MarkerItem) => void }) {
  const mapRef = useRef<HTMLDivElement | null>(null);
  const leafletMap = useRef<L.Map | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (!mapRef.current) return;
    // Center on Venezuela
    const center: L.LatLngExpression = [8.0, -66.0];
    leafletMap.current = L.map(mapRef.current, {
      center,
      zoom: 6,
    });

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 19,
      attribution: "© OpenStreetMap contributors",
    }).addTo(leafletMap.current);

    // click handler to add marker via prompt for address
    leafletMap.current.on("click", async (e: any) => {
      const address = prompt("Ingrese la dirección que desea geolocalizar:");
      if (!address) return;
      try {
        const q = encodeURIComponent(address + ", Venezuela");
        const res = await fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${q}`);
        const data = await res.json();
        if (!data || data.length === 0) {
          alert("Dirección no encontrada");
          return;
        }
        const place = data[0];
        const lat = parseFloat(place.lat);
        const lng = parseFloat(place.lon);
        const marker = L.marker([lat, lng]).addTo(leafletMap.current!);
        marker.bindPopup(`<b>${address}</b><br/>`).openPopup();
        const item: MarkerItem = {
          id: String(Date.now()),
          lat,
          lng,
          label: address,
          address,
        };
        // persist via API
        await fetch(`/api/markers`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ action: "add", marker: item }),
        });
        if (onAdd) onAdd(item);
      } catch (err) {
        console.error(err);
        alert("Error al geolocalizar la dirección");
      }
    });

    return () => {
      leafletMap.current?.remove();
      leafletMap.current = null;
    };
  }, []);

  return <div ref={mapRef} style={{ height: "60vh", width: "100%", borderRadius: 8 }} />;
}
