// Pand 12181800 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster, 3D Basisvoorziening, 3D Tiles Gebouwen (PDOK), CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Dakgeometrie bewerkt en gevels gereconstrueerd.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181800",
  origin: [121937.6,487158.18],
  groundHeight: 44.063,
  groundSamplePoints: [[1.037,-2.661],[0.431,-2.896],[1.643,-2.425],[1.418,-3.639]],
  groundNapM: 1.073,
  source: "PDOK",
  sourceUrl: "https://data.overheid.nl/dataset/83442-3d-basisvoorziening--3d-tiles-gebouwen",
  attribution: "Kadaster, 3D Basisvoorziening, 3D Tiles Gebouwen (PDOK), CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Dakgeometrie bewerkt en gevels gereconstrueerd.",
  parts: [
  {
    vertices: [
      [-0.7064,-1.8651,2.5116],
      [1.713,-0.9238,2.5382],
      [0.6243,1.8751,2.3335],
      [0.6243,1.8751,-0.55],
      [1.713,-0.9238,-0.55],
      [-0.7064,-1.8651,-0.55],
      [-1.7951,0.9337,2.3069],
      [-1.7951,0.9337,-0.55],
    ],
    faces: [
      [0,1,2],
      [3,4,5],
      [6,0,2],
      [3,5,7],
      [5,4,0],
      [0,4,1],
      [4,3,1],
      [1,3,2],
      [3,7,2],
      [2,7,6],
      [7,5,6],
      [6,5,0],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.664,-1.874],[1.76,-0.931]],
    margin: 0.41,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.82,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12181800-amsterdam",
  name: "Pand 12181800 (Amsterdam)",
  description: "Pand 12181800 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_04-36-25_00835/equirectangular/panorama_4000.jpg"],
});
