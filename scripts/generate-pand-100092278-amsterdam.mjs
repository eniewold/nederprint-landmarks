// Pand 100092278 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster, 3D Basisvoorziening, 3D Tiles Gebouwen (PDOK), CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Dakgeometrie bewerkt en gevels gereconstrueerd.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100100092278",
  origin: [121106.01,487647.54],
  groundHeight: 43.584,
  groundSamplePoints: [[1.343,2.244],[0.453,2.75],[2.234,1.738],[1.862,3.157]],
  groundNapM: 0.594,
  source: "PDOK",
  sourceUrl: "https://data.overheid.nl/dataset/83442-3d-basisvoorziening--3d-tiles-gebouwen",
  attribution: "Kadaster, 3D Basisvoorziening, 3D Tiles Gebouwen (PDOK), CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Dakgeometrie bewerkt en gevels gereconstrueerd.",
  parts: [
  {
    vertices: [
      [-2.4806,0.1276,3.3953],
      [2.4172,0.0687,3.396],
      [-1.1466,2.0958,3.3937],
      [-1.1466,2.0958,-0.55],
      [2.4172,0.0687,-0.55],
      [-2.4806,0.1276,-0.55],
      [0.8959,-2.1657,3.3922],
      [0.8959,-2.1657,-0.55],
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
    line: [[2.458,0.058],[-1.105,2.082]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.71,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-100092278-amsterdam",
  name: "Pand 100092278 (Amsterdam)",
  description: "Pand 100092278 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: [],
});
