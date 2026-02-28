"use client";

import { useEffect, useRef } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

// ── Custom marker icon using the primary brand color ──────────────────────────

function createMarkerIcon() {
  return L.divIcon({
    className: "",
    iconSize: [36, 44],
    iconAnchor: [18, 44],
    popupAnchor: [0, -44],
    html: `<svg xmlns="http://www.w3.org/2000/svg" width="36" height="44" viewBox="0 0 36 44" fill="none">
      <path d="M18 0C8.06 0 0 8.06 0 18c0 13.5 18 26 18 26s18-12.5 18-26C36 8.06 27.94 0 18 0z" fill="#14b866"/>
      <circle cx="18" cy="18" r="8" fill="white"/>
    </svg>`,
  });
}

// ── Single-venue map (venue detail page) ──────────────────────────────────────

interface VenueMapProps {
  lat: number;
  lng: number;
  name: string;
  address: string;
}

export default function VenueMap({ lat, lng, name, address }: VenueMapProps) {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);

  useEffect(() => {
    if (!mapRef.current || mapInstanceRef.current) return;

    const map = L.map(mapRef.current, {
      center: [lat, lng],
      zoom: 14,
      scrollWheelZoom: false,
      attributionControl: true,
    });

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
    }).addTo(map);

    const marker = L.marker([lat, lng], { icon: createMarkerIcon() }).addTo(
      map,
    );
    marker.bindPopup(
      `<div style="font-family:Manrope,sans-serif;padding:4px 0">
        <strong style="font-size:14px">${name}</strong><br/>
        <span style="font-size:12px;color:#64748b">${address}</span>
      </div>`,
      { closeButton: false, offset: [0, -8] },
    );

    mapInstanceRef.current = map;

    return () => {
      map.remove();
      mapInstanceRef.current = null;
    };
  }, [lat, lng, name, address]);

  return (
    <div
      ref={mapRef}
      className="w-full h-full rounded-2xl z-0"
      style={{ minHeight: 280 }}
    />
  );
}
