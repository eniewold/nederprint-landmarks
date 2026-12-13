// Pand 12173733 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster, 3D Basisvoorziening, 3D Tiles Gebouwen (PDOK), CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Dakgeometrie bewerkt en gevels gereconstrueerd.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173733",
  origin: [120706.21,488168.77],
  groundHeight: 43.499,
  groundSamplePoints: [[2.376,0.563],[2.256,1.069],[2.496,0.057],[3.397,0.806]],
  groundNapM: 0.509,
  source: "PDOK",
  sourceUrl: "https://data.overheid.nl/dataset/83442-3d-basisvoorziening--3d-tiles-gebouwen",
  attribution: "Kadaster, 3D Basisvoorziening, 3D Tiles Gebouwen (PDOK), CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Dakgeometrie bewerkt en gevels gereconstrueerd.",
  parts: [
  {
    vertices: [
      [-1.3405,0.7739,3.5994],
      [-0.8603,-1.2505,3.5497],
      [1.2604,-0.7452,3.3452],
      [1.2604,-0.7452,-0.55],
      [-0.8603,-1.2505,-0.55],
      [-1.3405,0.7739,-0.55],
      [0.7802,1.2744,3.3948],
      [0.7802,1.2744,-0.55],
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
    line: [[1.303,-0.761],[0.822,1.263]],
    margin: 0.38,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.73,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12173733-amsterdam",
  name: "Pand 12173733 (Amsterdam)",
  description: "Pand 12173733 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: [],
});
