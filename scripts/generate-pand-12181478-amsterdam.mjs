// Pand 12181478 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181478",
  origin: [122607.26,486792.42],
  groundHeight: 43.92,
  groundSamplePoints: [[-1.558,-2.728],[-2.983,-1.917],[-0.134,-3.538],[-2.078,-3.64]],
  groundNapM: 0.93,
  parts: [
  {
    vertices: [
      [3.728,-0.064,-0.55],
      [1.956,-3.178,-0.55],
      [-3.741,0.066,-0.55],
      [-1.959,3.184,-0.55],
      [1.956,-3.178,2.743],
      [3.728,-0.064,3.494],
      [-1.959,3.184,3.383],
      [-3.741,0.066,2.63],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [0,5,4],
      [4,1,0],
      [3,6,0],
      [5,0,6],
      [7,2,1],
      [1,4,7],
      [7,3,2],
      [3,7,6],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.739,0.067],[1.958,-3.176]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.08,0.669]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12181478-amsterdam",
  name: "Pand 12181478 (Amsterdam)",
  description: "Pand 12181478 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
