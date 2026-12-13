// Grote Bickersstraat 23 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175766",
  origin: [121077.58,488620.02],
  groundHeight: 44.549,
  groundSamplePoints: [[6.234,-0.571],[6.102,-1.681],[6.367,0.539],[7.277,-0.696]],
  groundNapM: 1.559,
  parts: [
  {
    vertices: [
      [-4.754,2.581,-0.55],
      [5.159,1.812,-0.55],
      [4.629,-2.627,-0.55],
      [-3.921,-1.877,-0.55],
      [-5.11,-1.794,-0.55],
      [-4.909,0.673,-0.55],
      [4.931,-0.099,-0.55],
      [4.783,-1.344,-0.55],
      [-5.019,-0.667,-0.55],
      [-4.754,2.581,9.977],
      [-4.909,0.673,12.976],
      [-3.921,-1.877,10.765],
      [4.629,-2.627,10.747],
      [4.783,-1.344,10.889],
      [5.159,1.812,9.82],
      [-5.11,-1.794,10.766],
      [4.931,-0.099,12.834],
      [-5.019,-0.667,10.89],
    ],
    faces: [
      [6,0,1],
      [3,7,2],
      [3,4,8],
      [0,6,5],
      [3,6,7],
      [5,3,8],
      [6,3,5],
      [9,0,5],
      [5,10,9],
      [12,3,2],
      [3,12,11],
      [7,13,12],
      [12,2,7],
      [0,9,14],
      [14,1,0],
      [11,4,3],
      [4,11,15],
      [1,14,6],
      [16,6,14],
      [15,8,4],
      [8,15,17],
      [17,5,8],
      [5,17,10],
      [6,16,13],
      [13,7,6],
      [9,10,16],
      [16,14,9],
      [11,12,13],
      [17,15,11],
      [11,13,17],
      [10,13,16],
      [13,10,17],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.629,-2.631],[5.159,1.809]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.92,0.72],[5.0,7.11,0.58],[8.01,10.12,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 10.76,
    sill: true,
    ledge: 4.44,
  },
  {
    line: [[-4.755,2.577],[-5.11,-1.798]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.92,0.72],[5.0,7.12,0.58],[8.02,10.14,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "grote-bickersstraat-23-amsterdam",
  name: "Grote Bickersstraat 23 (Amsterdam)",
  description: "Grote Bickersstraat 23 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003764?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
