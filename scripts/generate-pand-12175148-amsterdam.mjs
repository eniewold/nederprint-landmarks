// Pand 12175148 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175148",
  origin: [121295.71,488242.69],
  groundHeight: 45.132,
  groundSamplePoints: [[-0.927,-2.174],[-0.422,-2.39],[-1.432,-1.958],[-1.34,-3.139]],
  groundNapM: 2.142,
  parts: [
  {
    vertices: [
      [1.409,0.487,-0.55],
      [0.614,-1.37,-0.55],
      [-1.405,-0.508,-0.55],
      [-0.612,1.35,-0.55],
      [0.614,-1.37,3.143],
      [1.409,0.487,3.169],
      [-0.612,1.35,2.603],
      [-1.405,-0.508,2.576],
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
    line: [[-1.407,-0.501],[0.613,-1.364]],
    margin: 0.38,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.07,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12175148-amsterdam",
  name: "Pand 12175148 (Amsterdam)",
  description: "Pand 12175148 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
