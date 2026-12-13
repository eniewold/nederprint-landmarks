// Utrechtsedwarsstraat 145 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182276",
  origin: [121914.66,486124.61],
  groundHeight: 43.989,
  groundSamplePoints: [[1.717,-6.126],[2.474,-5.902],[0.959,-6.351],[2.015,-7.133]],
  groundNapM: 0.999,
  parts: [
  {
    vertices: [
      [2.847,-4.382,-0.55],
      [-0.183,-5.279,-0.55],
      [-2.685,3.263,-0.55],
      [-1.136,3.718,-0.55],
      [-1.717,5.699,-0.55],
      [-0.23,6.136,-0.55],
      [0.597,3.311,-0.55],
      [-2.332,2.056,-0.55],
      [2.847,-4.382,8.774],
      [0.597,3.311,5.88],
      [0.597,3.311,8.752],
      [-1.717,5.699,5.892],
      [-1.136,3.718,5.882],
      [-0.23,6.136,5.894],
      [-2.685,3.263,5.88],
      [-2.332,2.056,5.875],
      [-2.332,2.056,8.802],
      [-0.183,-5.279,8.823],
      [-0.479,3.192,5.88],
      [-0.479,3.192,8.768],
    ],
    faces: [
      [3,4,5],
      [7,6,0],
      [0,1,7],
      [7,2,3],
      [6,3,5],
      [6,7,3],
      [9,10,8],
      [0,6,9],
      [9,8,0],
      [12,4,3],
      [4,12,11],
      [4,11,5],
      [13,5,11],
      [2,14,3],
      [12,3,14],
      [15,2,7],
      [2,15,14],
      [15,7,1],
      [15,17,16],
      [17,15,1],
      [8,1,0],
      [1,8,17],
      [5,13,9],
      [9,6,5],
      [18,19,10],
      [10,9,18],
      [15,16,19],
      [19,18,15],
      [8,10,16],
      [16,17,8],
      [19,16,10],
      [12,14,15],
      [13,11,12],
      [18,9,12],
      [12,15,18],
      [13,12,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.182,-5.281],[2.848,-4.383]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,4.67,0.72],[5.75,8.11,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 8.75,
    sill: true,
    ledge: 5.19,
  },
];

await canalBuilding(survey, facades, {
  slug: "utrechtsedwarsstraat-145-amsterdam",
  name: "Utrechtsedwarsstraat 145 (Amsterdam)",
  description: "Utrechtsedwarsstraat 145 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_06-43-08_01782/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005178?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
