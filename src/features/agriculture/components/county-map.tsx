/* eslint-disable jsx-a11y/prefer-tag-over-role -- Interactive SVG paths require roles; HTML buttons cannot replace map geometry. */
import { useState } from "react";
import { Link } from "wouter";
import { ArrowUpRight, MapPin, Layers, Compass } from "lucide-react";
import { counties } from "../lib/counties";
import { regionHighlights } from "../lib/data";
export function CountyMap({ compact = false }: { compact?: boolean }) {
  const [selected, setSelected] = useState("Kericho");
  const [filter, setFilter] = useState("All sectors");
  const highlight = regionHighlights[selected];
  const county = counties.find((c) => c.name === selected)!;
  const filters = [
    "All sectors",
    "Tea",
    "Coffee",
    "Dairy",
    "Flowers & horticulture",
    "Cereals",
    "Livestock",
    "Fisheries",
    "Agritech",
  ];
  return (
    <div className={`county-explorer ${compact ? "compact" : ""}`}>
      <div className="map-visual">
        <div className="map-caption">
          <Compass size={15} />
          KENYA · 47 COUNTIES
        </div>
        <svg viewBox="0 0 420 515" role="img" aria-label="Interactive map of Kenya's counties">
          <defs>
            <pattern id="mapdots" width="16" height="16" patternUnits="userSpaceOnUse">
              <circle cx="3" cy="3" r=".6" fill="#7da489" />
            </pattern>
          </defs>
          <rect width="420" height="515" fill="url(#mapdots)" />
          {counties.map((c) => {
            const h = regionHighlights[c.name];
            const match = filter === "All sectors" || h?.products.includes(filter);
            return (
              <path
                key={c.code}
                d={c.path}
                fill={selected === c.name ? "#d6f17a" : match ? "#2f7654" : "#1a4c37"}
                stroke="#98b4a0"
                strokeWidth=".65"
                tabIndex={compact ? -1 : 0}
                role="button"
                aria-label={`Explore ${c.name} county`}
                onClick={() => setSelected(c.name)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setSelected(c.name);
                  }
                }}
              >
                <title>{c.name}</title>
              </path>
            );
          })}
          <circle cx="84" cy="279" r="5" fill="#d6f17a" />
          <text x="99" y="283" fill="white" fontSize="11">
            Kericho
          </text>
          <circle cx="157" cy="334" r="4" fill="#d6f17a" />
          <text x="171" y="339" fill="white" fontSize="11">
            Nairobi
          </text>
        </svg>
        <span className="map-legend">
          <span />
          Selected county <span />
          County boundaries
        </span>
      </div>
      <div className="county-details">
        <span className="mini-label">
          <MapPin size={13} />
          DISCOVER YOUR COUNTY
        </span>
        <label className="sr-only" htmlFor={compact ? "hero-county" : "county-select"}>
          Choose county
        </label>
        <select
          id={compact ? "hero-county" : "county-select"}
          value={selected}
          onChange={(e) => setSelected(e.target.value)}
        >
          {counties.map((c) => (
            <option key={c.code}>{c.name}</option>
          ))}
        </select>
        <p>
          {highlight?.summary ||
            `Explore ${selected}. Local crop suitability, facilities and provider directories await county-level verification.`}
        </p>
        {!compact && (
          <>
            <label htmlFor="sector-map-filter">Explore by sector</label>
            <select
              id="sector-map-filter"
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
            >
              {filters.map((f) => (
                <option key={f}>{f}</option>
              ))}
            </select>
          </>
        )}
        <div className="county-chips">
          {(highlight?.products || ["Extension resources"]).map((p) => (
            <span key={p}>{p}</span>
          ))}
        </div>
        {compact ? (
          <Link className="text-link" href="/counties">
            Explore the agriculture map <ArrowUpRight size={15} />
          </Link>
        ) : (
          <>
            <div className="map-facts">
              <span>
                County code<strong>{String(county.code).padStart(3, "0")}</strong>
              </span>
              <span>
                Administrative centre<strong>{county.capital}</strong>
              </span>
            </div>
            <a
              className="text-link"
              href={highlight?.source || "https://www.kalro.org/"}
              target="_blank"
              rel="noreferrer"
            >
              Official farming resources <ArrowUpRight size={15} />
            </a>
            <p className="map-source">
              <Layers size={12} />
              Boundaries: community-maintained OSM geometry, simplified for display. Not a legal
              boundary map. Sector filters show only published highlights, not exhaustive production
              data.
            </p>
          </>
        )}
      </div>
    </div>
  );
}
