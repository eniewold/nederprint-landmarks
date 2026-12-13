// Utrechtsestraat 6 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178942",
  origin: [121640.98,486529.09],
  groundHeight: 44.544,
  groundSamplePoints: [[6.573,1.48],[6.821,0.355],[6.324,2.605],[7.598,1.707]],
  groundNapM: 1.554,
  parts: [
  {
    vertices: [
      [-4.383,-1.64,-0.55],
      [-5.507,-1.91,-0.55],
      [-6.188,0.814,-0.55],
      [4.758,3.428,-0.55],
      [5.753,-1.072,-0.55],
      [-3.947,-3.388,-0.55],
      [5.273,1.101,-0.55],
      [5.086,-1.231,-0.55],
      [4.758,3.428,15.201],
      [-6.188,0.814,15.272],
      [-5.507,-1.91,15.233],
      [-4.383,-1.64,15.225],
      [-3.947,-3.388,15.2],
      [5.086,-1.231,15.141],
      [5.753,-1.072,13.164],
      [5.273,1.101,13.046],
      [5.273,1.101,15.168],
      [4.767,0.068,15.16],
    ],
    faces: [
      [7,6,4],
      [0,7,5],
      [0,1,2],
      [0,3,6],
      [3,0,2],
      [0,6,7],
      [2,9,8],
      [8,3,2],
      [11,1,0],
      [1,11,10],
      [10,2,1],
      [2,10,9],
      [12,0,5],
      [0,12,11],
      [13,5,7],
      [5,13,12],
      [14,7,4],
      [7,14,13],
      [6,15,4],
      [14,4,15],
      [16,17,15],
      [3,8,15],
      [15,6,3],
      [16,15,8],
      [13,14,17],
      [15,17,14],
      [12,13,17],
      [9,10,11],
      [16,8,17],
      [12,17,11],
      [9,11,8],
      [11,17,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.752,-1.061],[4.757,3.439]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,4.04,0.72],[5.12,7.47,0.58],[8.37,10.73,0.58],[11.63,13.98,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 14.62,
    sill: true,
    ledge: 4.56,
  },
];

await canalBuilding(survey, facades, {
  slug: "utrechtsestraat-6-amsterdam",
  name: "Utrechtsestraat 6 (Amsterdam)",
  description: "Utrechtsestraat 6 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241203_1333_Track01_Sphere_00296/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005179?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
