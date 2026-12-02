"use client";

import React, { useEffect, useRef, useState } from "react";
import type * as LeafletNS from "leaflet";
import "leaflet/dist/leaflet.css";
import { PackageRoute } from "@/data/routes";
import { Navigation, Eye, EyeOff, MapPin } from "lucide-react";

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
  const containerSectionRef = useRef<HTMLDivElement>(null);
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<LeafletNS.Map | null>(null);
  const markersRef = useRef<
    { day: number; marker: LeafletNS.Marker; lat: number; lng: number }[]
  >([]);

  const [shouldLoadMap, setShouldLoadMap] = useState(false);
  const [mapReady, setMapReady] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState(true);
  const activeDayRef = useRef(activeDay);
  const onSelectStopRef = useRef(onSelectStop);

  useEffect(() => {
    activeDayRef.current = activeDay;
  }, [activeDay]);

  useEffect(() => {
    onSelectStopRef.current = onSelectStop;
  }, [onSelectStop]);

  // Defer Leaflet initialization until near viewport or user tap
  useEffect(() => {
    if (shouldLoadMap) return;
    const el = containerSectionRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setShouldLoadMap(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setShouldLoadMap(true);
          observer.disconnect();
        }
      },
      { rootMargin: "250px 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [shouldLoadMap]);

  // Initialize Leaflet map from npm package
  useEffect(() => {
    if (!shouldLoadMap || !mobileExpanded || !mapContainerRef.current) return;

    let cancelled = false;

    async function initMap() {
      const L = (await import("leaflet")).default;
      if (cancelled || !mapContainerRef.current) return;

      // Self-hosted marker icons (never rely on unpkg)
      L.Icon.Default.mergeOptions({
        iconRetinaUrl: "/leaflet/marker-icon-2x.png",
        iconUrl: "/leaflet/marker-icon.png",
        shadowUrl: "/leaflet/marker-shadow.png",
      });

      if (mapInstanceRef.current) {
        try {
          mapInstanceRef.current.remove();
        } catch {
          // ignore
        }
        mapInstanceRef.current = null;
      }

      const map = L.map(mapContainerRef.current, {
        center: route.center,
        zoom: route.defaultZoom,
        zoomControl: true,
        scrollWheelZoom: false,
      });
      mapInstanceRef.current = map;

      const latLngs: [number, number][] = route.stops.map((s) => [s.lat, s.lng]);

      L.polyline(latLngs, {
        color: "#F5B700",
        weight: 7,
        opacity: 0.5,
      }).addTo(map);

      const polyline = L.polyline(latLngs, {
        color: "#2B2410",
        weight: 4,
        opacity: 0.85,
        dashArray: "6, 8",
        lineCap: "round",
      }).addTo(map);

      if (latLngs.length > 1) {
        map.fitBounds(polyline.getBounds().pad(0.12));
      }

      // Add tile layer after fitBounds so initial zoom tiles aren't requested and aborted
      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution:
          '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>',
        maxZoom: 18,
      }).addTo(map);

      markersRef.current = [];
      route.stops.forEach((stop) => {
        const isCurrentActive = activeDayRef.current === stop.day;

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
          if (onSelectStopRef.current) onSelectStopRef.current(stop.day);
        });

        markersRef.current.push({
          day: stop.day,
          marker,
          lat: stop.lat,
          lng: stop.lng,
        });
      });

      setMapReady(true);
    }

    initMap().catch((err) => {
      console.error("Leaflet map initialization error:", err);
    });

    return () => {
      cancelled = true;
      if (mapInstanceRef.current) {
        try {
          mapInstanceRef.current.remove();
        } catch {
          // ignore
        }
        mapInstanceRef.current = null;
      }
    };
  }, [shouldLoadMap, mobileExpanded, route]);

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
    <div
      ref={containerSectionRef}
      className="bg-white rounded-3xl border border-[#EADFC7] shadow-sm overflow-hidden space-y-0"
    >
      {/* Map Header */}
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

        <button
          type="button"
          onClick={() => setMobileExpanded(!mobileExpanded)}
          className="sm:hidden self-start inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[44px] rounded-full bg-white border border-[#EADFC7] text-xs font-bold text-[#2B2410]"
        >
          {mobileExpanded ? (
            <EyeOff className="w-3.5 h-3.5" />
          ) : (
            <Eye className="w-3.5 h-3.5" />
          )}
          <span>{mobileExpanded ? "Hide Map" : "View Route Map"}</span>
        </button>
      </div>

      {/* Map Body */}
      {mobileExpanded && (
        <div className="relative">
          <div
            ref={mapContainerRef}
            className="w-full aspect-[16/10] sm:aspect-[16/9] md:h-80 md:aspect-auto bg-[#EFE9DA] relative z-10"
            style={{ minHeight: "300px" }}
          >
            {(!shouldLoadMap || !mapReady) && (
              <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center bg-brand-bg/95 z-20">
                <MapPin className="w-8 h-8 text-[#F5B700] mb-2" />
                <span className="font-serif font-bold text-sm text-[#2B2410]">
                  {shouldLoadMap
                    ? "Rendering interactive route map..."
                    : `${route.stops.length}-Stop Circuit Route Ready`}
                </span>
                <span className="text-[11px] text-brand-brown-muted mt-1 max-w-xs">
                  {route.stops.map((s) => s.title).join(" → ")}
                </span>
                {!shouldLoadMap && (
                  <button
                    type="button"
                    onClick={() => setShouldLoadMap(true)}
                    className="mt-4 px-5 py-2.5 min-h-[44px] rounded-full bg-[#2B2410] text-[#F5B700] text-xs font-bold shadow-sm hover:bg-[#F5B700] hover:text-[#2B2410] transition-colors"
                  >
                    Show route map
                  </button>
                )}
              </div>
            )}
          </div>

          {/* Interactive Stops Strip */}
          <div className="p-4 sm:p-5 bg-white border-t border-[#EADFC7] flex flex-wrap sm:flex-nowrap items-center gap-2 sm:overflow-x-auto max-w-full min-w-0 scrollbar-none">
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
                    if (!shouldLoadMap) setShouldLoadMap(true);
                    if (onSelectStop) onSelectStop(stop.day);
                  }}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[44px] rounded-full text-xs font-bold whitespace-nowrap transition-all shrink-0 ${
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

          {/* Source Attribution */}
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
