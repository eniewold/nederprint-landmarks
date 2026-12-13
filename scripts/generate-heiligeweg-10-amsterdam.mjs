// Heiligeweg 10 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175020",
  origin: [121221.44,486787.52],
  groundHeight: 44.009,
  groundSamplePoints: [[3.011,-5.818],[3.839,-5.373],[2.184,-6.262],[3.508,-6.742]],
  groundNapM: 1.019,
  parts: [
  {
    vertices: [
      [0.719,-5.513,-0.55],
      [0.667,-5.451,-0.55],
      [-4.029,3.773,-0.55],
      [-0.666,5.484,-0.55],
      [4.028,-3.735,-0.55],
      [-2.381,4.611,-0.55],
      [2.635,-4.483,-0.55],
      [0.667,-5.451,8.889],
      [0.719,-5.513,8.91],
      [2.635,-4.483,12.165],
      [-2.381,4.611,12.151],
      [-4.029,3.773,9.387],
      [-0.666,5.484,9.017],
      [4.028,-3.735,9.586],
    ],
    faces: [
      [5,1,2],
      [6,3,4],
      [1,6,0],
      [3,6,5],
      [1,5,6],
      [7,1,0],
      [0,8,7],
      [8,0,6],
      [6,9,8],
      [2,11,5],
      [10,5,11],
      [5,10,12],
      [12,3,5],
      [7,2,1],
      [2,7,11],
      [3,12,4],
      [13,4,12],
      [13,6,4],
      [6,13,9],
      [9,7,8],
      [11,9,10],
      [9,11,7],
      [12,10,13],
      [9,13,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.717,-5.518],[4.027,-3.739]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.66,0.72],[4.74,6.68,0.58],[7.58,9.51,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 10.15,
    sill: true,
    ledge: 4.18,
    top: {"center":1.88,"width":2.68,"peak":12.54,"eave":10.0,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "heiligeweg-10-amsterdam",
  name: "Heiligeweg 10 (Amsterdam)",
  description: "Heiligeweg 10 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20250120_0926_Track02_Sphere_00187/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003360?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
