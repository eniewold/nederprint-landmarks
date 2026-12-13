// Pand 12173759 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173759",
  origin: [120581.46,486514.78],
  groundHeight: 43.802,
  groundSamplePoints: [[-0.896,2.391],[-1.413,3.305],[-1.243,2.194],[-1.76,3.108]],
  groundNapM: 0.812,
  parts: [
  {
    vertices: [
      [1.268,-0.625,-0.55],
      [-0.121,-1.412,-0.55],
      [-1.273,0.623,-0.55],
      [0.117,1.409,-0.55],
      [-0.121,-1.412,3.187],
      [1.268,-0.625,3.235],
      [0.117,1.409,3.317],
      [-1.273,0.623,3.268],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [4,1,0],
      [0,5,4],
      [3,6,5],
      [5,0,3],
      [4,2,1],
      [2,4,7],
      [2,7,3],
      [6,3,7],
      [4,5,7],
      [6,7,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.274,0.626],[-0.122,-1.408]],
    margin: 0.39,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.55,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12173759-amsterdam",
  name: "Pand 12173759 (Amsterdam)",
  description: "Pand 12173759 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
