// Pand 12176547 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster, 3D Basisvoorziening, 3D Tiles Gebouwen (PDOK), CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Dakgeometrie bewerkt en gevels gereconstrueerd.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176547",
  origin: [120907.51,487821.2],
  groundHeight: 43.937,
  groundSamplePoints: [[2.982,-1.675],[3.707,-0.408],[2.257,-2.943],[3.893,-2.197]],
  groundNapM: 0.947,
  source: "PDOK",
  sourceUrl: "https://data.overheid.nl/dataset/83442-3d-basisvoorziening--3d-tiles-gebouwen",
  attribution: "Kadaster, 3D Basisvoorziening, 3D Tiles Gebouwen (PDOK), CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Dakgeometrie bewerkt en gevels gereconstrueerd.",
  parts: [
  {
    vertices: [
      [3.2163,1.5434,3.2227],
      [-0.389,3.5972,3.2958],
      [-3.3037,-1.5873,4.1555],
      [-3.3037,-1.5873,-0.55],
      [-0.389,3.5972,-0.55],
      [3.2163,1.5434,-0.55],
      [0.3167,-3.526,4.0678],
      [0.3167,-3.526,-0.55],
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
    line: [[0.36,-3.54],[3.26,1.53]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.71,0.621]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12176547-amsterdam",
  name: "Pand 12176547 (Amsterdam)",
  description: "Pand 12176547 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: [],
});
