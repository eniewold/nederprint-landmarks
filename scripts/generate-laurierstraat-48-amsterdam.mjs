// Laurierstraat 48 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173961",
  origin: [120568.9,487298.08],
  groundHeight: 43.99,
  groundSamplePoints: [[-2.925,7.818],[-4.123,7.368],[-1.727,8.267],[-3.294,8.801]],
  groundNapM: 1.0,
  parts: [
  {
    vertices: [
      [-4.847,5.642,-0.55],
      [-0.055,7.439,-0.55],
      [4.612,-5.011,-0.55],
      [3.654,-5.28,-0.55],
      [3.885,-5.947,-0.55],
      [0.109,-7.584,-0.55],
      [-0.67,7.209,-0.55],
      [-0.67,7.209,14.305],
      [-0.67,7.209,12.395],
      [-4.847,5.642,14.28],
      [-0.055,7.439,12.332],
      [0.109,-7.584,14.13],
      [4.612,-5.011,12.325],
      [3.654,-5.28,12.419],
      [3.885,-5.947,14.156],
      [3.654,-5.28,14.164],
    ],
    faces: [
      [3,5,0],
      [3,6,1],
      [1,2,3],
      [5,3,4],
      [6,3,0],
      [0,9,8],
      [8,6,0],
      [7,8,9],
      [6,8,10],
      [10,1,6],
      [11,0,5],
      [0,11,9],
      [1,10,12],
      [12,2,1],
      [12,3,2],
      [3,12,13],
      [13,15,14],
      [4,3,13],
      [13,14,4],
      [8,7,15],
      [15,13,8],
      [11,5,4],
      [4,14,11],
      [12,10,13],
      [8,13,10],
      [7,9,15],
      [11,14,15],
      [11,15,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.109,-7.571],[4.801,-5.504]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.81,2.94,0.557],[4.07,5.71,0.557],[6.46,8.1,0.557],[9.01,10.65,0.557],[12.09,13.74,0.557]],
    depth: 0.41,
    arch: 0,
    crown: 14.1,
    sill: false,
    ledge: 3.18,
  },
  {
    line: [[-0.055,7.452],[-4.847,5.655]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.68,0.556],[3.87,5.54,0.556],[6.55,8.22,0.556],[9.23,10.9,0.556],[11.91,13.58,0.556]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "laurierstraat-48-amsterdam",
  name: "Laurierstraat 48 (Amsterdam)",
  description: "Laurierstraat 48 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_08-35-58_01498/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004137?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
