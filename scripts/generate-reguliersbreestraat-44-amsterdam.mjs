// Reguliersbreestraat 44 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180072",
  origin: [121503.71,486601.53],
  groundHeight: 43.822,
  groundSamplePoints: [[-3.608,1.755],[-2.45,3.972],[-4.766,-0.463],[-4.538,2.241]],
  groundNapM: 0.832,
  parts: [
  {
    vertices: [
      [-0.094,5.571,-0.55],
      [4.662,3.301,-0.55],
      [0.205,-5.505,-0.55],
      [-4.726,-3.3,-0.55],
      [-4.142,-2.18,-0.55],
      [0.91,-4.113,-0.55],
      [2.53,4.319,-0.55],
      [-1.23,-3.294,13.567],
      [-1.23,-3.294,2.627],
      [0.91,-4.113,2.618],
      [0.91,-4.113,10.165],
      [2.53,4.319,13.601],
      [-0.094,5.571,9.582],
      [-4.142,-2.18,2.64],
      [-4.726,-3.3,2.53],
      [4.662,3.301,10.08],
      [0.205,-5.505,2.482],
      [-4.142,-2.18,9.275],
    ],
    faces: [
      [4,0,6],
      [6,1,5],
      [4,2,3],
      [5,4,6],
      [2,4,5],
      [10,8,9],
      [8,10,7],
      [0,12,6],
      [11,6,12],
      [14,4,3],
      [4,14,13],
      [6,11,15],
      [15,1,6],
      [16,3,2],
      [3,16,14],
      [17,13,8],
      [8,7,17],
      [13,0,4],
      [13,17,12],
      [0,13,12],
      [1,15,9],
      [9,5,1],
      [10,9,15],
      [5,9,16],
      [16,2,5],
      [11,17,7],
      [17,11,12],
      [11,7,15],
      [10,15,7],
      [13,14,8],
      [9,8,16],
      [16,8,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.661,3.296],[-0.095,5.565]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.63,4.03,0.572],[4.73,6.86,0.572],[7.76,9.88,0.572]],
    depth: 0.41,
    arch: 0.35,
    crown: 10.8,
    sill: true,
    ledge: 4.45,
    top: {"center":2.63,"width":4.19,"peak":15.5,"eave":10.65,"form":"hals","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "reguliersbreestraat-44-amsterdam",
  name: "Reguliersbreestraat 44 (Amsterdam)",
  description: "Reguliersbreestraat 44 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_03-28-47_01622/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004627?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
