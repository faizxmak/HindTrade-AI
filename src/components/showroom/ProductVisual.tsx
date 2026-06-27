import React from "react";

export type ProductCategory =
  | "FOOTBALL"
  | "TENNIS"
  | "CRICKET"
  | "HOCKEY"
  | "PICKLEBALL"
  | "BADMINTON"
  | "APPAREL";

interface ProductVisualProps {
  category: ProductCategory;
  size?: number;
  className?: string;
}

export const ProductVisual: React.FC<ProductVisualProps> = ({
  category,
  size = 180,
  className = "",
}) => {
  // Common styles
  const baseColor = "#121212"; // Matte dark black
  const accentColor = "#C9A84C"; // Gold accent

  const renderSVG = () => {
    switch (category) {
      case "FOOTBALL":
        return (
          <svg
            viewBox="0 0 100 100"
            width="100%"
            height="100%"
            className="select-none"
            style={{ filter: "drop-shadow(0 8px 16px rgba(0, 0, 0, 0.6))" }}
          >
            {/* Outer shadow / glow */}
            <circle cx="50" cy="50" r="48" fill="none" stroke={accentColor} strokeWidth="0.5" strokeOpacity="0.2" />
            
            {/* Base Sphere */}
            <circle cx="50" cy="50" r="46" fill={baseColor} stroke={accentColor} strokeWidth="1" />
            
            {/* Football Panel Seams (Gold Accents) */}
            {/* Center Panel (Pentagon) */}
            <polygon
              points="50,38 61,46 57,59 43,59 39,46"
              fill="none"
              stroke={accentColor}
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            {/* Surrounding panel lines */}
            <line x1="50" y1="38" x2="50" y2="22" stroke={accentColor} strokeWidth="1.5" />
            <line x1="61" y1="46" x2="74" y2="42" stroke={accentColor} strokeWidth="1.5" />
            <line x1="57" y1="59" x2="68" y2="70" stroke={accentColor} strokeWidth="1.5" />
            <line x1="43" y1="59" x2="32" y2="70" stroke={accentColor} strokeWidth="1.5" />
            <line x1="39" y1="46" x2="26" y2="42" stroke={accentColor} strokeWidth="1.5" />
            
            {/* Outer panel polygons */}
            <polygon points="50,22 65,15 74,27 61,46" fill="none" stroke={accentColor} strokeWidth="1" strokeOpacity="0.7" />
            <polygon points="74,42 88,46 84,62 68,70 57,59" fill="none" stroke={accentColor} strokeWidth="1" strokeOpacity="0.7" />
            <polygon points="68,70 60,85 40,85 32,70" fill="none" stroke={accentColor} strokeWidth="1" strokeOpacity="0.7" />
            <polygon points="32,70 16,62 12,46 26,42 39,46" fill="none" stroke={accentColor} strokeWidth="1" strokeOpacity="0.7" />
            <polygon points="26,42 35,27 50,22" fill="none" stroke={accentColor} strokeWidth="1" strokeOpacity="0.7" />
            
            {/* Outer curves for sphere depth */}
            <path d="M 12 46 A 46 46 0 0 1 88 46" fill="none" stroke={accentColor} strokeWidth="0.5" strokeDasharray="2,2" strokeOpacity="0.5" />
          </svg>
        );

      case "TENNIS":
        return (
          <svg
            viewBox="0 0 100 100"
            width="100%"
            height="100%"
            className="select-none"
            style={{ filter: "drop-shadow(0 8px 16px rgba(0, 0, 0, 0.6))" }}
          >
            {/* Outer shadow / glow */}
            <circle cx="50" cy="50" r="48" fill="none" stroke={accentColor} strokeWidth="0.5" strokeOpacity="0.2" />

            {/* Base Sphere */}
            <circle cx="50" cy="50" r="46" fill={baseColor} stroke={accentColor} strokeWidth="1" />

            {/* Tennis Seams (Double Gold Curves) */}
            <path
              d="M 17.5 50 C 17.5 28, 82.5 28, 82.5 50 C 82.5 72, 17.5 72, 17.5 50 Z"
              fill="none"
              stroke={accentColor}
              strokeWidth="2"
              strokeDasharray="none"
            />
            {/* Felt Texture Effect */}
            <circle cx="50" cy="50" r="41" fill="none" stroke={accentColor} strokeWidth="0.5" strokeDasharray="1,4" strokeOpacity="0.7" />
            <circle cx="50" cy="50" r="35" fill="none" stroke={accentColor} strokeWidth="0.5" strokeDasharray="1,6" strokeOpacity="0.4" />
          </svg>
        );

      case "CRICKET":
        return (
          <svg
            viewBox="0 0 100 100"
            width="100%"
            height="100%"
            className="select-none"
            style={{ filter: "drop-shadow(0 8px 16px rgba(0, 0, 0, 0.6))" }}
          >
            {/* Outer shadow / glow */}
            <circle cx="50" cy="50" r="48" fill="none" stroke={accentColor} strokeWidth="0.5" strokeOpacity="0.2" />

            {/* Base Sphere */}
            <circle cx="50" cy="50" r="46" fill={baseColor} stroke={accentColor} strokeWidth="1.2" />

            {/* Central Seam Base */}
            <line x1="12" y1="50" x2="88" y2="50" stroke={accentColor} strokeWidth="3.5" strokeOpacity="0.4" />
            <line x1="12" y1="50" x2="88" y2="50" stroke={accentColor} strokeWidth="1" />

            {/* Stitching Lines (Vertical Crosses along Seam) */}
            {Array.from({ length: 13 }).map((_, i) => {
              const x = 18 + i * 5.3;
              return (
                <g key={i}>
                  <line x1={x - 1} y1="47" x2={x + 1} y2="53" stroke={accentColor} strokeWidth="1" />
                  <line x1={x + 1} y1="47" x2={x - 1} y2="53" stroke={accentColor} strokeWidth="1" />
                </g>
              );
            })}

            {/* Leather Half-Glow for dimension */}
            <path
              d="M 12 50 A 38 38 0 0 1 88 50"
              fill="none"
              stroke={accentColor}
              strokeWidth="0.75"
              strokeOpacity="0.4"
            />
            <path
              d="M 12 50 A 38 38 0 0 0 88 50"
              fill="none"
              stroke={accentColor}
              strokeWidth="0.75"
              strokeOpacity="0.4"
            />
          </svg>
        );

      case "PICKLEBALL":
        return (
          <svg
            viewBox="0 0 100 100"
            width="100%"
            height="100%"
            className="select-none"
            style={{ filter: "drop-shadow(0 8px 16px rgba(0, 0, 0, 0.6))" }}
          >
            {/* Outer shadow / glow */}
            <circle cx="50" cy="50" r="48" fill="none" stroke={accentColor} strokeWidth="0.5" strokeOpacity="0.2" />

            {/* Base Sphere */}
            <circle cx="50" cy="50" r="46" fill={baseColor} stroke={accentColor} strokeWidth="1.2" />

            {/* Pickleball Holes (arranged symmetrically with depth) */}
            {[
              { cx: 50, cy: 50, r: 5 }, // Center
              { cx: 30, cy: 38, r: 4.5 },
              { cx: 70, cy: 38, r: 4.5 },
              { cx: 30, cy: 62, r: 4.5 },
              { cx: 70, cy: 62, r: 4.5 },
              { cx: 50, cy: 26, r: 4.5 },
              { cx: 50, cy: 74, r: 4.5 },
              // Edge holes (elliptical due to perspective)
              { cx: 18, cy: 50, rx: 2, ry: 4 },
              { cx: 82, cy: 50, rx: 2, ry: 4 },
              { cx: 36, cy: 18, rx: 3, ry: 1.5 },
              { cx: 64, cy: 18, rx: 3, ry: 1.5 },
              { cx: 36, cy: 82, rx: 3, ry: 1.5 },
              { cx: 64, cy: 82, rx: 3, ry: 1.5 },
            ].map((hole, idx) => {
              if ("rx" in hole) {
                return (
                  <ellipse
                    key={idx}
                    cx={hole.cx}
                    cy={hole.cy}
                    rx={hole.rx}
                    ry={hole.ry}
                    fill="#000000"
                    stroke={accentColor}
                    strokeWidth="1"
                  />
                );
              }
              return (
                <circle
                  key={idx}
                  cx={hole.cx}
                  cy={hole.cy}
                  r={hole.r}
                  fill="#000000"
                  stroke={accentColor}
                  strokeWidth="1"
                />
              );
            })}
            
            {/* Outer shading contour */}
            <circle cx="50" cy="50" r="43" fill="none" stroke={accentColor} strokeWidth="0.5" strokeOpacity="0.25" />
          </svg>
        );

      case "BADMINTON":
        return (
          <svg
            viewBox="0 0 100 100"
            width="100%"
            height="100%"
            className="select-none"
            style={{ filter: "drop-shadow(0 8px 16px rgba(0, 0, 0, 0.6))" }}
          >
            {/* Shuttlecock Outer Contour */}
            {/* Cork Base (rounded bottom) */}
            <path
              d="M 38 72 C 38 88, 62 88, 62 72 Z"
              fill={baseColor}
              stroke={accentColor}
              strokeWidth="1.5"
            />
            {/* Cork boundary stripe */}
            <path d="M 38 72 L 62 72" stroke={accentColor} strokeWidth="1" />
            <path d="M 38 75 C 38 75, 50 78, 62 75" fill="none" stroke={accentColor} strokeWidth="1.5" />

            {/* Skirt Lines (Goose feathers stretching upwards) */}
            {/* Left and Right outer limits */}
            <path
              d="M 38 72 L 20 18"
              stroke={accentColor}
              strokeWidth="1.5"
              strokeLinecap="round"
            />
            <path
              d="M 62 72 L 80 18"
              stroke={accentColor}
              strokeWidth="1.5"
              strokeLinecap="round"
            />

            {/* Inner feather shafts */}
            <line x1="43" y1="72" x2="32" y2="18" stroke={accentColor} strokeWidth="1" />
            <line x1="47" y1="72" x2="44" y2="18" stroke={accentColor} strokeWidth="1" />
            <line x1="53" y1="72" x2="56" y2="18" stroke={accentColor} strokeWidth="1" />
            <line x1="57" y1="72" x2="68" y2="18" stroke={accentColor} strokeWidth="1" />

            {/* Top feather fringe outline */}
            <path
              d="M 20 18 C 20 18, 50 12, 80 18"
              fill="none"
              stroke={accentColor}
              strokeWidth="1.5"
              strokeLinecap="round"
            />

            {/* Horizontal thread bands supporting feathers */}
            <path
              d="M 32 50 C 32 50, 50 53, 68 50"
              fill="none"
              stroke={accentColor}
              strokeWidth="1.2"
            />
            <path
              d="M 27 34 C 27 34, 50 38, 73 34"
              fill="none"
              stroke={accentColor}
              strokeWidth="1.2"
            />

            {/* Shadow overlay */}
            <path
              d="M 38 72 L 20 18 L 80 18 L 62 72 Z"
              fill={accentColor}
              fillOpacity="0.03"
            />
          </svg>
        );

      case "APPAREL":
        return (
          <svg
            viewBox="0 0 100 100"
            width="100%"
            height="100%"
            className="select-none"
            style={{ filter: "drop-shadow(0 8px 16px rgba(0, 0, 0, 0.6))" }}
          >
            {/* Jersey Body Outline */}
            <path
              d="M 35 15 
                 L 22 24 
                 L 12 36 
                 L 22 44 
                 L 28 38 
                 L 28 85 
                 L 72 85 
                 L 72 38 
                 L 78 44 
                 L 88 36 
                 L 78 24 
                 L 65 15 
                 Z"
              fill={baseColor}
              stroke={accentColor}
              strokeWidth="1.5"
              strokeLinejoin="round"
            />

            {/* V-Neck collar detail */}
            <path
              d="M 42 15 C 42 15, 50 25, 58 15"
              fill="none"
              stroke={accentColor}
              strokeWidth="1.5"
            />
            <path
              d="M 45 15 C 45 15, 50 21, 55 15"
              fill="none"
              stroke={accentColor}
              strokeWidth="1"
            />

            {/* Sleeve edge stitch lines */}
            <line x1="16" y1="30" x2="25" y2="39" stroke={accentColor} strokeWidth="1" strokeDasharray="2,2" />
            <line x1="84" y1="30" x2="75" y2="39" stroke={accentColor} strokeWidth="1" strokeDasharray="2,2" />

            {/* Hem stitch lines */}
            <line x1="32" y1="81" x2="68" y2="81" stroke={accentColor} strokeWidth="1" strokeDasharray="2,2" />

            {/* Geometric chest print/accents */}
            <path
              d="M 33 48 L 50 36 L 67 48"
              fill="none"
              stroke={accentColor}
              strokeWidth="1.2"
              strokeOpacity="0.8"
            />
            <line x1="35" y1="56" x2="65" y2="56" stroke={accentColor} strokeWidth="1" strokeOpacity="0.5" />
            <line x1="40" y1="62" x2="60" y2="62" stroke={accentColor} strokeWidth="1" strokeOpacity="0.3" />
          </svg>
        );

      case "HOCKEY":
      default:
        return (
          <svg
            viewBox="0 0 100 100"
            width="100%"
            height="100%"
            className="select-none"
            style={{ filter: "drop-shadow(0 8px 16px rgba(0, 0, 0, 0.6))" }}
          >
            {/* Hockey Puck - Isometric Cylinder */}
            {/* Outer shadow / glow */}
            <ellipse cx="50" cy="65" rx="34" ry="14" fill="none" stroke={accentColor} strokeWidth="0.5" strokeOpacity="0.2" />

            {/* Bottom Ellipse / Cylinder Side */}
            <path
              d="M 16 52 A 34 14 0 0 0 84 52 L 84 66 A 34 14 0 0 1 16 66 Z"
              fill="#0b0b0b"
              stroke={accentColor}
              strokeWidth="1.5"
            />

            {/* Side Texture Lines (grooved ridges on hockey puck side) */}
            {Array.from({ length: 9 }).map((_, i) => {
              const theta = Math.PI + (i + 1) * (Math.PI / 10);
              const x = 50 + 34 * Math.cos(theta);
              const yTop = 52 + 14 * Math.sin(theta);
              const yBottom = yTop + 14;
              return (
                <line
                  key={i}
                  x1={x}
                  y1={yTop}
                  x2={x}
                  y2={yBottom}
                  stroke={accentColor}
                  strokeWidth="0.75"
                  strokeOpacity="0.5"
                />
              );
            })}

            {/* Top Ellipse Face */}
            <ellipse
              cx="50"
              cy="52"
              rx="34"
              ry="14"
              fill={baseColor}
              stroke={accentColor}
              strokeWidth="1.5"
            />

            {/* Embossed Logo/Graphic on Puck Top */}
            <ellipse
              cx="50"
              cy="52"
              rx="22"
              ry="9"
              fill="none"
              stroke={accentColor}
              strokeWidth="1.2"
              strokeOpacity="0.8"
            />
            <path
              d="M 38 52 C 38 52, 50 48, 62 52"
              fill="none"
              stroke={accentColor}
              strokeWidth="1"
              strokeOpacity="0.7"
            />
          </svg>
        );
    }
  };

  return (
    <div
      className={`flex items-center justify-center ${className}`}
      style={{ width: size, height: size }}
    >
      {renderSVG()}
    </div>
  );
};
