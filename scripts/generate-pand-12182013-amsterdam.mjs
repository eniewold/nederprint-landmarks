// Pand 12182013 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182013",
  origin: [122212.35,486225.45],
  groundHeight: 43.765,
  groundSamplePoints: [[-0.795,2.702],[-2.016,2.344],[0.426,3.059],[-1.09,3.709]],
  groundNapM: 0.775,
  parts: [
  {
    vertices: [
      [2.871,-0.676,-0.55],
      [-2.038,-2.119,-0.55],
      [-2.86,0.694,-0.55],
      [2.023,2.124,-0.55],
      [-2.038,-2.119,2.727],
      [2.871,-0.676,2.705],
      [2.023,2.124,2.666],
      [-2.86,0.694,2.688],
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
    line: [[2.026,2.121],[-2.858,0.691]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.0,0.553]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-2.036,-2.121],[2.874,-0.678]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.03,0.556]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12182013-amsterdam",
  name: "Pand 12182013 (Amsterdam)",
  description: "Pand 12182013 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
