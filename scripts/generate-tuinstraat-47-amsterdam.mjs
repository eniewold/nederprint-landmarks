// Tuinstraat 47 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173631",
  origin: [120743.18,487842.17],
  groundHeight: 43.695,
  groundSamplePoints: [[-1.45,3.746],[-2.181,3.497],[-0.718,3.996],[-1.788,4.74]],
  groundNapM: 0.705,
  parts: [
  {
    vertices: [
      [2.474,-1.954,-0.55],
      [1.14,-2.409,-0.55],
      [1.051,-2.195,-0.55],
      [0.203,-2.72,-0.55],
      [-0.454,-2.952,-0.55],
      [-2.477,1.978,-0.55],
      [0.451,2.974,-0.55],
      [-0.904,2.513,-0.55],
      [-0.904,2.513,11.446],
      [-2.477,1.978,8.82],
      [0.451,2.974,9.024],
      [2.474,-1.954,9.142],
      [-0.454,-2.952,8.868],
      [0.203,-2.72,9.968],
      [1.051,-2.195,11.524],
      [1.14,-2.409,11.527],
    ],
    faces: [
      [3,4,5],
      [2,6,0],
      [0,1,2],
      [7,3,5],
      [6,2,7],
      [3,7,2],
      [5,9,7],
      [8,7,9],
      [7,8,10],
      [10,6,7],
      [6,10,0],
      [11,0,10],
      [9,5,4],
      [4,12,9],
      [13,3,2],
      [2,14,13],
      [14,2,1],
      [1,15,14],
      [12,4,3],
      [3,13,12],
      [11,1,0],
      [1,11,15],
      [9,13,14],
      [14,8,9],
      [13,9,12],
      [8,14,11],
      [11,10,8],
      [15,11,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.449,2.967],[-2.478,1.97]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.1,0.72],[4.29,6.29,0.65],[7.3,9.29,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 9.93,
    sill: false,
    ledge: 3.62,
    top: {"center":1.55,"width":2.01,"peak":12.62,"eave":9.78,"form":"tuit","depth":0.17},
  },
  {
    line: [[-0.455,-2.959],[2.472,-1.962]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.11,0.72],[4.3,6.3,0.65],[7.31,9.32,0.65]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "tuinstraat-47-amsterdam",
  name: "Tuinstraat 47 (Amsterdam)",
  description: "Tuinstraat 47 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_07-31-54_00931/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005159?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
