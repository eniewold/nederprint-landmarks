// Kerkstraat 197 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175656",
  origin: [121157.73,486271.43],
  groundHeight: 44.71,
  groundSamplePoints: [[-1.187,-9.176],[-2.314,-9.991],[-3.202,-9.783],[-1.426,-10.199]],
  groundNapM: 1.72,
  parts: [
  {
    vertices: [
      [0.01,-8.057,-0.55],
      [-3.543,-7.225,-0.55],
      [-0.015,8.076,-0.55],
      [3.538,7.243,-0.55],
      [2.102,1.019,-0.55],
      [-1.386,2.131,-0.55],
      [0.757,-4.815,-0.55],
      [-2.789,-3.958,-0.55],
      [2.102,1.019,7.63],
      [2.102,1.019,2.241],
      [-1.386,2.131,2.172],
      [-1.386,2.131,7.25],
      [-2.789,-3.958,12.722],
      [-3.543,-7.225,8.007],
      [3.538,7.243,2.15],
      [-0.015,8.076,2.086],
      [0.01,-8.057,8.194],
      [0.757,-4.815,12.873],
    ],
    faces: [
      [6,0,1],
      [3,5,2],
      [5,3,4],
      [7,6,1],
      [5,4,7],
      [6,7,4],
      [10,11,9],
      [8,9,11],
      [10,5,7],
      [7,12,11],
      [11,10,7],
      [13,7,1],
      [7,13,12],
      [2,15,3],
      [14,3,15],
      [13,1,0],
      [0,16,13],
      [6,17,16],
      [16,0,6],
      [15,2,5],
      [5,10,15],
      [3,14,4],
      [9,4,14],
      [9,8,6],
      [6,4,9],
      [17,6,8],
      [16,12,13],
      [12,16,17],
      [15,10,14],
      [9,14,10],
      [11,12,8],
      [17,8,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.543,-7.238],[0.009,-8.07]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.81,4.94,0.72],[5.46,7.82,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 8.74,
    sill: true,
    ledge: 5.18,
  },
];

await canalBuilding(survey, facades, {
  slug: "kerkstraat-197-amsterdam",
  name: "Kerkstraat 197 (Amsterdam)",
  description: "Kerkstraat 197 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_06-21-55_00338/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003990?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
