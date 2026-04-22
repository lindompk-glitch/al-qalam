import { r as reactExports, j as jsxRuntimeExports } from "./index-CX4NpX9J.js";
import { B as Button } from "./button-C2mbM_h5.js";
import { c as createLucideIcon, L as Layout, C as Compass } from "./Layout-B1rvHcYX.js";
import "./index-VGLBUysb.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["line", { x1: "12", x2: "12", y1: "8", y2: "12", key: "1pkeuh" }],
  ["line", { x1: "12", x2: "12.01", y1: "16", y2: "16", key: "4dfq90" }]
];
const CircleAlert = createLucideIcon("circle-alert", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [["path", { d: "M21 12a9 9 0 1 1-6.219-8.56", key: "13zald" }]];
const LoaderCircle = createLucideIcon("loader-circle", __iconNode);
const MECCA_LAT = 21.4225;
const MECCA_LNG = 39.8262;
function toRad(deg) {
  return deg * Math.PI / 180;
}
function calcBearing(lat1, lng1) {
  const dLng = toRad(MECCA_LNG - lng1);
  const φ1 = toRad(lat1);
  const φ2 = toRad(MECCA_LAT);
  const y = Math.sin(dLng) * Math.cos(φ2);
  const x = Math.cos(φ1) * Math.sin(φ2) - Math.sin(φ1) * Math.cos(φ2) * Math.cos(dLng);
  return (Math.atan2(y, x) * 180 / Math.PI + 360) % 360;
}
function calcDistance(lat1, lng1) {
  const R = 6371;
  const dLat = toRad(MECCA_LAT - lat1);
  const dLng = toRad(MECCA_LNG - lng1);
  const a = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(lat1)) * Math.cos(toRad(MECCA_LAT)) * Math.sin(dLng / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}
function CompassRose({
  bearing,
  deviceHeading
}) {
  const roseRotation = deviceHeading !== null ? -deviceHeading : 0;
  const needleAngle = bearing + roseRotation;
  const cardinals = [
    { label: "N", deg: 0 },
    { label: "E", deg: 90 },
    { label: "S", deg: 180 },
    { label: "O", deg: 270 }
  ];
  const size = 280;
  const cx = size / 2;
  const cy = size / 2;
  const outerR = 126;
  const tickOuterR = 118;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "relative flex items-center justify-center",
      "aria-label": "Boussole de la Qibla",
      "data-ocid": "qibla.compass",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute w-72 h-72 rounded-full shadow-glow-accent pointer-events-none" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "svg",
          {
            width: size,
            height: size,
            viewBox: `0 0 ${size} ${size}`,
            "aria-hidden": "true",
            className: "relative z-10",
            style: {
              transform: `rotate(${roseRotation}deg)`,
              transition: "transform 0.7s cubic-bezier(0.4, 0, 0.2, 1)",
              willChange: "transform"
            },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx, cy, r: outerR, fill: "oklch(var(--card))" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "circle",
                {
                  cx,
                  cy,
                  r: outerR,
                  fill: "none",
                  stroke: "oklch(var(--primary) / 0.35)",
                  strokeWidth: "2"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "circle",
                {
                  cx,
                  cy,
                  r: outerR - 14,
                  fill: "none",
                  stroke: "oklch(var(--primary) / 0.12)",
                  strokeWidth: "1"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "circle",
                {
                  cx,
                  cy,
                  r: 66,
                  fill: "oklch(var(--background) / 0.6)",
                  stroke: "oklch(var(--primary) / 0.2)",
                  strokeWidth: "1"
                }
              ),
              Array.from({ length: 72 }).map((_, i) => {
                const deg = i * 5;
                const rad = toRad(deg);
                const isMajor = deg % 30 === 0;
                const isCardinal = deg % 90 === 0;
                const inner = isCardinal ? tickOuterR - 18 : isMajor ? tickOuterR - 12 : tickOuterR - 6;
                const x1 = cx + inner * Math.sin(rad);
                const y1 = cy - inner * Math.cos(rad);
                const x2 = cx + tickOuterR * Math.sin(rad);
                const y2 = cy - tickOuterR * Math.cos(rad);
                return /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "line",
                  {
                    x1,
                    y1,
                    x2,
                    y2,
                    stroke: isCardinal ? "oklch(var(--primary) / 0.7)" : isMajor ? "oklch(var(--primary) / 0.45)" : "oklch(var(--primary) / 0.2)",
                    strokeWidth: isCardinal ? 2 : isMajor ? 1.5 : 0.8,
                    strokeLinecap: "round"
                  },
                  deg
                );
              }),
              cardinals.map(({ label, deg }) => {
                const rad = toRad(deg);
                const r = outerR - 30;
                const x = cx + r * Math.sin(rad);
                const y = cy - r * Math.cos(rad);
                const isNorth = label === "N";
                return /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "text",
                  {
                    x,
                    y,
                    textAnchor: "middle",
                    dominantBaseline: "central",
                    fontSize: isNorth ? "16" : "13",
                    fontWeight: isNorth ? "700" : "600",
                    fill: isNorth ? "oklch(var(--primary))" : "oklch(var(--primary) / 0.6)",
                    fontFamily: "var(--font-display)",
                    children: label
                  },
                  label
                );
              }),
              [
                { label: "NE", deg: 45 },
                { label: "SE", deg: 135 },
                { label: "SO", deg: 225 },
                { label: "NO", deg: 315 }
              ].map(({ label, deg }) => {
                const rad = toRad(deg);
                const r = outerR - 30;
                const x = cx + r * Math.sin(rad);
                const y = cy - r * Math.cos(rad);
                return /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "text",
                  {
                    x,
                    y,
                    textAnchor: "middle",
                    dominantBaseline: "central",
                    fontSize: "9",
                    fontWeight: "400",
                    fill: "oklch(var(--primary) / 0.35)",
                    fontFamily: "var(--font-display)",
                    children: label
                  },
                  label
                );
              }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "g",
                {
                  style: {
                    transform: `rotate(${needleAngle}deg)`,
                    transformOrigin: `${cx}px ${cy}px`,
                    transition: "transform 0.7s cubic-bezier(0.4, 0, 0.2, 1)",
                    willChange: "transform"
                  },
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "polygon",
                      {
                        points: `${cx},${cy - 60} ${cx - 7},${cy + 10} ${cx},${cy + 18} ${cx + 7},${cy + 10}`,
                        fill: "oklch(var(--accent))",
                        opacity: "0.95"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "polygon",
                      {
                        points: `${cx},${cy + 52} ${cx - 6},${cy + 10} ${cx},${cy + 18} ${cx + 6},${cy + 10}`,
                        fill: "oklch(var(--muted-foreground) / 0.25)"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx, cy, r: "8", fill: "oklch(var(--accent))" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx, cy, r: "4", fill: "oklch(var(--background))" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("g", { transform: `translate(${cx - 8}, ${cy - 80})`, children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "rect",
                        {
                          x: "0",
                          y: "0",
                          width: "16",
                          height: "12",
                          rx: "2",
                          fill: "oklch(var(--accent))",
                          stroke: "oklch(var(--accent-foreground) / 0.3)",
                          strokeWidth: "0.8"
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "line",
                        {
                          x1: "0",
                          y1: "4",
                          x2: "16",
                          y2: "4",
                          stroke: "oklch(var(--accent-foreground) / 0.25)",
                          strokeWidth: "0.7"
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "rect",
                        {
                          x: "5",
                          y: "5",
                          width: "6",
                          height: "7",
                          rx: "1",
                          fill: "oklch(var(--accent-foreground) / 0.2)"
                        }
                      )
                    ] })
                  ]
                }
              )
            ]
          }
        )
      ]
    }
  );
}
function StatCard({
  label,
  value,
  sub,
  wide
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: `bg-card border border-border rounded-xl px-5 py-4 flex flex-col gap-0.5 text-center${wide ? " col-span-2" : ""}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground font-body uppercase tracking-widest", children: label }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-heading-md text-foreground tabular-nums", children: value }),
        sub && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground font-body", children: sub })
      ]
    }
  );
}
function QiblaPage() {
  const [status, setStatus] = reactExports.useState("idle");
  const [errorMsg, setErrorMsg] = reactExports.useState("");
  const [geo, setGeo] = reactExports.useState(null);
  const [deviceHeading, setDeviceHeading] = reactExports.useState(null);
  const watchIdRef = reactExports.useRef(null);
  reactExports.useEffect(() => {
    if (!navigator.geolocation) {
      setStatus("error");
      setErrorMsg(
        "La géolocalisation n'est pas supportée par votre navigateur."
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
          distanceKm: calcDistance(lat, lng)
        });
        setStatus("success");
      },
      (err) => {
        if (err.code === GeolocationPositionError.PERMISSION_DENIED) {
          setStatus("denied");
          setErrorMsg(
            "Accès à la localisation refusé. Veuillez autoriser la géolocalisation dans les paramètres de votre navigateur, puis rechargez la page."
          );
        } else {
          setStatus("error");
          setErrorMsg("Impossible d'obtenir votre position. Réessayez.");
        }
      },
      { enableHighAccuracy: true, timeout: 12e3 }
    );
    return () => {
      if (watchIdRef.current !== null) {
        navigator.geolocation.clearWatch(watchIdRef.current);
      }
    };
  }, []);
  reactExports.useEffect(() => {
    function handleOrientation(e) {
      if (e.alpha !== null) setDeviceHeading(e.alpha);
    }
    window.addEventListener(
      "deviceorientationabsolute",
      handleOrientation,
      true
    );
    window.addEventListener(
      "deviceorientation",
      handleOrientation,
      true
    );
    return () => {
      window.removeEventListener(
        "deviceorientationabsolute",
        handleOrientation,
        true
      );
      window.removeEventListener(
        "deviceorientation",
        handleOrientation,
        true
      );
    };
  }, []);
  function retry() {
    window.location.reload();
  }
  const formattedPos = geo ? `${Math.abs(geo.lat).toFixed(4)}° ${geo.lat >= 0 ? "N" : "S"} · ${Math.abs(geo.lng).toFixed(4)}° ${geo.lng >= 0 ? "E" : "O"}` : null;
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Layout, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "py-6 flex flex-col items-center gap-8",
      "data-ocid": "qibla.page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center space-y-1 animate-fade-up", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-heading-lg text-foreground", children: "Direction de la Qibla" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "arabic-text text-2xl text-accent", dir: "rtl", lang: "ar", children: "القبلة" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-body-sm text-muted-foreground", children: "Orientez-vous vers la Kaaba à La Mecque" })
        ] }),
        status === "loading" && /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "flex flex-col items-center gap-4 animate-fade-in",
            "data-ocid": "qibla.loading_state",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-72 h-72 rounded-full bg-card border border-border flex items-center justify-center shadow-glow-accent", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { size: 32, className: "animate-spin text-primary/60" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground font-body", children: "Localisation en cours…" })
            ] }) })
          }
        ),
        (status === "denied" || status === "error") && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "w-full bg-destructive/8 border border-destructive/25 rounded-xl p-6 flex flex-col items-center gap-4 text-center animate-fade-up",
            "data-ocid": "qibla.error_state",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, { size: 36, className: "text-destructive" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-heading-md text-foreground", children: status === "denied" ? "Accès à la localisation refusé" : "Géolocalisation non disponible" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-body-sm text-muted-foreground max-w-xs", children: errorMsg })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  variant: "outline",
                  onClick: retry,
                  "data-ocid": "qibla.retry_button",
                  className: "gap-2",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Compass, { size: 16 }),
                    "Réessayer"
                  ]
                }
              )
            ]
          }
        ),
        status === "success" && geo && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "animate-fade-in", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            CompassRose,
            {
              bearing: geo.bearing,
              deviceHeading
            }
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center gap-1 -mt-2 animate-fade-up", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "inline-flex items-center gap-2 bg-accent/10 border border-accent/30 rounded-full px-5 py-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "svg",
                {
                  width: "16",
                  height: "16",
                  viewBox: "0 0 24 24",
                  fill: "none",
                  className: "text-accent",
                  stroke: "currentColor",
                  strokeWidth: "2",
                  "aria-hidden": "true",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx("polygon", { points: "3 11 22 2 13 21 11 13 3 11" })
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-heading-md text-accent tabular-nums", children: [
                geo.bearing.toFixed(1),
                "°"
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground font-body", children: "depuis le Nord vrai" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "w-full grid grid-cols-2 gap-3 animate-fade-up",
              "data-ocid": "qibla.stats_panel",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  StatCard,
                  {
                    label: "Distance à La Mecque",
                    value: `${Math.round(geo.distanceKm).toLocaleString("fr-FR")} km`
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  StatCard,
                  {
                    label: "Cap Qibla",
                    value: `${geo.bearing.toFixed(1)}°`,
                    sub: "0° = Nord"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(StatCard, { label: "Votre position", value: formattedPos, wide: true })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "w-full bg-card border border-border rounded-xl p-4 flex items-center gap-4 animate-fade-up", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "shrink-0 w-12 h-12 rounded-lg bg-accent/10 border border-accent/20 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "svg",
              {
                width: "28",
                height: "28",
                viewBox: "0 0 28 28",
                fill: "none",
                "aria-hidden": "true",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "rect",
                    {
                      x: "4",
                      y: "9",
                      width: "20",
                      height: "15",
                      rx: "2",
                      fill: "oklch(var(--accent) / 0.15)",
                      stroke: "oklch(var(--accent))",
                      strokeWidth: "1.5"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "rect",
                    {
                      x: "9",
                      y: "16",
                      width: "5",
                      height: "8",
                      rx: "1",
                      fill: "oklch(var(--accent) / 0.35)"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "line",
                    {
                      x1: "4",
                      y1: "13",
                      x2: "24",
                      y2: "13",
                      stroke: "oklch(var(--accent))",
                      strokeWidth: "1"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "line",
                    {
                      x1: "14",
                      y1: "3",
                      x2: "14",
                      y2: "9",
                      stroke: "oklch(var(--accent))",
                      strokeWidth: "1.5"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "polygon",
                    {
                      points: "14,3 20,5.5 14,8",
                      fill: "oklch(var(--accent))",
                      opacity: "0.8"
                    }
                  )
                ]
              }
            ) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-body font-semibold text-foreground", children: "La Kaaba — Al-Masjid al-Haram" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground font-body", children: "La Mecque, Arabie Saoudite · 21.4225° N, 39.8262° E" })
            ] })
          ] })
        ] }),
        status === "idle" && /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "flex flex-col items-center gap-3 animate-fade-in",
            "data-ocid": "qibla.loading_state",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-72 h-72 rounded-full bg-card border border-border flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground font-body px-8 text-center", children: "En attente de votre position…" }) })
          }
        )
      ]
    }
  ) });
}
export {
  QiblaPage
};
