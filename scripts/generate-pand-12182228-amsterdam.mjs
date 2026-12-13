// Pand 12182228 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182228",
  origin: [121768.21,486424.67],
  groundHeight: 43.619,
  groundSamplePoints: [[1.014,-3.306],[-0.202,-3.664],[2.23,-2.947],[1.311,-4.313]],
  groundNapM: 0.629,
  parts: [
  {
    vertices: [
      [3.065,-1.306,-0.55],
      [-1.799,-2.74,-0.55],
      [-3.095,1.26,-0.55],
      [1.837,2.732,-0.55],
      [-1.799,-2.74,2.851],
      [3.065,-1.306,2.82],
      [1.837,2.732,3.016],
      [-3.095,1.26,3.046],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [5,1,0],
      [1,5,4],
      [3,6,5],
      [5,0,3],
      [4,2,1],
      [2,4,7],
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
    line: [[-1.8,-2.728],[3.064,-1.294]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.17,0.551]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12182228-amsterdam",
  name: "Pand 12182228 (Amsterdam)",
  description: "Pand 12182228 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
