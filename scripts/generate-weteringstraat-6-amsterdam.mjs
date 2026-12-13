// Weteringstraat 6 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175900",
  origin: [121057.61,486141.46],
  groundHeight: 44.003,
  groundSamplePoints: [[6.727,-1.683],[6.95,-0.67],[6.505,-2.695],[7.753,-1.908]],
  groundNapM: 1.013,
  parts: [
  {
    vertices: [
      [-6.126,3.41,-0.55],
      [5.853,0.626,-0.55],
      [4.964,-3.424,-0.55],
      [-4.381,-1.252,-0.55],
      [-3.925,0.707,-0.55],
      [-6.61,1.33,-0.55],
      [-3.982,0.72,-0.55],
      [-4.007,2.918,-0.55],
      [5.853,0.626,9.361],
      [-4.007,2.918,1.133],
      [-4.007,2.918,9.245],
      [-6.61,1.33,1.348],
      [-3.982,0.72,0.97],
      [-3.982,0.72,9.254],
      [-3.925,0.707,9.254],
      [-4.381,-1.252,9.257],
      [4.964,-3.424,9.367],
      [-6.126,3.41,2.189],
    ],
    faces: [
      [7,6,5],
      [5,0,7],
      [4,1,2],
      [2,3,4],
      [6,7,4],
      [1,4,7],
      [9,10,8],
      [1,7,9],
      [9,8,1],
      [12,5,6],
      [5,12,11],
      [13,9,12],
      [9,13,10],
      [14,4,3],
      [3,15,14],
      [15,3,2],
      [2,16,15],
      [11,0,5],
      [0,11,17],
      [12,6,4],
      [12,14,13],
      [14,12,4],
      [1,8,2],
      [16,2,8],
      [0,17,9],
      [9,7,0],
      [14,15,16],
      [10,13,14],
      [16,8,14],
      [10,14,8],
      [11,12,9],
      [9,17,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.964,-3.418],[5.854,0.632]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.61,3.39,0.72],[4.15,5.85,0.58],[7.09,8.79,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 9.32,
    sill: true,
    ledge: 3.83,
  },
];

await canalBuilding(survey, facades, {
  slug: "weteringstraat-6-amsterdam",
  name: "Weteringstraat 6 (Amsterdam)",
  description: "Weteringstraat 6 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_05-25-22_00345/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004863?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
