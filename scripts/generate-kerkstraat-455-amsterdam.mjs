// Kerkstraat 455 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182630",
  origin: [121899.11,486285.3],
  groundHeight: 44.099,
  groundSamplePoints: [[1.707,-5.139],[2.711,-4.82],[0.704,-5.458],[2.025,-6.14]],
  groundNapM: 1.109,
  parts: [
  {
    vertices: [
      [3.305,-3.215,-0.55],
      [-0.708,-4.489,-0.55],
      [-3.253,3.318,-0.55],
      [0.609,4.485,-0.55],
      [-0.064,4.281,-0.55],
      [-2.813,1.971,-0.55],
      [-1.64,-1.63,-0.55],
      [1.091,3.109,-0.55],
      [2.32,-0.403,-0.55],
      [2.32,-0.403,13.07],
      [1.091,3.109,8.512],
      [0.609,4.485,8.425],
      [-0.064,4.281,3.263],
      [-0.064,4.281,8.41],
      [0.618,2.971,3.472],
      [0.618,2.971,8.501],
      [-0.708,-4.489,9.147],
      [3.305,-3.215,9.194],
      [-2.813,1.971,3.048],
      [-2.813,1.971,8.422],
      [-1.64,-1.63,13.063],
      [-3.253,3.318,2.872],
    ],
    faces: [
      [7,5,4],
      [5,2,4],
      [4,3,7],
      [8,0,1],
      [5,7,6],
      [6,7,8],
      [6,8,1],
      [7,10,8],
      [9,8,10],
      [12,13,11],
      [3,4,12],
      [12,11,3],
      [13,12,14],
      [14,15,13],
      [16,1,0],
      [0,17,16],
      [8,9,17],
      [17,0,8],
      [18,19,14],
      [15,14,19],
      [16,6,1],
      [6,16,20],
      [18,5,6],
      [6,20,19],
      [19,18,6],
      [21,2,5],
      [5,18,21],
      [3,11,7],
      [10,7,11],
      [2,21,4],
      [12,4,21],
      [9,16,17],
      [16,9,20],
      [10,15,9],
      [20,9,15],
      [19,20,15],
      [13,15,11],
      [10,11,15],
      [18,14,12],
      [12,21,18],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.708,-4.49],[3.305,-3.215]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.81,3.79,0.72],[4.31,6.15,0.58],[7.05,8.89,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 9.81,
    sill: true,
    ledge: 4.03,
  },
];

await canalBuilding(survey, facades, {
  slug: "kerkstraat-455-amsterdam",
  name: "Kerkstraat 455 (Amsterdam)",
  description: "Kerkstraat 455 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_06-43-08_01296/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003990?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
