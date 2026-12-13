// Pand 100092277 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster, 3D Basisvoorziening, 3D Tiles Gebouwen (PDOK), CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Dakgeometrie bewerkt en gevels gereconstrueerd.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100100092277",
  origin: [121183.66,486282.35],
  groundHeight: 43.872,
  groundSamplePoints: [[0.715,3.094],[1.929,2.814],[-0.5,3.374],[0.951,4.117]],
  groundNapM: 0.882,
  source: "PDOK",
  sourceUrl: "https://data.overheid.nl/dataset/83442-3d-basisvoorziening--3d-tiles-gebouwen",
  attribution: "Kadaster, 3D Basisvoorziening, 3D Tiles Gebouwen (PDOK), CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Dakgeometrie bewerkt en gevels gereconstrueerd.",
  parts: [
  {
    vertices: [
      [-2.878,-1.2163,3.6335],
      [2.7986,1.2294,3.6319],
      [-2.0568,2.3504,3.6352],
      [-2.0568,2.3504,-0.55],
      [2.7986,1.2294,-0.55],
      [-2.878,-1.2163,-0.55],
      [1.9774,-2.3348,3.6352],
      [1.9774,-2.3348,-0.55],
    ],
    faces: [
      [0,1,2],
      [3,4,5],
      [6,1,0],
      [5,4,7],
      [3,5,2],
      [2,5,0],
      [4,3,1],
      [1,3,2],
      [5,7,0],
      [0,7,6],
      [7,4,6],
      [6,4,1],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.841,1.219],[-2.017,2.338]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.95,0.542]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[2.02,-2.345],[2.841,1.219]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.95,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-2.017,2.338],[-2.838,-1.225]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.95,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-100092277-amsterdam",
  name: "Pand 100092277 (Amsterdam)",
  description: "Pand 100092277 in Amsterdam. 3 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2023/01/30/TMX7316010203-002952/pano_0003_000738/equirectangular/panorama_4000.jpg"],
});
