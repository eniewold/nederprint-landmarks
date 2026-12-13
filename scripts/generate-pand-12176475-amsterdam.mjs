// Pand 12176475 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176475",
  origin: [120900.15,486665.9],
  groundHeight: 43.621,
  groundSamplePoints: [[-2.334,-2.536],[-1.425,-3.37],[-3.243,-1.702],[-3.043,-3.309]],
  groundNapM: 0.631,
  parts: [
  {
    vertices: [
      [3.269,-0.216,-0.55],
      [0.396,-3.224,-0.55],
      [-3.239,0.112,-0.55],
      [-0.463,3.218,-0.55],
      [0.396,-3.224,3.165],
      [3.269,-0.216,3.3],
      [-0.463,3.218,3.256],
      [-3.239,0.112,3.122],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [0,5,4],
      [4,1,0],
      [3,6,0],
      [5,0,6],
      [7,2,1],
      [1,4,7],
      [7,3,2],
      [3,7,6],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.239,0.127],[0.397,-3.209]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.47,0.536]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12176475-amsterdam",
  name: "Pand 12176475 (Amsterdam)",
  description: "Pand 12176475 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
