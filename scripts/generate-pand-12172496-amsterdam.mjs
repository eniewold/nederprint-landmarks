// Pand 12172496 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster, 3D Basisvoorziening, 3D Tiles Gebouwen (PDOK), CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Dakgeometrie bewerkt en gevels gereconstrueerd.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172496",
  origin: [120718.59,488169.59],
  groundHeight: 43.643,
  groundSamplePoints: [[-0.654,2.884],[-3.178,2.309],[1.87,3.458],[-0.887,3.908]],
  groundNapM: 0.653,
  source: "PDOK",
  sourceUrl: "https://data.overheid.nl/dataset/83442-3d-basisvoorziening--3d-tiles-gebouwen",
  attribution: "Kadaster, 3D Basisvoorziening, 3D Tiles Gebouwen (PDOK), CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Dakgeometrie bewerkt en gevels gereconstrueerd.",
  parts: [
  {
    vertices: [
      [4.6482,2.7287,2.1271],
      [-5.4458,0.4285,2.1226],
      [-4.7328,-2.7079,2.711],
      [-4.7328,-2.7079,-0.55],
      [-5.4458,0.4285,-0.55],
      [4.6482,2.7287,-0.55],
      [5.3612,-0.4077,2.7156],
      [5.3612,-0.4077,-0.55],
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
    line: [[-5.402,0.418],[-4.688,-2.718]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.8,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[5.407,-0.42],[4.693,2.717]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.8,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12172496-amsterdam",
  name: "Pand 12172496 (Amsterdam)",
  description: "Pand 12172496 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: [],
});
