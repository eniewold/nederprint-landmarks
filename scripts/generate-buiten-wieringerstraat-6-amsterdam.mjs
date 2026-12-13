// Buiten Wieringerstraat 6 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012571520",
  origin: [121346.38,488164.12],
  groundHeight: 44.548,
  groundSamplePoints: [[5.985,-2.902],[5.395,-3.767],[6.575,-2.037],[6.853,-3.493]],
  groundNapM: 1.558,
  parts: [
  {
    vertices: [
      [-4.048,3.966,-0.55],
      [6.05,-0.418,-0.55],
      [3.69,-3.877,-0.55],
      [-5.725,0.209,-0.55],
      [-4.811,2.257,-0.55],
      [4.936,-2.052,-0.55],
      [-4.048,3.966,11.592],
      [-4.811,2.257,14.65],
      [-5.725,0.209,10.696],
      [6.05,-0.418,11.425],
      [3.69,-3.877,10.775],
      [4.936,-2.052,14.606],
    ],
    faces: [
      [5,0,1],
      [4,5,2],
      [2,3,4],
      [0,5,4],
      [6,0,4],
      [4,7,6],
      [8,4,3],
      [4,8,7],
      [0,6,9],
      [9,1,0],
      [8,3,2],
      [2,10,8],
      [1,9,5],
      [11,5,9],
      [5,11,10],
      [10,2,5],
      [6,7,11],
      [11,9,6],
      [10,11,7],
      [7,8,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.69,-3.871],[6.05,-0.411]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.85,0.72],[4.04,5.85,0.65],[6.86,8.67,0.65],[9.68,11.49,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 12.13,
    sill: false,
    ledge: 3.37,
    top: {"center":2.09,"width":3.11,"peak":14.52,"eave":11.98,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "buiten-wieringerstraat-6-amsterdam",
  name: "Buiten Wieringerstraat 6 (Amsterdam)",
  description: "Buiten Wieringerstraat 6 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241211_1256_Track16_Sphere_00093/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003038?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
