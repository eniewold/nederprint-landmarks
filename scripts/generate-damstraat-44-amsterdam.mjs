// Damstraat 44 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180213",
  origin: [121511.23,487228.42],
  groundHeight: 44.601,
  groundSamplePoints: [[1.866,3.559],[2.691,3.115],[1.042,4.002],[2.363,4.483]],
  groundNapM: 1.611,
  parts: [
  {
    vertices: [
      [0.433,-3.239,-0.55],
      [-2.892,-1.515,-0.55],
      [-0.425,3.244,-0.55],
      [2.873,1.472,-0.55],
      [-2.493,-1.722,-0.55],
      [0.522,2.735,-0.55],
      [0.433,-3.239,13.273],
      [2.873,1.472,13.44],
      [-2.892,-1.515,10.942],
      [-2.493,-1.722,12.341],
      [-1.256,0.624,13.239],
      [-1.256,0.624,11.931],
      [-2.493,-1.722,13.155],
      [-0.425,3.244,9.991],
      [0.522,2.735,13.346],
      [-0.364,1.277,13.288],
    ],
    faces: [
      [4,1,2],
      [5,3,0],
      [5,4,2],
      [4,5,0],
      [3,7,6],
      [6,0,3],
      [8,1,4],
      [4,9,8],
      [10,11,9],
      [9,12,10],
      [13,2,1],
      [1,8,13],
      [5,14,3],
      [7,3,14],
      [9,4,0],
      [9,6,12],
      [6,9,0],
      [2,13,5],
      [14,5,13],
      [10,15,11],
      [11,15,14],
      [11,8,9],
      [11,14,13],
      [8,11,13],
      [7,14,15],
      [12,6,10],
      [15,10,6],
      [7,15,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.876,1.483],[-0.422,3.256]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.43,0.72],[4.51,6.42,0.58],[7.32,9.23,0.58],[10.13,12.04,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 12.68,
    sill: true,
    ledge: 3.95,
  },
];

await canalBuilding(survey, facades, {
  slug: "damstraat-44-amsterdam",
  name: "Damstraat 44 (Amsterdam)",
  description: "Damstraat 44 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_06-42-40_02254/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003189?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
