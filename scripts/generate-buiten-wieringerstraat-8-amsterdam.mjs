// Buiten Wieringerstraat 8 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012171147",
  origin: [121342.21,488156.55],
  groundHeight: 44.593,
  groundSamplePoints: [[5.261,-2.599],[4.629,-3.525],[5.894,-1.673],[6.128,-3.191]],
  groundNapM: 1.603,
  parts: [
  {
    vertices: [
      [4.36,-1.642,-0.55],
      [2.883,-3.695,-0.55],
      [-5.125,-0.22,-0.55],
      [-3.332,3.801,-0.55],
      [4.859,0.247,-0.55],
      [-4.154,1.957,-0.55],
      [4.226,-1.828,-0.55],
      [-5.125,-0.22,10.016],
      [2.883,-3.695,10.1],
      [4.226,-1.828,14.242],
      [-4.154,1.957,14.403],
      [-3.332,3.801,10.598],
      [4.36,-1.642,13.818],
      [4.859,0.247,10.192],
    ],
    faces: [
      [5,3,4],
      [4,0,6],
      [5,1,2],
      [6,5,4],
      [1,5,6],
      [7,2,1],
      [1,8,7],
      [6,9,8],
      [8,1,6],
      [7,5,2],
      [5,7,10],
      [11,3,5],
      [5,10,11],
      [0,12,6],
      [9,6,12],
      [4,13,0],
      [12,0,13],
      [3,11,13],
      [13,4,3],
      [10,7,8],
      [8,9,10],
      [9,12,11],
      [11,10,9],
      [13,11,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.882,-3.689],[5.411,0.014]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.61,0.72],[3.8,5.38,0.65],[6.39,7.96,0.65],[8.97,10.55,0.65]],
    depth: 0.26,
    arch: 0,
    crown: 11.19,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "buiten-wieringerstraat-8-amsterdam",
  name: "Buiten Wieringerstraat 8 (Amsterdam)",
  description: "Buiten Wieringerstraat 8 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241211_1256_Track16_Sphere_00095/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003038?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
