// Pand 12173210 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster, 3D Basisvoorziening, 3D Tiles Gebouwen (PDOK), CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Dakgeometrie bewerkt en gevels gereconstrueerd.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173210",
  origin: [120784.74,488786.95],
  groundHeight: 44.545,
  groundSamplePoints: [[-0.136,-2.001],[-1.206,-1.928],[0.934,-2.075],[-0.208,-3.049]],
  groundNapM: 1.555,
  source: "PDOK",
  sourceUrl: "https://data.overheid.nl/dataset/83442-3d-basisvoorziening--3d-tiles-gebouwen",
  attribution: "Kadaster, 3D Basisvoorziening, 3D Tiles Gebouwen (PDOK), CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Dakgeometrie bewerkt en gevels gereconstrueerd.",
  parts: [
  {
    vertices: [
      [-2.2238,-0.4926,4.0405],
      [2.0484,-0.7848,4.0414],
      [2.1929,0.475,4.0371],
      [2.1929,0.475,-0.55],
      [2.0484,-0.7848,-0.55],
      [-2.2238,-0.4926,-0.55],
      [-2.1171,0.862,4.0367],
      [-2.1171,0.862,-0.55],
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
    line: [[-2.184,-0.508],[2.096,-0.801]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.36,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12173210-amsterdam",
  name: "Pand 12173210 (Amsterdam)",
  description: "Pand 12173210 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: [],
});
