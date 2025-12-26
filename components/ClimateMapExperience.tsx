"use client";

import React, { useMemo, useState } from "react";
import Map, { NavigationControl } from "@vis.gl/react-maplibre";
import DeckGL from "@deck.gl/react";
import { GeoJsonLayer, ScatterplotLayer } from "@deck.gl/layers";
import type { PickingInfo } from "@deck.gl/core";
import { YEARS, YEAR_VALUES, type Venture } from "@/data/story";
import pakistan from "@/data/pakistan-rough.json";

// No token needed: OpenFreeMap provides public styles/tiles.
// You can switch styles here if you want a different vibe:
const MAP_STYLE = "https://tiles.openfreemap.org/styles/liberty";

type Selected = { year: number; venture: Venture } | null;

export default function ClimateMapExperience() {
  const [yearIdx, setYearIdx] = useState(0);
  const [selected, setSelected] = useState<Selected>(null);

  const node = YEARS[yearIdx];

  const initialViewState = useMemo(
    () => ({
      longitude: 69.3451,
      latitude: 30.3753,
      zoom: 4.4,
      pitch: 20,
      bearing: 0
    }),
    []
  );

  const layers = useMemo(() => {
    const outline = new GeoJsonLayer({
      id: "pakistan-outline",
      data: pakistan as any,
      pickable: false,
      stroked: true,
      filled: true,
      // deck.gl expects [r,g,b,a] with 0-255
      getFillColor: [118, 240, 198, 22],
      getLineColor: [118, 240, 198, 140],
      lineWidthMinPixels: 1.5
    });

    const pins = new ScatterplotLayer<Venture>({
      id: `ventures-${node.year}`,
      data: node.ventures,
      pickable: true,
      radiusMinPixels: 6,
      radiusMaxPixels: 16,
      getPosition: (d) => d.coordinates,
      getRadius: () => 25000,
      getFillColor: (d) => {
        // category-coded but still "professional"
        const palette: Record<Venture["category"], [number, number, number]> = {
          Mobility: [120, 196, 255],
          Energy: [118, 240, 198],
          Agri: [170, 255, 140],
          Water: [120, 170, 255],
          Buildings: [240, 210, 140],
          Industry: [255, 170, 120],
          Waste: [220, 160, 255],
          Finance: [255, 240, 140]
        };
        const c = palette[d.category] ?? [118, 240, 198];
        return [c[0], c[1], c[2], 190];
      },
      getLineColor: [255, 255, 255, 90],
      lineWidthMinPixels: 1,
      onClick: (info: PickingInfo<Venture>) => {
        if (info?.object) setSelected({ year: node.year, venture: info.object });
      }
    });

    return [outline, pins];
  }, [node.year, node.ventures]);

  const selectedCard = selected?.year === node.year ? selected : null;

  return (
    <div className="container">
      <header className="header">
        <div className="brand">
          <h1>Pakistan Climate Venture Map</h1>
          <p>Backcasting story: 2025 → 2040 (pins = ventures, click to explore)</p>
        </div>
        <div className="badge" title="This build uses MapLibre + OpenFreeMap (no API keys).">
          <span className="badgeDot" />
          Map: <span className="code">MapLibre (no token)</span>
        </div>
      </header>

      <div className="shell">
        <DeckGL initialViewState={initialViewState} controller layers={layers}>
          <Map
            mapStyle={MAP_STYLE}
            reuseMaps
          >
            <NavigationControl position="bottom-right" />
          </Map>
        </DeckGL>

        <div className="panel">
          <div className="panelInner">
            <div>
              <div className="kicker">Timeline</div>
              <h2 className="title">
                {node.year} — {node.headline}
              </h2>
              <p className="copy">{node.narrative}</p>
            </div>

            <div className="sliderWrap">
              <input
                type="range"
                min={0}
                max={YEARS.length - 1}
                step={1}
                value={yearIdx}
                onChange={(e) => {
                  const next = Number(e.target.value);
                  setYearIdx(next);
                  setSelected(null);
                }}
                aria-label="Timeline slider"
              />
              <div className="tickRow">
                {YEAR_VALUES.map((y) => (
                  <span key={y}>{y}</span>
                ))}
              </div>
            </div>

            <div className="card">
              <div className="cardTop">
                <p className="cardTitle">
                  {selectedCard ? selectedCard.venture.name : "Click a pin to open a scene"}
                </p>
                <div className="cardMeta">
                  {selectedCard
                    ? `${selectedCard.venture.city}, ${selectedCard.venture.province} • ${selectedCard.venture.category}`
                    : `${node.ventures.length} ventures shown for ${node.year}`}
                </div>
                <p className="copy" style={{ marginTop: 6 }}>
                  {selectedCard
                    ? selectedCard.venture.summary
                    : "Tip: zoom in and click the pins. Replace the images in /public/scenes with your own future-vision renders."}
                </p>
                {selectedCard && (
                  <div className="row" style={{ justifyContent: "space-between", marginTop: 4 }}>
                    <span className="badge">
                      <span className="badgeDot" />
                      Scene
                    </span>
                    <button
                      onClick={() => setSelected(null)}
                      style={{
                        background: "rgba(0,0,0,0.25)",
                        border: "1px solid var(--border)",
                        color: "var(--text)",
                        borderRadius: 999,
                        padding: "8px 12px",
                        cursor: "pointer"
                      }}
                    >
                      Close
                    </button>
                  </div>
                )}
              </div>

              <img
                className="cardImg"
                src={selectedCard ? selectedCard.venture.image : "/scenes/cover.svg"}
                alt={selectedCard ? selectedCard.venture.name : "Cover"}
                onError={(e) => {
                  (e.currentTarget as HTMLImageElement).src = "/scenes/cover.svg";
                }}
              />
            </div>
          </div>
        </div>

        <div className="toast">
          Using <span className="code">MapLibre</span> + <span className="code">OpenFreeMap</span>. No Mapbox token, no paid account.
          If tiles ever feel slow for a big public launch, you can later switch to self-hosted tiles or another provider.
        </div>
      </div>
    </div>
  );
}
