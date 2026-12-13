// Eerste Leliedwarsstraat 15 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174412",
  origin: [120657.73,487645.26],
  groundHeight: 43.493,
  groundSamplePoints: [[-3.931,-1.464],[-3.606,-2.302],[-4.255,-0.627],[-4.91,-1.844]],
  groundNapM: 0.503,
  parts: [
  {
    vertices: [
      [-3.319,0.705,-0.55],
      [2.042,2.689,-0.55],
      [3.298,-0.701,-0.55],
      [-1.949,-2.644,-0.55],
      [-2.022,-2.644,-0.55],
      [-2.746,-0.774,-0.55],
      [2.556,1.302,-0.55],
      [-3.319,0.705,9.375],
      [-2.746,-0.774,12.117],
      [3.298,-0.701,8.848],
      [2.556,1.302,12.135],
      [-1.949,-2.644,8.991],
      [2.042,2.689,9.579],
      [-2.022,-2.644,9.031],
    ],
    faces: [
      [6,0,1],
      [3,6,2],
      [5,3,4],
      [0,6,5],
      [3,5,6],
      [7,0,5],
      [5,8,7],
      [6,10,9],
      [9,2,6],
      [9,3,2],
      [3,9,11],
      [0,7,1],
      [12,1,7],
      [1,12,6],
      [10,6,12],
      [13,5,4],
      [5,13,8],
      [11,4,3],
      [4,11,13],
      [7,8,12],
      [10,12,8],
      [10,11,9],
      [11,10,8],
      [11,8,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.321,0.698],[-2.023,-2.651]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.7,0.72],[4.78,6.74,0.58],[7.64,9.6,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 10.24,
    sill: true,
    ledge: 4.22,
  },
];

await canalBuilding(survey, facades, {
  slug: "eerste-leliedwarsstraat-15-amsterdam",
  name: "Eerste Leliedwarsstraat 15 (Amsterdam)",
  description: "Eerste Leliedwarsstraat 15 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241217_0841_Track17_Sphere_00023/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002550?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
