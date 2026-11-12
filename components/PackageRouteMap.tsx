"use client";

import React, { useEffect, useRef, useState } from "react";
import { PackageRoute, RouteStop } from "@/data/routes";
import { MapPin, Navigation, Eye, EyeOff, Layers, ExternalLink } from "lucide-react";

interface PackageRouteMapProps {
  route: PackageRoute;
  activeDay?: number | null;
  onSelectStop?: (day: number) => void;
}

export default function PackageRouteMap({
  route,
  activeDay = 1,
  onSelectStop,
}: PackageRouteMapProps) {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<any>(null);
  const markersRef = useRef<any[]>([]);
  const polylineRef = useRef<any>(null);
  const [leafletLoaded, setLeafletLoaded] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState(true);

  // Load Leaflet dynamically in the browser
  useEffect(() => {
    if (typeof window === "undefined") return;

    // Check if Leaflet already loaded
    if ((window as any).L) {
      setLeafletLoaded(true);
      return;
    }

    // Load Leaflet CSS
    if (!document.getElementById("leaflet-css")) {
      const link = document.createElement("link");
      link.id = "leaflet-css";
      link.rel = "stylesheet";
      link.href = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css";
      document.head.appendChild(link);
    }

    // Load Leaflet JS
    if (!document.getElementById("leaflet-js")) {
      const script = document.createElement("script");
      script.id = "leaflet-js";
      script.src = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.js";
      script.async = true;
      script.onload = () => {
        setLeafletLoaded(true);
      };
      document.body.appendChild(script);
    } else {
      const interval = setInterval(() => {
        if ((window as any).L) {
          clearInterval(interval);
          setLeafletLoaded(true);
        }
      }, 100);
      return () => clearInterval(interval);
    }
  }, []);

  // Initialize and update map
  useEffect(() => {
    if (!leafletLoaded || !mapContainerRef.current) return;
    const L = (window as any).L;
    if (!L) return;

    // Destroy existing instance if any
    if (mapInstanceRef.current) {
      try {
        mapInstanceRef.current.remove();
      } catch (e) {}
      mapInstanceRef.current = null;
    }

    try {
      const map = L.map(mapContainerRef.current, {
        center: route.center,
        zoom: route.defaultZoom,
        zoomControl: true,
        scrollWheelZoom: false,
      });
      mapInstanceRef.current = map;

      // OpenStreetMap tile layer
      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>',
        maxZoom: 18,
      }).addTo(map);

      // Collect lat/lngs for polyline
      const latLngs = route.stops.map((s) => [s.lat, s.lng]);

      // Add animated / styled polyline connecting stops
      const polyline = L.polyline(latLngs, {
        color: "#2B2410",
        weight: 4,
        opacity: 0.85,
        dashArray: "6, 8",
        lineCap: "round",
      }).addTo(map);

      // Accent border line under polyline
      L.polyline(latLngs, {
        color: "#F5B700",
        weight: 7,
        opacity: 0.5,
      }).addTo(map);

      polylineRef.current = polyline;

      // Fit bounds with padding
      if (latLngs.length > 1) {
        map.fitBounds(polyline.getBounds().pad(0.12));
      }

      // Add numbered custom markers
      markersRef.current = [];
      route.stops.forEach((stop) => {
        const isCurrentActive = activeDay === stop.day;

        const pinHtml = `
          <div class="relative flex items-center justify-center cursor-pointer group" style="width: 36px; height: 36px;">
            <div class="w-8 h-8 rounded-full flex items-center justify-center font-serif font-black text-xs shadow-xl transition-all duration-300 ${
              isCurrentActive
                ? "bg-[#F5B700] text-[#2B2410] scale-125 ring-4 ring-[#2B2410]"
                : "bg-[#2B2410] text-[#F5B700] ring-2 ring-white hover:scale-110"
            }">
              ${stop.day}
            </div>
            ${
              isCurrentActive
                ? '<div class="absolute -bottom-1 w-2 h-2 bg-[#F5B700] rotate-45"></div>'
                : ""
            }
          </div>
        `;

        const icon = L.divIcon({
          className: "custom-stop-marker",
          html: pinHtml,
          iconSize: [36, 36],
          iconAnchor: [18, 18],
        });

        const marker = L.marker([stop.lat, stop.lng], { icon })
          .addTo(map)
          .bindPopup(`
            <div style="font-family: sans-serif; font-size: 12px; color: #2B2410; min-width: 140px; padding: 2px;">
              <strong style="color: #F5B700; font-size: 10px; text-transform: uppercase; letter-spacing: 0.05em; display: block;">Day ${stop.day} Stop</strong>
              <strong style="font-size: 13px; font-weight: 800; display: block; margin: 2px 0;">${stop.name}</strong>
              <p style="margin: 4px 0 0; color: #666; font-size: 11px; line-height: 1.4;">${stop.description}</p>
            </div>
          `);

        marker.on("click", () => {
          if (onSelectStop) onSelectStop(stop.day);
        });

        markersRef.current.push({ day: stop.day, marker, lat: stop.lat, lng: stop.lng });
      });
    } catch (err) {
      console.error("Leaflet map initialization error:", err);
    }

    return () => {
      if (mapInstanceRef.current) {
        try {
          mapInstanceRef.current.remove();
        } catch (e) {}
        mapInstanceRef.current = null;
      }
    };
  }, [leafletLoaded, route]);

  // Center/highlight active stop when activeDay changes
  useEffect(() => {
    if (!mapInstanceRef.current || !activeDay) return;
    const activeItem = markersRef.current.find((m) => m.day === activeDay);
    if (activeItem) {
      mapInstanceRef.current.panTo([activeItem.lat, activeItem.lng], {
        animate: true,
        duration: 0.8,
      });
      activeItem.marker.openPopup();
    }
  }, [activeDay]);

  return (
    <div className="bg-white rounded-3xl border border-[#EADFC7] shadow-sm overflow-hidden space-y-0">
      {/* Map Header with Stop Selector */}
      <div className="p-5 sm:p-6 bg-brand-bg/70 border-b border-[#EADFC7] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F5B700]/20 text-[#2B2410] text-[11px] font-bold border border-[#F5B700]/40 mb-1.5">
            <Navigation className="w-3.5 h-3.5 text-[#F5B700]" />
            <span>Interactive Route Map • OpenStreetMap</span>
          </div>
          <h3 className="font-serif font-black text-xl sm:text-2xl text-[#2B2410]">
            Circuit Route & Itinerary Stops
          </h3>
          <p className="text-xs text-brand-brown-muted mt-0.5">
            Follow the day-by-day path with verified stop coordinates across the region.
          </p>
        </div>

        {/* Mobile Collapse / Expand Button */}
        <button
          type="button"
          onClick={() => setMobileExpanded(!mobileExpanded)}
          className="sm:hidden self-start inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white border border-[#EADFC7] text-xs font-bold text-[#2B2410]"
        >
          {mobileExpanded ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
          <span>{mobileExpanded ? "Hide Map" : "View Route Map"}</span>
        </button>
      </div>

      {/* Map Body */}
      {mobileExpanded && (
        <div className="relative">
          <div
            ref={mapContainerRef}
            className="w-full h-[320px] sm:h-[420px] bg-[#E8E0D0] relative z-10"
            style={{ minHeight: "300px" }}
          >
            {!leafletLoaded && (
              <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center bg-brand-bg/90">
                <Navigation className="w-8 h-8 text-[#F5B700] animate-bounce mb-2" />
                <span className="font-serif font-bold text-sm text-[#2B2410]">
                  Loading OpenStreetMap route tiles...
                </span>
                <span className="text-[11px] text-brand-brown-muted mt-1">
                  Connecting to OpenStreetMap contributors
                </span>
              </div>
            )}
          </div>

          {/* Interactive Stops Strip below map */}
          <div className="p-4 sm:p-5 bg-white border-t border-[#EADFC7] flex items-center gap-2 overflow-x-auto scrollbar-none">
            <span className="text-[11px] font-bold uppercase tracking-wider text-brand-brown-muted shrink-0 mr-1">
              Select Stop:
            </span>
            {route.stops.map((stop) => {
              const isActive = activeDay === stop.day;
              return (
                <button
                  key={stop.day}
                  type="button"
                  onClick={() => {
                    if (onSelectStop) onSelectStop(stop.day);
                  }}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-all shrink-0 ${
                    isActive
                      ? "bg-[#2B2410] text-[#F5B700] shadow-sm scale-105"
                      : "bg-brand-bg text-[#2B2410] hover:bg-brand-cream border border-[#EADFC7]"
                  }`}
                >
                  <span className="w-4 h-4 rounded-full bg-[#F5B700] text-[#2B2410] text-[10px] flex items-center justify-center font-serif font-black">
                    {stop.day}
                  </span>
                  <span>{stop.title}</span>
                </button>
              );
            })}
          </div>

          {/* Source Attribution Note */}
          <div className="px-5 py-2.5 bg-brand-cream/40 border-t border-[#EADFC7] text-[11px] text-brand-brown-muted flex items-center justify-between">
            <span>{route.sourceNote}</span>
            <span className="hidden sm:inline font-mono text-[10px] text-gray-500">
              Leaflet & OSM Tiles
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
