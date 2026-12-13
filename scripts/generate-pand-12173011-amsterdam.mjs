// Pand 12173011 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173011",
  origin: [120755.14,488343.6],
  groundHeight: 43.52,
  groundSamplePoints: [[-0.622,2.697],[0.766,3.018],[-2.011,2.375],[-0.859,3.72]],
  groundNapM: 0.53,
  parts: [
  {
    vertices: [
      [3.099,-0.72,-0.55],
      [-2.455,-2.007,-0.55],
      [-3.093,0.75,-0.55],
      [2.46,2.036,-0.55],
      [-2.455,-2.007,2.523],
      [3.099,-0.72,2.555],
      [2.46,2.036,2.387],
      [-3.093,0.75,2.355],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [4,1,0],
      [0,5,4],
      [3,6,0],
      [5,0,6],
      [7,2,1],
      [1,4,7],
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
    line: [[-2.455,-2.019],[3.098,-0.732]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,1.83,0.61]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12173011-amsterdam",
  name: "Pand 12173011 (Amsterdam)",
  description: "Pand 12173011 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
