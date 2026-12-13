// Westeinde 8 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178341",
  origin: [121706.96,485796.86],
  groundHeight: 43.252,
  groundSamplePoints: [[-8.273,-2.154],[-7.914,-3.573],[-8.632,-0.736],[-9.291,-2.412]],
  groundNapM: 0.262,
  parts: [
  {
    vertices: [
      [-7.682,1.002,-0.55],
      [6.266,4.621,-0.55],
      [7.717,-0.974,-0.55],
      [-6.245,-4.672,-0.55],
      [-0.218,2.939,-0.55],
      [1.304,-2.673,-0.55],
      [6.266,4.621,13.721],
      [-0.218,2.939,15.912],
      [-7.682,1.002,13.679],
      [7.717,-0.974,13.739],
      [-6.245,-4.672,13.647],
      [1.304,-2.673,15.908],
    ],
    faces: [
      [5,1,2],
      [4,5,3],
      [3,0,4],
      [1,5,4],
      [4,7,6],
      [6,1,4],
      [0,8,4],
      [7,4,8],
      [1,6,2],
      [9,2,6],
      [10,0,3],
      [0,10,8],
      [9,5,2],
      [5,9,11],
      [10,3,5],
      [5,11,10],
      [6,7,11],
      [11,9,6],
      [7,8,10],
      [10,11,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[7.717,-0.963],[6.265,4.633]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.8,0.616],[4.88,7.06,0.58],[7.96,10.14,0.58],[11.04,13.22,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 13.86,
    sill: true,
    ledge: 4.32,
  },
  {
    line: [[-7.682,1.014],[-6.246,-4.66]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.77,0.622],[4.85,7.01,0.58],[7.91,10.07,0.58],[10.97,13.13,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "westeinde-8-amsterdam",
  name: "Westeinde 8 (Amsterdam)",
  description: "Westeinde 8 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_07-34-51_01020/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004847?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
