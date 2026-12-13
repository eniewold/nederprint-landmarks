// Pand 12174398 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174398",
  origin: [120694.27,486956.77],
  groundHeight: 42.958,
  groundSamplePoints: [[-9.916,0.636],[-9.828,2.024],[-10.005,-0.752],[-10.964,0.703]],
  groundNapM: -0.032,
  parts: [
  {
    vertices: [
      [8.4,-3.306,-0.55],
      [-8.744,-2.21,-0.55],
      [-8.391,3.341,-0.55],
      [8.756,2.246,-0.55],
      [-8.744,-2.21,3.429],
      [8.4,-3.306,3.762],
      [8.756,2.246,3.763],
      [-8.391,3.341,3.43],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [4,1,0],
      [0,5,4],
      [3,6,5],
      [5,0,3],
      [4,2,1],
      [2,4,7],
      [2,7,3],
      [6,3,7],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-8.392,3.326],[-8.746,-2.226]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.76,0.599]],
    depth: 0.41,
    arch: 0,
    crown: 3.4,
    sill: true,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12174398-amsterdam",
  name: "Pand 12174398 (Amsterdam)",
  description: "Pand 12174398 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
