// Pand 12179045 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster, 3D Basisvoorziening, 3D Tiles Gebouwen (PDOK), CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Dakgeometrie bewerkt en gevels gereconstrueerd.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179045",
  origin: [121212.98,487784.81],
  groundHeight: 43.377,
  groundSamplePoints: [[1.023,1.519],[1.603,1.128],[0.443,1.91],[1.61,2.39]],
  groundNapM: 0.387,
  source: "PDOK",
  sourceUrl: "https://data.overheid.nl/dataset/83442-3d-basisvoorziening--3d-tiles-gebouwen",
  attribution: "Kadaster, 3D Basisvoorziening, 3D Tiles Gebouwen (PDOK), CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Dakgeometrie bewerkt en gevels gereconstrueerd.",
  parts: [
  {
    vertices: [
      [0.8523,-1.1671,8.4228],
      [1.387,-0.371,8.4541],
      [-0.9328,1.1938,8.2606],
      [-0.9328,1.1938,-0.55],
      [1.387,-0.371,-0.55],
      [0.8523,-1.1671,-0.55],
      [-1.4725,0.3877,8.2292],
      [-1.4725,0.3877,-0.55],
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
    line: [[1.429,-0.382],[-0.891,1.181]],
    margin: 0.42,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,4.43,0.72],[5.51,7.63,0.58]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12179045-amsterdam",
  name: "Pand 12179045 (Amsterdam)",
  description: "Pand 12179045 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: [],
});
