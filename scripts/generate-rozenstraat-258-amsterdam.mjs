// Rozenstraat 258 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012170813",
  origin: [120238.23,487221.22],
  groundHeight: 43.341,
  groundSamplePoints: [[2.467,-5.985],[3.619,-5.511],[1.316,-6.458],[2.867,-6.956]],
  groundNapM: 0.351,
  parts: [
  {
    vertices: [
      [-4.249,3.741,-0.55],
      [0.334,5.689,-0.55],
      [4.259,-3.802,-0.55],
      [-0.347,-5.695,-0.55],
      [-1.115,-3.839,-0.55],
      [3.464,-1.88,-0.55],
      [-4.249,3.741,14.438],
      [-1.115,-3.839,14.727],
      [3.464,-1.88,15.507],
      [3.464,-1.88,14.638],
      [-1.115,-3.839,15.392],
      [-0.347,-5.695,12.152],
      [0.334,5.689,14.35],
      [4.259,-3.802,12.154],
    ],
    faces: [
      [5,0,1],
      [4,2,3],
      [0,5,4],
      [2,4,5],
      [6,0,4],
      [4,7,6],
      [7,10,9],
      [8,9,10],
      [11,4,3],
      [7,11,10],
      [4,11,7],
      [0,6,12],
      [12,1,0],
      [1,12,5],
      [9,5,12],
      [11,3,2],
      [2,13,11],
      [9,8,13],
      [2,5,13],
      [9,13,5],
      [6,7,9],
      [9,12,6],
      [11,8,10],
      [8,11,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.349,-5.683],[4.257,-3.789]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.52,0.541],[4.6,6.58,0.541],[7.48,9.47,0.541],[10.37,12.35,0.541]],
    depth: 0.41,
    arch: 0.35,
    crown: 12.99,
    sill: true,
    ledge: 4.04,
  },
];

await canalBuilding(survey, facades, {
  slug: "rozenstraat-258-amsterdam",
  name: "Rozenstraat 258 (Amsterdam)",
  description: "Rozenstraat 258 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_08-35-58_01294/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004425?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
