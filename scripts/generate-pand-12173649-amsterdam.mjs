// Pand 12173649 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173649",
  origin: [120685.66,488084.61],
  groundHeight: 43.645,
  groundSamplePoints: [[-2.489,-0.602],[-2.642,0.03],[-2.335,-1.234],[-3.509,-0.85]],
  groundNapM: 0.655,
  parts: [
  {
    vertices: [
      [-1.483,0.992,-0.55],
      [0.867,1.564,-0.55],
      [1.482,-0.964,-0.55],
      [-0.87,-1.535,-0.55],
      [0.867,1.564,6.057],
      [-1.483,0.992,5.995],
      [1.482,-0.964,6.049],
      [-0.87,-1.535,5.986],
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
    line: [[-1.484,0.98],[-0.87,-1.547]],
    margin: 0.41,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.07,0.72],[4.15,5.32,0.58]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12173649-amsterdam",
  name: "Pand 12173649 (Amsterdam)",
  description: "Pand 12173649 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
