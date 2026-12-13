// Pand 12175533 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175533",
  origin: [121116.64,488640.36],
  groundHeight: 44.369,
  groundSamplePoints: [[-3.19,0.288],[-3.231,-0.166],[-3.15,0.743],[-4.236,0.381]],
  groundNapM: 1.379,
  parts: [
  {
    vertices: [
      [1.757,-1.077,-0.55],
      [-1.929,-0.749,-0.55],
      [-1.769,1.069,-0.55],
      [1.916,0.74,-0.55],
      [0.304,-0.948,-0.55],
      [0.554,0.862,-0.55],
      [0.554,0.862,2.794],
      [-1.769,1.069,2.365],
      [1.916,0.74,2.191],
      [-1.929,-0.749,2.315],
      [0.304,-0.948,2.728],
      [1.757,-1.077,2.085],
    ],
    faces: [
      [2,4,1],
      [4,2,5],
      [5,3,0],
      [4,5,0],
      [2,7,5],
      [6,5,7],
      [5,6,8],
      [8,3,5],
      [9,2,1],
      [2,9,7],
      [9,1,4],
      [4,10,9],
      [3,8,11],
      [11,0,3],
      [11,4,0],
      [4,11,10],
      [7,9,10],
      [10,6,7],
      [11,8,6],
      [6,10,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.926,-0.74],[1.76,-1.068]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.75,0.72]],
    depth: 0.16,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12175533-amsterdam",
  name: "Pand 12175533 (Amsterdam)",
  description: "Pand 12175533 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
