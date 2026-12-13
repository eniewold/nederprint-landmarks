// Pand 12178680 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178680",
  origin: [121580.95,486341.87],
  groundHeight: 43.336,
  groundSamplePoints: [[0.668,-2.02],[-0.308,-2.334],[1.645,-1.706],[0.99,-3.02]],
  groundNapM: 0.346,
  parts: [
  {
    vertices: [
      [2.208,-0.095,-0.55],
      [-1.698,-1.35,-0.55],
      [-2.201,0.158,-0.55],
      [1.76,1.339,-0.55],
      [-1.698,-1.35,2.837],
      [2.208,-0.095,2.803],
      [1.76,1.339,2.678],
      [-2.201,0.158,2.705],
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
    line: [[-1.698,-1.363],[2.208,-0.107]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.11,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12178680-amsterdam",
  name: "Pand 12178680 (Amsterdam)",
  description: "Pand 12178680 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
