// Pand 12176241 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176241",
  origin: [121059.82,486514.56],
  groundHeight: 43.46,
  groundSamplePoints: [[-2.319,-2.464],[-1.412,-3.317],[-3.225,-1.611],[-3.038,-3.229]],
  groundNapM: 0.47,
  parts: [
  {
    vertices: [
      [3.212,-0.233,-0.55],
      [0.419,-3.202,-0.55],
      [-3.207,0.21,-0.55],
      [-0.413,3.18,-0.55],
      [0.419,-3.202,3.618],
      [3.212,-0.233,3.685],
      [-0.413,3.18,3.683],
      [-3.207,0.21,3.616],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,4],
      [4,1,0],
      [3,6,0],
      [5,0,6],
      [7,2,1],
      [1,4,7],
      [7,3,2],
      [3,7,6],
      [4,5,7],
      [6,7,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.207,0.225],[0.42,-3.187]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.95,0.541]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-0.413,3.194],[-3.207,0.225]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.95,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12176241-amsterdam",
  name: "Pand 12176241 (Amsterdam)",
  description: "Pand 12176241 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
