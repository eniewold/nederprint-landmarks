// Eerste Weteringdwarsstraat 70 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175970",
  origin: [121200.49,486075.13],
  groundHeight: 43.831,
  groundSamplePoints: [[1.158,5.312],[2.485,5.024],[-0.169,5.6],[1.381,6.338]],
  groundNapM: 0.841,
  parts: [
  {
    vertices: [
      [-1.781,4.582,-0.55],
      [3.526,3.43,-0.55],
      [1.785,-4.551,-0.55],
      [-3.531,-3.392,-0.55],
      [2.881,0.475,-0.55],
      [2.246,-2.44,-0.55],
      [-3.058,-1.234,-0.55],
      [-2.413,1.705,-0.55],
      [3.526,3.43,8.207],
      [-1.781,4.582,8.469],
      [-2.413,1.705,12.379],
      [-3.058,-1.234,8.228],
      [2.881,0.475,12.222],
      [-3.531,-3.392,8.102],
      [1.785,-4.551,7.984],
      [2.246,-2.44,8.107],
    ],
    faces: [
      [7,1,4],
      [3,5,2],
      [5,3,6],
      [1,7,0],
      [6,4,5],
      [4,6,7],
      [0,9,8],
      [8,1,0],
      [9,0,7],
      [7,10,9],
      [11,7,6],
      [7,11,10],
      [1,8,4],
      [12,4,8],
      [14,3,2],
      [3,14,13],
      [4,12,15],
      [15,5,4],
      [13,6,3],
      [6,13,11],
      [5,15,14],
      [14,2,5],
      [9,10,12],
      [12,8,9],
      [15,12,10],
      [10,11,15],
      [11,13,15],
      [14,15,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.525,3.417],[-1.782,4.569]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.15,0.587],[4.23,5.81,0.58],[6.71,8.3,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 8.94,
    sill: true,
    ledge: 3.67,
  },
  {
    line: [[-3.532,-3.406],[1.785,-4.565]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,4.29,0.588],[5.37,7.36,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "eerste-weteringdwarsstraat-70-amsterdam",
  name: "Eerste Weteringdwarsstraat 70 (Amsterdam)",
  description: "Eerste Weteringdwarsstraat 70 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002565?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
