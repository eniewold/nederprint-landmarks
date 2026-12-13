// Elandsgracht 71 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012170129",
  origin: [120463.09,486935.22],
  groundHeight: 43.427,
  groundSamplePoints: [[-3.848,7.346],[-4.839,6.828],[-2.858,7.865],[-4.336,8.277]],
  groundNapM: 0.437,
  parts: [
  {
    vertices: [
      [5.195,-5.119,-0.55],
      [1.233,-7.193,-0.55],
      [-5.202,5.101,-0.55],
      [-1.241,7.177,-0.55],
      [2.009,0.969,-0.55],
      [-1.925,-1.16,-0.55],
      [5.195,-5.119,16.559],
      [2.009,0.969,18.055],
      [-1.925,-1.16,18.023],
      [1.233,-7.193,16.542],
      [-5.202,5.101,16.726],
      [-1.241,7.177,16.769],
    ],
    faces: [
      [5,4,0],
      [0,1,5],
      [4,2,3],
      [2,4,5],
      [4,7,6],
      [6,0,4],
      [9,5,1],
      [5,9,8],
      [10,2,5],
      [5,8,10],
      [2,10,3],
      [11,3,10],
      [3,11,4],
      [7,4,11],
      [9,1,0],
      [0,6,9],
      [10,8,7],
      [7,11,10],
      [7,8,6],
      [9,6,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.241,7.188],[-5.203,5.113]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.31,3.47,0.72],[4.49,6.66,0.58],[7.56,9.73,0.58],[10.63,12.8,0.58],[13.7,15.87,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 16.79,
    sill: true,
    ledge: 4.21,
  },
  {
    line: [[1.232,-7.181],[5.195,-5.108]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.65,0.72],[4.73,6.87,0.58],[7.77,9.9,0.58],[10.8,12.94,0.58],[13.84,15.98,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "elandsgracht-71-amsterdam",
  name: "Elandsgracht 71 (Amsterdam)",
  description: "Elandsgracht 71 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-30_05-16-46_00586/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002818?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
