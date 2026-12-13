// Pand 12177069 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177069",
  origin: [120733.51,488788.03],
  groundHeight: 44.618,
  groundSamplePoints: [[-1.657,-2.881],[-2.384,-2.458],[-0.93,-3.304],[-1.129,-1.973]],
  groundNapM: 1.628,
  parts: [
  {
    vertices: [
      [-0.999,1.67,-0.55],
      [1.913,-0.056,-0.55],
      [1.004,-1.649,-0.55],
      [-1.904,0.041,-0.55],
      [1.004,-1.649,2.673],
      [1.913,-0.056,2.621],
      [-1.904,0.041,2.473],
      [-0.999,1.67,2.419],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [1,5,2],
      [4,2,5],
      [6,3,2],
      [2,4,6],
      [7,0,3],
      [3,6,7],
      [0,7,1],
      [5,1,7],
      [6,4,5],
      [5,7,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.904,0.039],[1.003,-1.652]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.83,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12177069-amsterdam",
  name: "Pand 12177069 (Amsterdam)",
  description: "Pand 12177069 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
