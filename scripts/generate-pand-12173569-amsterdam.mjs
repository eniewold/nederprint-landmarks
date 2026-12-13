// Pand 12173569 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173569",
  origin: [120715.74,488044.41],
  groundHeight: 43.542,
  groundSamplePoints: [[0.59,-2.091],[-0.403,-2.373],[1.583,-1.809],[0.877,-3.101]],
  groundNapM: 0.552,
  parts: [
  {
    vertices: [
      [2.208,-0.216,-0.55],
      [-1.764,-1.345,-0.55],
      [-2.222,0.222,-0.55],
      [1.74,1.381,-0.55],
      [-1.764,-1.345,2.753],
      [2.208,-0.216,2.774],
      [1.74,1.381,2.508],
      [-2.222,0.222,2.492],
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
    line: [[-1.765,-1.357],[2.207,-0.228]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.04,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[1.74,1.369],[-2.223,0.209]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.9,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12173569-amsterdam",
  name: "Pand 12173569 (Amsterdam)",
  description: "Pand 12173569 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
