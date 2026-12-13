// Lindenstraat 58–62 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173713",
  origin: [120736.42,488084.27],
  groundHeight: 43.659,
  groundSamplePoints: [[-2.503,8.497],[0.825,9.478],[-5.832,7.515],[-2.8,9.504]],
  groundNapM: 0.669,
  parts: [
  {
    vertices: [
      [8.782,-5.22,-0.55],
      [-4.532,-9.148,-0.55],
      [-8.778,5.252,-0.55],
      [4.537,9.177,-0.55],
      [8.498,-4.256,-0.55],
      [-4.829,-8.142,-0.55],
      [4.537,9.177,11.862],
      [-8.778,5.252,11.853],
      [-4.829,-8.142,9.068],
      [-4.829,-8.142,11.846],
      [-4.532,-9.148,9.068],
      [8.782,-5.22,9.079],
      [1.145,-6.448,9.074],
      [1.145,-6.448,11.85],
      [1.074,-5.163,9.075],
      [1.074,-5.163,11.85],
      [8.498,-4.256,9.08],
      [8.498,-4.256,11.854],
    ],
    faces: [
      [5,3,4],
      [4,0,1],
      [3,5,2],
      [5,4,1],
      [2,7,3],
      [6,3,7],
      [8,2,5],
      [8,9,7],
      [2,8,7],
      [1,8,5],
      [8,1,10],
      [10,1,0],
      [0,11,10],
      [9,8,12],
      [12,13,9],
      [14,15,13],
      [13,12,14],
      [15,14,16],
      [16,17,15],
      [3,6,16],
      [16,4,3],
      [17,16,6],
      [4,16,11],
      [11,0,4],
      [9,13,15],
      [6,7,15],
      [15,17,6],
      [9,15,7],
      [8,10,12],
      [16,14,12],
      [11,12,10],
      [11,16,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.533,-9.159],[8.782,-5.232]],
    margin: 0.44,
    bays: 5,
    entrance: 2,
    storeys: [[0.7,2.96,0.639],[4.09,5.79,0.639],[6.93,8.63,0.639]],
    depth: 0.41,
    arch: 0,
    crown: 9.03,
    sill: false,
    ledge: 3.32,
  },
  {
    line: [[4.536,9.165],[-8.779,5.239]],
    margin: 0.44,
    bays: 5,
    entrance: -1,
    storeys: [[0.53,2.77,0.639],[3.96,5.69,0.639],[6.7,8.43,0.639],[9.44,11.17,0.639]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "lindenstraat-5862-amsterdam",
  name: "Lindenstraat 58–62 (Amsterdam)",
  description: "Lindenstraat 58–62 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 5 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_07-31-54_00083/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004185?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
