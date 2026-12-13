// Walenpleintje 165 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178643",
  origin: [121606.8,487131.95],
  groundHeight: 43.879,
  groundSamplePoints: [[2.118,4.676],[1.28,5.061],[2.955,4.291],[2.556,5.63]],
  groundNapM: 0.889,
  parts: [
  {
    vertices: [
      [0.136,-4.208,-0.55],
      [-3.227,-2.695,-0.55],
      [-0.121,4.219,-0.55],
      [3.229,2.679,-0.55],
      [-1.631,-3.413,-0.55],
      [1.644,3.408,-0.55],
      [1.644,3.408,15.568],
      [-0.121,4.219,12.343],
      [3.229,2.679,12.139],
      [-3.227,-2.695,12.615],
      [-1.631,-3.413,15.522],
      [0.136,-4.208,11.719],
    ],
    faces: [
      [4,1,2],
      [0,5,3],
      [5,0,4],
      [5,4,2],
      [2,7,5],
      [6,5,7],
      [5,6,8],
      [8,3,5],
      [7,2,1],
      [1,9,7],
      [9,1,4],
      [4,10,9],
      [3,8,11],
      [11,0,3],
      [11,4,0],
      [4,11,10],
      [9,6,7],
      [6,9,10],
      [11,8,10],
      [6,10,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.229,2.679],[-0.121,4.219]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.58,0.72],[4.66,6.69,0.58],[7.59,9.61,0.58],[10.51,12.54,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 13.18,
    sill: true,
    ledge: 4.1,
    top: {"center":1.84,"width":2.61,"peak":15.57,"eave":13.03,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "walenpleintje-165-amsterdam",
  name: "Walenpleintje 165 (Amsterdam)",
  description: "Walenpleintje 165 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-30_05-16-46_01460/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005537?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
