// Kerkstraat 32 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012253908",
  origin: [120770.8,486541.65],
  groundHeight: 44.271,
  groundSamplePoints: [[8.363,8.141],[7.219,9.308],[9.508,6.973],[9.113,8.876]],
  groundNapM: 1.281,
  parts: [
  {
    vertices: [
      [5.11,9.517,-0.55],
      [9.689,4.846,-0.55],
      [-4.699,-9.068,-0.55],
      [-9.36,-4.617,-0.55],
      [-4.033,0.586,-0.55],
      [0.708,-3.84,-0.55],
      [7.444,7.136,-0.55],
      [-4.699,-9.068,3.663],
      [0.708,-3.84,3.585],
      [5.11,9.517,12.69],
      [-4.033,0.586,3.621],
      [-4.033,0.586,13.219],
      [-1.785,-1.513,3.604],
      [-1.785,-1.513,17.712],
      [0.708,-3.84,12.46],
      [9.689,4.846,12.623],
      [7.444,7.136,17.571],
      [-9.36,-4.617,3.698],
    ],
    faces: [
      [2,3,4],
      [4,0,6],
      [6,1,5],
      [5,2,4],
      [4,6,5],
      [8,2,5],
      [2,8,7],
      [10,11,9],
      [0,4,10],
      [10,9,0],
      [11,10,12],
      [12,13,11],
      [8,5,1],
      [8,15,14],
      [15,8,1],
      [0,9,6],
      [16,6,9],
      [6,16,15],
      [15,1,6],
      [3,17,10],
      [10,4,3],
      [7,3,2],
      [3,7,17],
      [14,12,8],
      [12,14,13],
      [9,11,13],
      [13,16,9],
      [16,14,15],
      [14,16,13],
      [17,7,12],
      [12,10,17],
      [8,12,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[9.689,4.86],[5.11,9.531]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.66,0.668],[4.74,6.82,0.58],[7.72,9.8,0.58],[10.7,12.78,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 13.42,
    sill: true,
    ledge: 4.18,
    top: {"center":3.27,"width":5.46,"peak":17.2,"eave":13.27,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "kerkstraat-32-amsterdam",
  name: "Kerkstraat 32 (Amsterdam)",
  description: "Kerkstraat 32 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_06-42-40_00162/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003990?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
