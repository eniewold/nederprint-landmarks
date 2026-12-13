// Elandsgracht 77 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012168953",
  origin: [120451.2,486929.04],
  groundHeight: 43.418,
  groundSamplePoints: [[-3.809,7.339],[-2.818,7.829],[-4.8,6.848],[-4.275,8.28]],
  groundNapM: 0.428,
  parts: [
  {
    vertices: [
      [5.187,-5.164,-0.55],
      [1.27,-7.213,-0.55],
      [-5.191,5.136,-0.55],
      [-1.276,7.185,-0.55],
      [3.354,-6.123,-0.55],
      [-1.85,-1.25,-0.55],
      [2.021,0.885,-0.55],
      [4.549,-3.946,-0.55],
      [5.187,-5.164,14.017],
      [4.549,-3.946,16.944],
      [4.549,-3.946,16.998],
      [2.021,0.885,18.131],
      [3.354,-6.123,16.656],
      [3.354,-6.123,13.808],
      [4.527,-3.987,16.938],
      [-1.276,7.185,16.759],
      [-5.191,5.136,16.746],
      [1.27,-7.213,16.67],
      [-1.85,-1.25,18.136],
    ],
    faces: [
      [5,4,1],
      [6,5,2],
      [2,3,6],
      [4,7,0],
      [7,5,6],
      [4,5,7],
      [9,10,8],
      [0,7,8],
      [9,8,7],
      [6,11,9],
      [9,7,6],
      [13,14,12],
      [10,9,14],
      [2,16,3],
      [15,3,16],
      [3,15,6],
      [11,6,15],
      [13,1,4],
      [13,12,17],
      [1,13,17],
      [13,4,0],
      [0,8,13],
      [16,2,5],
      [5,18,16],
      [17,5,1],
      [5,17,18],
      [8,10,14],
      [14,13,8],
      [11,15,16],
      [16,18,11],
      [9,11,14],
      [12,14,18],
      [18,17,12],
      [18,14,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.229,7.109],[-5.192,5.148]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.65,3.13,0.72],[3.8,5.5,0.58],[6.4,8.1,0.58],[9.0,10.7,0.58],[11.6,13.29,0.58],[14.19,15.89,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 16.81,
    sill: true,
    ledge: 3.52,
  },
  {
    line: [[1.27,-7.202],[5.186,-5.153]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,4.16,0.72],[5.24,7.71,0.58],[8.61,11.08,0.58],[11.98,14.46,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "elandsgracht-77-amsterdam",
  name: "Elandsgracht 77 (Amsterdam)",
  description: "Elandsgracht 77 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-30_05-16-46_00582/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002818?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
