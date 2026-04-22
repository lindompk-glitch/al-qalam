import { Button } from "@/components/ui/button";
import { AlertCircle, Compass, Loader2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Layout } from "../components/Layout";

// ── Mecca coordinates ─────────────────────────────────────────────────────────
const MECCA_LAT = 21.4225;
const MECCA_LNG = 39.8262;

// ── Math helpers ──────────────────────────────────────────────────────────────
function toRad(deg: number) {
  return (deg * Math.PI) / 180;
}

/** Great-circle bearing from user → Mecca [0–360] */
function calcBearing(lat1: number, lng1: number): number {
  const dLng = toRad(MECCA_LNG - lng1);
  const φ1 = toRad(lat1);
  const φ2 = toRad(MECCA_LAT);
  const y = Math.sin(dLng) * Math.cos(φ2);
  const x =
    Math.cos(φ1) * Math.sin(φ2) - Math.sin(φ1) * Math.cos(φ2) * Math.cos(dLng);
  return ((Math.atan2(y, x) * 180) / Math.PI + 360) % 360;
}

/** Haversine distance in km */
function calcDistance(lat1: number, lng1: number): number {
  const R = 6371;
  const dLat = toRad(MECCA_LAT - lat1);
  const dLng = toRad(MECCA_LNG - lng1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) *
      Math.cos(toRad(MECCA_LAT)) *
      Math.sin(dLng / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

type GeoStatus = "idle" | "loading" | "success" | "denied" | "error";

interface GeoInfo {
  lat: number;
  lng: number;
  bearing: number;
  distanceKm: number;
}

// ── Compass Rose ──────────────────────────────────────────────────────────────
function CompassRose({
  bearing,
  deviceHeading,
}: {
  bearing: number;
  deviceHeading: number | null;
}) {
  // If we have a device compass heading, rotate the rose so North stays "up" in world-space.
  const roseRotation = deviceHeading !== null ? -deviceHeading : 0;
  // The needle always points at the Qibla bearing (relative to the rose).
  const needleAngle = bearing + roseRotation;

  const cardinals = [
    { label: "N", deg: 0 },
    { label: "E", deg: 90 },
    { label: "S", deg: 180 },
    { label: "O", deg: 270 },
  ];

  const size = 280;
  const cx = size / 2;
  const cy = size / 2;
  const outerR = 126;
  const tickOuterR = 118;

  return (
    <div
      className="relative flex items-center justify-center"
      aria-label="Boussole de la Qibla"
      data-ocid="qibla.compass"
    >
      {/* Ambient glow ring */}
      <div className="absolute w-72 h-72 rounded-full shadow-glow-accent pointer-events-none" />

      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        aria-hidden="true"
        className="relative z-10"
        style={{
          transform: `rotate(${roseRotation}deg)`,
          transition: "transform 0.7s cubic-bezier(0.4, 0, 0.2, 1)",
          willChange: "transform",
        }}
      >
        {/* Background fill */}
        <circle cx={cx} cy={cy} r={outerR} fill="oklch(var(--card))" />

        {/* Outer ring */}
        <circle
          cx={cx}
          cy={cy}
          r={outerR}
          fill="none"
          stroke="oklch(var(--primary) / 0.35)"
          strokeWidth="2"
        />

        {/* Secondary ring */}
        <circle
          cx={cx}
          cy={cy}
          r={outerR - 14}
          fill="none"
          stroke="oklch(var(--primary) / 0.12)"
          strokeWidth="1"
        />

        {/* Inner decorative ring */}
        <circle
          cx={cx}
          cy={cy}
          r={66}
          fill="oklch(var(--background) / 0.6)"
          stroke="oklch(var(--primary) / 0.2)"
          strokeWidth="1"
        />

        {/* Degree ticks */}
        {Array.from({ length: 72 }).map((_, i) => {
          const deg = i * 5;
          const rad = toRad(deg);
          const isMajor = deg % 30 === 0;
          const isCardinal = deg % 90 === 0;
          const inner = isCardinal
            ? tickOuterR - 18
            : isMajor
              ? tickOuterR - 12
              : tickOuterR - 6;
          const x1 = cx + inner * Math.sin(rad);
          const y1 = cy - inner * Math.cos(rad);
          const x2 = cx + tickOuterR * Math.sin(rad);
          const y2 = cy - tickOuterR * Math.cos(rad);
          return (
            <line
              key={deg}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke={
                isCardinal
                  ? "oklch(var(--primary) / 0.7)"
                  : isMajor
                    ? "oklch(var(--primary) / 0.45)"
                    : "oklch(var(--primary) / 0.2)"
              }
              strokeWidth={isCardinal ? 2 : isMajor ? 1.5 : 0.8}
              strokeLinecap="round"
            />
          );
        })}

        {/* Cardinal labels */}
        {cardinals.map(({ label, deg }) => {
          const rad = toRad(deg);
          const r = outerR - 30;
          const x = cx + r * Math.sin(rad);
          const y = cy - r * Math.cos(rad);
          const isNorth = label === "N";
          return (
            <text
              key={label}
              x={x}
              y={y}
              textAnchor="middle"
              dominantBaseline="central"
              fontSize={isNorth ? "16" : "13"}
              fontWeight={isNorth ? "700" : "600"}
              fill={
                isNorth
                  ? "oklch(var(--primary))"
                  : "oklch(var(--primary) / 0.6)"
              }
              fontFamily="var(--font-display)"
            >
              {label}
            </text>
          );
        })}

        {/* Intercardinal labels */}
        {[
          { label: "NE", deg: 45 },
          { label: "SE", deg: 135 },
          { label: "SO", deg: 225 },
          { label: "NO", deg: 315 },
        ].map(({ label, deg }) => {
          const rad = toRad(deg);
          const r = outerR - 30;
          const x = cx + r * Math.sin(rad);
          const y = cy - r * Math.cos(rad);
          return (
            <text
              key={label}
              x={x}
              y={y}
              textAnchor="middle"
              dominantBaseline="central"
              fontSize="9"
              fontWeight="400"
              fill="oklch(var(--primary) / 0.35)"
              fontFamily="var(--font-display)"
            >
              {label}
            </text>
          );
        })}

        {/* ── Qibla needle (rotates independently) ── */}
        <g
          style={{
            transform: `rotate(${needleAngle}deg)`,
            transformOrigin: `${cx}px ${cy}px`,
            transition: "transform 0.7s cubic-bezier(0.4, 0, 0.2, 1)",
            willChange: "transform",
          }}
        >
          {/* North tip — gold, points toward Mecca */}
          <polygon
            points={`${cx},${cy - 60} ${cx - 7},${cy + 10} ${cx},${cy + 18} ${cx + 7},${cy + 10}`}
            fill="oklch(var(--accent))"
            opacity="0.95"
          />
          {/* South counter-tip — muted */}
          <polygon
            points={`${cx},${cy + 52} ${cx - 6},${cy + 10} ${cx},${cy + 18} ${cx + 6},${cy + 10}`}
            fill="oklch(var(--muted-foreground) / 0.25)"
          />

          {/* Center cap */}
          <circle cx={cx} cy={cy} r="8" fill="oklch(var(--accent))" />
          <circle cx={cx} cy={cy} r="4" fill="oklch(var(--background))" />

          {/* Kaaba icon at needle tip */}
          <g transform={`translate(${cx - 8}, ${cy - 80})`}>
            <rect
              x="0"
              y="0"
              width="16"
              height="12"
              rx="2"
              fill="oklch(var(--accent))"
              stroke="oklch(var(--accent-foreground) / 0.3)"
              strokeWidth="0.8"
            />
            <line
              x1="0"
              y1="4"
              x2="16"
              y2="4"
              stroke="oklch(var(--accent-foreground) / 0.25)"
              strokeWidth="0.7"
            />
            <rect
              x="5"
              y="5"
              width="6"
              height="7"
              rx="1"
              fill="oklch(var(--accent-foreground) / 0.2)"
            />
          </g>
        </g>
      </svg>
    </div>
  );
}

// ── Stat card ─────────────────────────────────────────────────────────────────
function StatCard({
  label,
  value,
  sub,
  wide,
}: {
  label: string;
  value: string;
  sub?: string;
  wide?: boolean;
}) {
  return (
    <div
      className={`bg-card border border-border rounded-xl px-5 py-4 flex flex-col gap-0.5 text-center${wide ? " col-span-2" : ""}`}
    >
      <p className="text-xs text-muted-foreground font-body uppercase tracking-widest">
        {label}
      </p>
      <p className="text-heading-md text-foreground tabular-nums">{value}</p>
      {sub && <p className="text-xs text-muted-foreground font-body">{sub}</p>}
    </div>
  );
}

// ── Page ──────────────────────────────────────────────────────────────────────
export function QiblaPage() {
  const [status, setStatus] = useState<GeoStatus>("idle");
  const [errorMsg, setErrorMsg] = useState<string>("");
  const [geo, setGeo] = useState<GeoInfo | null>(null);
  const [deviceHeading, setDeviceHeading] = useState<number | null>(null);
  const watchIdRef = useRef<number | null>(null);

  // ── Geolocation ────────────────────────────────────────────────────────────
  useEffect(() => {
    if (!navigator.geolocation) {
      setStatus("error");
      setErrorMsg(
        "La géolocalisation n'est pas supportée par votre navigateur.",
      );
      return;
    }
    setStatus("loading");

    watchIdRef.current = navigator.geolocation.watchPosition(
      (pos) => {
        const lat = pos.coords.latitude;
        const lng = pos.coords.longitude;
        setGeo({
          lat,
          lng,
          bearing: calcBearing(lat, lng),
          distanceKm: calcDistance(lat, lng),
        });
        setStatus("success");
      },
      (err) => {
        if (err.code === GeolocationPositionError.PERMISSION_DENIED) {
          setStatus("denied");
          setErrorMsg(
            "Accès à la localisation refusé. Veuillez autoriser la géolocalisation dans les paramètres de votre navigateur, puis rechargez la page.",
          );
        } else {
          setStatus("error");
          setErrorMsg("Impossible d'obtenir votre position. Réessayez.");
        }
      },
      { enableHighAccuracy: true, timeout: 12000 },
    );

    return () => {
      if (watchIdRef.current !== null) {
        navigator.geolocation.clearWatch(watchIdRef.current);
      }
    };
  }, []);

  // ── Device orientation (compass heading) ──────────────────────────────────
  useEffect(() => {
    function handleOrientation(e: DeviceOrientationEvent) {
      if (e.alpha !== null) setDeviceHeading(e.alpha);
    }
    window.addEventListener(
      "deviceorientationabsolute",
      handleOrientation as EventListener,
      true,
    );
    window.addEventListener(
      "deviceorientation",
      handleOrientation as EventListener,
      true,
    );
    return () => {
      window.removeEventListener(
        "deviceorientationabsolute",
        handleOrientation as EventListener,
        true,
      );
      window.removeEventListener(
        "deviceorientation",
        handleOrientation as EventListener,
        true,
      );
    };
  }, []);

  function retry() {
    window.location.reload();
  }

  const formattedPos = geo
    ? `${Math.abs(geo.lat).toFixed(4)}° ${geo.lat >= 0 ? "N" : "S"} · ${Math.abs(geo.lng).toFixed(4)}° ${geo.lng >= 0 ? "E" : "O"}`
    : null;

  return (
    <Layout>
      <div
        className="py-6 flex flex-col items-center gap-8"
        data-ocid="qibla.page"
      >
        {/* Title */}
        <div className="text-center space-y-1 animate-fade-up">
          <h1 className="text-heading-lg text-foreground">
            Direction de la Qibla
          </h1>
          <p className="arabic-text text-2xl text-accent" dir="rtl" lang="ar">
            القبلة
          </p>
          <p className="text-body-sm text-muted-foreground">
            Orientez-vous vers la Kaaba à La Mecque
          </p>
        </div>

        {/* ── Loading ── */}
        {status === "loading" && (
          <div
            className="flex flex-col items-center gap-4 animate-fade-in"
            data-ocid="qibla.loading_state"
          >
            <div className="w-72 h-72 rounded-full bg-card border border-border flex items-center justify-center shadow-glow-accent">
              <div className="flex flex-col items-center gap-3">
                <Loader2 size={32} className="animate-spin text-primary/60" />
                <p className="text-sm text-muted-foreground font-body">
                  Localisation en cours…
                </p>
              </div>
            </div>
          </div>
        )}

        {/* ── Permission denied ── */}
        {(status === "denied" || status === "error") && (
          <div
            className="w-full bg-destructive/8 border border-destructive/25 rounded-xl p-6 flex flex-col items-center gap-4 text-center animate-fade-up"
            data-ocid="qibla.error_state"
          >
            <AlertCircle size={36} className="text-destructive" />
            <div className="space-y-1.5">
              <h2 className="text-heading-md text-foreground">
                {status === "denied"
                  ? "Accès à la localisation refusé"
                  : "Géolocalisation non disponible"}
              </h2>
              <p className="text-body-sm text-muted-foreground max-w-xs">
                {errorMsg}
              </p>
            </div>
            <Button
              variant="outline"
              onClick={retry}
              data-ocid="qibla.retry_button"
              className="gap-2"
            >
              <Compass size={16} />
              Réessayer
            </Button>
          </div>
        )}

        {/* ── Success ── */}
        {status === "success" && geo && (
          <>
            <div className="animate-fade-in">
              <CompassRose
                bearing={geo.bearing}
                deviceHeading={deviceHeading}
              />
            </div>

            {/* Bearing badge */}
            <div className="flex flex-col items-center gap-1 -mt-2 animate-fade-up">
              <div className="inline-flex items-center gap-2 bg-accent/10 border border-accent/30 rounded-full px-5 py-2">
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  className="text-accent"
                  stroke="currentColor"
                  strokeWidth="2"
                  aria-hidden="true"
                >
                  <polygon points="3 11 22 2 13 21 11 13 3 11" />
                </svg>
                <span className="text-heading-md text-accent tabular-nums">
                  {geo.bearing.toFixed(1)}°
                </span>
              </div>
              <p className="text-xs text-muted-foreground font-body">
                depuis le Nord vrai
              </p>
            </div>

            {/* Stats grid */}
            <div
              className="w-full grid grid-cols-2 gap-3 animate-fade-up"
              data-ocid="qibla.stats_panel"
            >
              <StatCard
                label="Distance à La Mecque"
                value={`${Math.round(geo.distanceKm).toLocaleString("fr-FR")} km`}
              />
              <StatCard
                label="Cap Qibla"
                value={`${geo.bearing.toFixed(1)}°`}
                sub="0° = Nord"
              />
              <StatCard label="Votre position" value={formattedPos!} wide />
            </div>

            {/* Kaaba info card */}
            <div className="w-full bg-card border border-border rounded-xl p-4 flex items-center gap-4 animate-fade-up">
              <div className="shrink-0 w-12 h-12 rounded-lg bg-accent/10 border border-accent/20 flex items-center justify-center">
                <svg
                  width="28"
                  height="28"
                  viewBox="0 0 28 28"
                  fill="none"
                  aria-hidden="true"
                >
                  <rect
                    x="4"
                    y="9"
                    width="20"
                    height="15"
                    rx="2"
                    fill="oklch(var(--accent) / 0.15)"
                    stroke="oklch(var(--accent))"
                    strokeWidth="1.5"
                  />
                  <rect
                    x="9"
                    y="16"
                    width="5"
                    height="8"
                    rx="1"
                    fill="oklch(var(--accent) / 0.35)"
                  />
                  <line
                    x1="4"
                    y1="13"
                    x2="24"
                    y2="13"
                    stroke="oklch(var(--accent))"
                    strokeWidth="1"
                  />
                  <line
                    x1="14"
                    y1="3"
                    x2="14"
                    y2="9"
                    stroke="oklch(var(--accent))"
                    strokeWidth="1.5"
                  />
                  <polygon
                    points="14,3 20,5.5 14,8"
                    fill="oklch(var(--accent))"
                    opacity="0.8"
                  />
                </svg>
              </div>
              <div className="min-w-0">
                <p className="text-sm font-body font-semibold text-foreground">
                  La Kaaba — Al-Masjid al-Haram
                </p>
                <p className="text-xs text-muted-foreground font-body">
                  La Mecque, Arabie Saoudite · 21.4225° N, 39.8262° E
                </p>
              </div>
            </div>
          </>
        )}

        {/* ── Idle placeholder ── */}
        {status === "idle" && (
          <div
            className="flex flex-col items-center gap-3 animate-fade-in"
            data-ocid="qibla.loading_state"
          >
            <div className="w-72 h-72 rounded-full bg-card border border-border flex items-center justify-center">
              <p className="text-sm text-muted-foreground font-body px-8 text-center">
                En attente de votre position…
              </p>
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
}
