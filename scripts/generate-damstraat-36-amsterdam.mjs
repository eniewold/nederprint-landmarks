// Damstraat 36 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180142",
  origin: [121497.4,487231.85],
  groundHeight: 44.59,
  groundSamplePoints: [[3.486,6.664],[4.191,6.279],[2.781,7.049],[3.989,7.585]],
  groundNapM: 1.6,
  parts: [
  {
    vertices: [
      [1.425,6.238,-0.55],
      [4.246,4.698,-0.55],
      [-1.391,-6.186,-0.55],
      [-4.296,-4.81,-0.55],
      [-0.478,-4.423,-0.55],
      [-3.233,-2.756,-0.55],
      [4.246,4.698,10.482],
      [1.425,6.238,10.042],
      [-3.233,-2.756,4.466],
      [-3.233,-2.756,10.026],
      [-0.478,-4.423,4.389],
      [-0.478,-4.423,10.466],
      [-4.296,-4.81,4.477],
      [-1.391,-6.186,4.398],
    ],
    faces: [
      [5,1,4],
      [4,2,3],
      [1,5,0],
      [5,4,3],
      [0,7,1],
      [6,1,7],
      [8,0,5],
      [8,9,7],
      [0,8,7],
      [9,8,10],
      [10,11,9],
      [8,5,3],
      [3,12,8],
      [1,6,10],
      [10,4,1],
      [11,10,6],
      [13,3,2],
      [3,13,12],
      [4,10,2],
      [13,2,10],
      [7,9,6],
      [11,6,9],
      [8,12,10],
      [13,10,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.249,4.709],[1.429,6.249]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.64,0.72],[4.72,6.64,0.58],[7.54,9.47,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 10.11,
    sill: true,
    ledge: 4.16,
  },
];

await canalBuilding(survey, facades, {
  slug: "damstraat-36-amsterdam",
  name: "Damstraat 36 (Amsterdam)",
  description: "Damstraat 36 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_06-42-40_02256/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003189?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
