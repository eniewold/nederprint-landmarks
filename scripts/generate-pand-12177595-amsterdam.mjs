// Pand 12177595 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177595",
  origin: [120979.82,486580.78],
  groundHeight: 43.873,
  groundSamplePoints: [[-2.296,-2.439],[-6.221,1.256],[1.63,-6.133],[-3.015,-3.203]],
  groundNapM: 0.883,
  parts: [
  {
    vertices: [
      [6.665,-8.663,-0.55],
      [-8.939,6.219,-0.55],
      [-6.481,8.832,-0.55],
      [9.222,-5.947,-0.55],
      [-8.939,6.219,3.084],
      [6.665,-8.663,3.093],
      [9.222,-5.947,3.043],
      [-6.481,8.832,3.036],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [4,1,0],
      [0,5,4],
      [3,6,0],
      [5,0,6],
      [7,2,1],
      [1,4,7],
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
    line: [[-9.222,5.933],[6.481,-8.844]],
    margin: 0.44,
    bays: 10,
    entrance: 0,
    storeys: [[0.53,2.4,0.546]],
    depth: 0.41,
    arch: 0.35,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[6.481,-8.844],[9.222,-5.931]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.37,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-6.481,8.846],[-9.222,5.933]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.37,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12177595-amsterdam",
  name: "Pand 12177595 (Amsterdam)",
  description: "Pand 12177595 in Amsterdam. 3 uitgewerkte gevels. De eerste gevel heeft 10 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
