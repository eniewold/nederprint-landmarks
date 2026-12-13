// Pand 12169972 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012169972",
  origin: [120527.83,487639.19],
  groundHeight: 43.428,
  groundSamplePoints: [[-1.049,2.908],[-0.156,3.23],[-1.942,2.585],[-1.405,3.895]],
  groundNapM: 0.438,
  parts: [
  {
    vertices: [
      [2.384,-1.008,-0.55],
      [-1.193,-2.283,-0.55],
      [-2.372,0.982,-0.55],
      [1.199,2.272,-0.55],
      [-1.193,-2.283,6.022],
      [2.384,-1.008,5.921],
      [1.199,2.272,2.452],
      [-2.372,0.982,2.57],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [5,1,0],
      [1,5,4],
      [3,6,0],
      [5,0,6],
      [7,2,1],
      [1,4,7],
      [2,7,6],
      [6,3,2],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.196,2.283],[-2.376,0.993]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.31,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12169972-amsterdam",
  name: "Pand 12169972 (Amsterdam)",
  description: "Pand 12169972 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
