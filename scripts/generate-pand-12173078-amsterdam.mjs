// Pand 12173078 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173078",
  origin: [120544.79,487982.0],
  groundHeight: 43.412,
  groundSamplePoints: [[-2.263,-0.546],[-2.454,0.339],[-2.072,-1.432],[-3.29,-0.767]],
  groundNapM: 0.422,
  parts: [
  {
    vertices: [
      [-1.326,1.509,-0.55],
      [0.65,1.975,-0.55],
      [1.281,-1.517,-0.55],
      [-0.563,-2.031,-0.55],
      [0.65,1.975,3.979],
      [-1.326,1.509,2.174],
      [1.281,-1.517,2.282],
      [-0.563,-2.031,0.846],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,1],
      [4,1,5],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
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
    line: [[1.281,-1.517],[0.65,1.973]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.78,0.72]],
    depth: 0.16,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12173078-amsterdam",
  name: "Pand 12173078 (Amsterdam)",
  description: "Pand 12173078 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
