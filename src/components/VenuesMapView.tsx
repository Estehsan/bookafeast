"use client";

import { useEffect, useRef, useCallback } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import type { Venue } from "@/lib/data";

// ── Custom marker icon ────────────────────────────────────────────────────────

function createMarkerIcon(selected = false) {
  const color = selected ? "#0f7a42" : "#14b866";
  const size = selected ? 44 : 36;
  const r = selected ? 10 : 8;
  return L.divIcon({
    className: "",
    iconSize: [size, size + 8],
    iconAnchor: [size / 2, size + 8],
    popupAnchor: [0, -(size + 8)],
    html: `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size + 8}" viewBox="0 0 ${size} ${size + 8}" fill="none">
      <path d="M${size / 2} 0C${size * 0.224} 0 0 ${size * 0.224} 0 ${size / 2}c0 ${size * 0.375} ${size / 2} ${size * 0.722} ${size / 2} ${size * 0.722}s${size / 2}-${size * 0.347} ${size / 2}-${size * 0.722}C${size} ${size * 0.224} ${size * 0.776} 0 ${size / 2} 0z" fill="${color}"/>
      <circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="white"/>
    </svg>`,
  });
}

// ── Label marker (venue name on map) ──────────────────────────────────────────

function createLabelIcon(name: string, price: number) {
  return L.divIcon({
    className: "",
    iconSize: [0, 0],
    iconAnchor: [0, -6],
    html: `<div style="
      position:absolute;bottom:100%;left:50%;transform:translateX(-50%);
      background:white;border:1.5px solid #e2e8f0;border-radius:8px;
      padding:3px 8px;white-space:nowrap;font-family:Manrope,sans-serif;
      box-shadow:0 2px 8px rgba(0,0,0,.1);pointer-events:none;
      font-size:11px;font-weight:700;color:#0f172a;
    ">$${price}/hr · ${name}</div>`,
  });
}

// ── Props ─────────────────────────────────────────────────────────────────────

interface VenuesMapViewProps {
  venues: Venue[];
  onVenueClick?: (venueId: string) => void;
  userLocation?: { lat: number; lng: number } | null;
  className?: string;
}

export default function VenuesMapView({
  venues,
  onVenueClick,
  userLocation,
  className = "",
}: VenuesMapViewProps) {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const markersRef = useRef<L.LayerGroup | null>(null);

  // Stable callback ref for venue clicks
  const onVenueClickRef = useRef(onVenueClick);
  onVenueClickRef.current = onVenueClick;

  const updateMarkers = useCallback((map: L.Map, venueList: Venue[]) => {
    if (markersRef.current) {
      markersRef.current.clearLayers();
    } else {
      markersRef.current = L.layerGroup().addTo(map);
    }

    for (const v of venueList) {
      // Pin marker
      const marker = L.marker([v.lat, v.lng], { icon: createMarkerIcon() });
      marker.bindPopup(
        `<div style="font-family:Manrope,sans-serif;padding:4px 0;min-width:180px">
          <strong style="font-size:14px;display:block;margin-bottom:4px">${v.name}</strong>
          <span style="font-size:12px;color:#64748b;display:block;margin-bottom:4px">${v.address}</span>
          <span style="font-size:12px;color:#64748b">Up to ${v.guests} guests · From $${v.pricePerHour}/hr</span>
          <br/><a href="/venues/${v.id}" style="display:inline-block;margin-top:8px;color:#14b866;font-weight:700;font-size:12px;text-decoration:none">View details →</a>
        </div>`,
        { closeButton: false, offset: [0, -8] },
      );
      marker.on("click", () => {
        onVenueClickRef.current?.(v.id);
      });
      markersRef.current!.addLayer(marker);

      // Price label marker
      const label = L.marker([v.lat, v.lng], {
        icon: createLabelIcon(v.name, v.pricePerHour),
        interactive: false,
        zIndexOffset: -1000,
      });
      markersRef.current!.addLayer(label);
    }

    // Fit bounds
    if (venueList.length > 0) {
      const bounds = L.latLngBounds(
        venueList.map((v) => [v.lat, v.lng] as L.LatLngTuple),
      );
      map.fitBounds(bounds, { padding: [50, 50], maxZoom: 12 });
    }
  }, []);

  // Initialise map once
  useEffect(() => {
    if (!mapRef.current || mapInstanceRef.current) return;

    const map = L.map(mapRef.current, {
      center: [59.33, 18.07], // Sweden default
      zoom: 6,
      scrollWheelZoom: true,
      attributionControl: true,
    });

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
    }).addTo(map);

    mapInstanceRef.current = map;
    updateMarkers(map, venues);

    return () => {
      map.remove();
      mapInstanceRef.current = null;
      markersRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Update markers when venues change
  useEffect(() => {
    if (!mapInstanceRef.current) return;
    updateMarkers(mapInstanceRef.current, venues);
  }, [venues, updateMarkers]);

  // Show user location
  useEffect(() => {
    if (!mapInstanceRef.current || !userLocation) return;
    const map = mapInstanceRef.current;

    const userIcon = L.divIcon({
      className: "",
      iconSize: [20, 20],
      iconAnchor: [10, 10],
      html: `<div style="width:20px;height:20px;background:#3b82f6;border:3px solid white;border-radius:50%;box-shadow:0 0 0 3px rgba(59,130,246,.3)"></div>`,
    });

    const userMarker = L.marker([userLocation.lat, userLocation.lng], {
      icon: userIcon,
    }).addTo(map);
    userMarker.bindPopup(
      `<div style="font-family:Manrope,sans-serif;font-size:13px;font-weight:600;padding:2px 0">Your location</div>`,
      { closeButton: false },
    );

    return () => {
      userMarker.remove();
    };
  }, [userLocation]);

  return (
    <div
      ref={mapRef}
      className={`w-full h-full z-0 rounded-2xl ${className}`}
      style={{ minHeight: 400 }}
    />
  );
}
