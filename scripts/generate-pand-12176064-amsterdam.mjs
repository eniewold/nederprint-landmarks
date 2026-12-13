// Pand 12176064 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176064",
  origin: [121088.49,486240.1],
  groundHeight: 43.861,
  groundSamplePoints: [[0.647,2.968],[-1.412,3.425],[2.705,2.512],[0.874,3.993]],
  groundNapM: 0.871,
  parts: [
  {
    vertices: [
      [3.739,-2.572,-0.55],
      [-4.45,-0.754,-0.55],
      [-3.764,2.557,-0.55],
      [4.472,0.732,-0.55],
      [-4.45,-0.754,3.924],
      [3.739,-2.572,3.17],
      [4.472,0.732,2.99],
      [-3.764,2.557,3.748],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [5,1,0],
      [1,5,4],
      [3,6,0],
      [5,0,6],
      [7,2,1],
      [1,4,7],
      [2,7,6],
      [6,3,2],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.472,0.737],[-3.763,2.563]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,2.48,0.627]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-4.449,-0.749],[3.74,-2.566]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,2.61,0.624]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-3.763,2.563],[-4.449,-0.749]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.09,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12176064-amsterdam",
  name: "Pand 12176064 (Amsterdam)",
  description: "Pand 12176064 in Amsterdam. 3 uitgewerkte gevels. De eerste gevel heeft 3 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
