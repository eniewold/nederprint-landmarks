// Pand 12174525 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster, 3D Basisvoorziening, 3D Tiles Gebouwen (PDOK), CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Dakgeometrie bewerkt en gevels gereconstrueerd.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174525",
  origin: [120405.24,487088.04],
  groundHeight: 43.646,
  groundSamplePoints: [[-1.356,2.808],[-0.044,3.442],[-2.669,2.175],[-1.813,3.754]],
  groundNapM: 0.656,
  source: "PDOK",
  sourceUrl: "https://data.overheid.nl/dataset/83442-3d-basisvoorziening--3d-tiles-gebouwen",
  attribution: "Kadaster, 3D Basisvoorziening, 3D Tiles Gebouwen (PDOK), CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Dakgeometrie bewerkt en gevels gereconstrueerd.",
  parts: [
  {
    vertices: [
      [1.8173,2.8735,2.8103],
      [-3.437,0.3381,2.8362],
      [-1.9016,-2.8427,2.9387],
      [-1.9016,-2.8427,-0.55],
      [-3.437,0.3381,-0.55],
      [1.8173,2.8735,-0.55],
      [3.3474,-0.3073,2.9128],
      [3.3474,-0.3073,-0.55],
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
    line: [[1.856,2.86],[-3.395,0.325]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.15,0.62]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[3.39,-0.319],[1.856,2.86]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.16,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-3.395,0.325],[-1.861,-2.854]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.18,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12174525-amsterdam",
  name: "Pand 12174525 (Amsterdam)",
  description: "Pand 12174525 in Amsterdam. 3 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: [],
});
