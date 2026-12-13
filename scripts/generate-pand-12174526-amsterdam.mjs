// Pand 12174526 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster, 3D Basisvoorziening, 3D Tiles Gebouwen (PDOK), CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Dakgeometrie bewerkt en gevels gereconstrueerd.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174526",
  origin: [120393.37,487088.57],
  groundHeight: 43.407,
  groundSamplePoints: [[2.3,1.112],[1.683,2.391],[2.916,-0.168],[3.246,1.567]],
  groundNapM: 0.417,
  source: "PDOK",
  sourceUrl: "https://data.overheid.nl/dataset/83442-3d-basisvoorziening--3d-tiles-gebouwen",
  attribution: "Kadaster, 3D Basisvoorziening, 3D Tiles Gebouwen (PDOK), CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Dakgeometrie bewerkt en gevels gereconstrueerd.",
  parts: [
  {
    vertices: [
      [-0.1901,3.0974,3.0491],
      [-2.3534,2.0587,3.3402],
      [0.1178,-3.062,3.1703],
      [0.1178,-3.062,-0.55],
      [-2.3534,2.0587,-0.55],
      [-0.1901,3.0974,-0.55],
      [2.2758,-2.0234,2.8792],
      [2.2758,-2.0234,-0.55],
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
    line: [[2.317,-2.034],[-0.15,3.085]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.29,0.609]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-2.312,2.043],[0.156,-3.077]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.49,0.609]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12174526-amsterdam",
  name: "Pand 12174526 (Amsterdam)",
  description: "Pand 12174526 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: [],
});
