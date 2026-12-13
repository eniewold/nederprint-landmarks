// Pand 12170310 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012170310",
  origin: [122148.5,487097.54],
  groundHeight: 45.079,
  groundSamplePoints: [[-1.323,1.948],[-0.765,2.328],[-1.881,1.568],[-1.913,2.816]],
  groundNapM: 2.089,
  parts: [
  {
    vertices: [
      [-1.679,0.058,-0.55],
      [0.554,1.577,-0.55],
      [1.678,-0.076,-0.55],
      [-0.554,-1.595,-0.55],
      [0.554,1.577,2.628],
      [-1.679,0.058,2.679],
      [1.678,-0.076,2.43],
      [-0.554,-1.595,2.481],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,4],
      [4,1,0],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
      [6,3,2],
      [3,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.553,1.591],[-1.68,0.072]],
    margin: 0.42,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.94,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12170310-amsterdam",
  name: "Pand 12170310 (Amsterdam)",
  description: "Pand 12170310 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
