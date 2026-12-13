// Alexanderkade 17 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012244368",
  origin: [123279.87,486325.76],
  groundHeight: 43.992,
  groundSamplePoints: [[-2.803,-2.784],[-2.291,-3.298],[-3.314,-2.27],[-3.547,-3.525]],
  groundNapM: 1.002,
  parts: [
  {
    vertices: [
      [0.814,2.864,-0.55],
      [2.86,0.808,-0.55],
      [-0.827,-2.86,-0.55],
      [-2.873,-0.804,-0.55],
      [2.86,0.808,2.811],
      [0.814,2.864,2.794],
      [-0.827,-2.86,2.672],
      [-2.873,-0.804,2.656],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,1],
      [4,1,5],
      [6,2,1],
      [1,4,6],
      [3,7,0],
      [5,0,7],
      [7,3,2],
      [2,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.869,-0.804],[-0.823,-2.859]],
    margin: 0.43,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,1.99,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "alexanderkade-17-12244368-amsterdam",
  name: "Alexanderkade 17 (Amsterdam)",
  description: "Alexanderkade 17 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002683?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
