// Vinkenstraat 171–173 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172645",
  origin: [120766.37,488526.59],
  groundHeight: 43.881,
  groundSamplePoints: [[5.877,6.189],[3.749,8.183],[8.005,4.194],[6.595,6.955]],
  groundNapM: 0.891,
  parts: [
  {
    vertices: [
      [0.7,9.196,-0.55],
      [9.211,1.219,-0.55],
      [-0.724,-9.144,-0.55],
      [-9.2,-1.323,-0.55],
      [-7.018,0.997,-0.55],
      [1.577,-6.743,-0.55],
      [-7.996,-0.043,-0.55],
      [0.7,9.196,12.715],
      [-7.018,0.997,3.619],
      [-7.018,0.997,12.897],
      [-7.996,-0.043,3.62],
      [-7.996,-0.043,4.574],
      [-0.586,-6.981,3.454],
      [-0.586,-6.981,4.538],
      [9.211,1.219,12.732],
      [-9.2,-1.323,3.622],
      [-0.724,-9.144,3.433],
      [1.577,-6.743,12.911],
      [1.577,-6.743,3.43],
      [0.83,-6.07,3.446],
      [0.83,-6.07,12.91],
    ],
    faces: [
      [5,0,1],
      [6,5,2],
      [2,3,6],
      [0,5,4],
      [4,5,6],
      [8,0,4],
      [8,9,7],
      [0,8,7],
      [8,4,6],
      [10,11,8],
      [8,6,10],
      [13,10,12],
      [10,13,11],
      [0,7,1],
      [14,1,7],
      [10,6,3],
      [3,15,10],
      [16,3,2],
      [3,16,15],
      [1,14,18],
      [18,5,1],
      [17,18,14],
      [5,18,2],
      [16,2,18],
      [20,8,19],
      [8,20,9],
      [13,12,19],
      [17,19,18],
      [19,17,20],
      [8,11,13],
      [13,19,8],
      [10,15,12],
      [18,19,12],
      [16,12,15],
      [16,18,12],
      [7,9,20],
      [17,14,20],
      [7,20,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[9.209,1.215],[0.698,9.193]],
    margin: 0.44,
    bays: 5,
    entrance: 2,
    storeys: [[0.53,2.99,0.564],[4.18,6.13,0.564],[7.14,9.09,0.564],[10.1,12.05,0.564]],
    depth: 0.41,
    arch: 0,
    crown: 12.69,
    sill: false,
    ledge: 3.51,
  },
];

await canalBuilding(survey, facades, {
  slug: "vinkenstraat-171173-amsterdam",
  name: "Vinkenstraat 171–173 (Amsterdam)",
  description: "Vinkenstraat 171–173 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 5 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_06-23-16_00428/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005294?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
