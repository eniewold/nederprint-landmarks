// Pand 100092556 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100100092556",
  origin: [120556.76,487247.9],
  groundHeight: 43.661,
  groundSamplePoints: [[1.221,-3.008],[2.094,-2.653],[0.349,-3.363],[1.617,-3.98]],
  groundNapM: 0.671,
  parts: [
  {
    vertices: [
      [2.055,-0.07,-0.55],
      [-0.04,-2.077,-0.55],
      [-1.032,-2.481,-0.55],
      [-2.466,1.039,-0.55],
      [1.024,2.461,-0.55],
      [2.055,-0.07,2.327],
      [1.024,2.461,2.59],
      [-1.032,-2.481,2.228],
      [-0.04,-2.077,2.227],
      [-2.466,1.039,2.594],
    ],
    faces: [
      [3,1,2],
      [0,3,4],
      [3,0,1],
      [4,6,5],
      [5,0,4],
      [8,2,1],
      [2,8,7],
      [7,3,2],
      [3,7,9],
      [3,9,6],
      [6,4,3],
      [8,1,0],
      [0,5,8],
      [9,7,8],
      [5,6,9],
      [9,8,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.024,2.473],[-2.466,1.051]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.89,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-100092556-amsterdam",
  name: "Pand 100092556 (Amsterdam)",
  description: "Pand 100092556 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
