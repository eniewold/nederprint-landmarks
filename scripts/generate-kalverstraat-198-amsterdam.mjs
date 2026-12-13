// Kalverstraat 198 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012168001",
  origin: [121256.05,486769.79],
  groundHeight: 44.029,
  groundSamplePoints: [[5.977,4.51],[5.053,5.488],[6.902,3.532],[6.74,5.232]],
  groundNapM: 1.039,
  parts: [
  {
    vertices: [
      [6.847,1.633,-0.55],
      [-3.284,-5.621,-0.55],
      [-6.706,-1.506,-0.55],
      [3.148,5.545,-0.55],
      [5.689,2.839,-0.55],
      [-3.755,-5.055,-0.55],
      [-4.853,-0.181,-0.55],
      [-2.61,-5.137,-0.55],
      [5.689,2.839,11.882],
      [3.148,5.545,11.814],
      [6.847,1.633,11.913],
      [-4.853,-0.181,7.334],
      [-4.853,-0.181,11.833],
      [-6.706,-1.506,7.051],
      [-3.755,-5.055,6.323],
      [-2.902,-4.491,9.44],
      [-2.902,-4.491,6.444],
      [-3.755,-5.055,9.443],
      [-2.902,-4.491,11.923],
      [-2.61,-5.137,9.442],
      [-2.61,-5.137,11.936],
      [-3.284,-5.621,9.445],
    ],
    faces: [
      [5,2,6],
      [6,3,4],
      [4,0,7],
      [7,1,5],
      [7,6,4],
      [6,7,5],
      [3,9,4],
      [8,4,9],
      [4,8,0],
      [10,0,8],
      [11,12,9],
      [3,6,11],
      [11,9,3],
      [14,2,5],
      [2,14,13],
      [14,17,16],
      [15,16,17],
      [15,11,16],
      [15,18,12],
      [11,15,12],
      [2,13,6],
      [11,6,13],
      [18,15,19],
      [19,20,18],
      [19,1,7],
      [1,19,21],
      [19,7,0],
      [19,10,20],
      [10,19,0],
      [14,5,1],
      [14,21,17],
      [21,14,1],
      [14,16,13],
      [11,13,16],
      [9,12,8],
      [20,10,18],
      [18,8,12],
      [8,18,10],
      [19,15,17],
      [17,21,19],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[6.845,1.627],[3.147,5.539]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.77,0.583],[3.96,5.68,0.583],[6.69,8.42,0.583],[9.43,11.16,0.583]],
    depth: 0.41,
    arch: 0,
    crown: 11.8,
    sill: false,
    ledge: 3.29,
  },
];

await canalBuilding(survey, facades, {
  slug: "kalverstraat-198-amsterdam",
  name: "Kalverstraat 198 (Amsterdam)",
  description: "Kalverstraat 198 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-30_05-16-46_01274/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003948?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
