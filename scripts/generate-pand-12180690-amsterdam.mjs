// Pand 12180690 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180690",
  origin: [123160.28,486773.26],
  groundHeight: 45.45,
  groundSamplePoints: [[1.157,1.985],[0.257,2.51],[2.056,1.461],[1.686,2.892]],
  groundNapM: 2.46,
  parts: [
  {
    vertices: [
      [-2.283,0.226,-0.55],
      [-1.325,1.866,-0.55],
      [2.272,-0.231,-0.55],
      [1.315,-1.873,-0.55],
      [-1.325,1.866,3.666],
      [-2.283,0.226,3.682],
      [2.272,-0.231,3.746],
      [1.315,-1.873,3.762],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [4,1,0],
      [0,5,4],
      [1,4,2],
      [6,2,4],
      [5,0,3],
      [3,7,5],
      [2,6,3],
      [7,3,6],
      [4,5,7],
      [7,6,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.275,-0.23],[-1.322,1.868]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.01,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12180690-amsterdam",
  name: "Pand 12180690 (Amsterdam)",
  description: "Pand 12180690 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
