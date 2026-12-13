// Damstraat 40 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180143",
  origin: [121504.38,487230.95],
  groundHeight: 44.594,
  groundSamplePoints: [[2.29,4.448],[3.096,4.04],[1.484,4.856],[2.764,5.385]],
  groundNapM: 1.604,
  parts: [
  {
    vertices: [
      [-0.061,-4.052,-0.55],
      [-3.268,-2.389,-0.55],
      [0.065,4.047,-0.55],
      [2.978,2.472,-0.55],
      [3.025,2.559,-0.55],
      [3.288,2.417,-0.55],
      [1.941,3.033,-0.55],
      [-1.644,-3.232,-0.55],
      [2.978,2.472,12.431],
      [1.941,3.033,14.674],
      [3.025,2.559,12.438],
      [3.288,2.417,11.868],
      [-0.061,-4.052,11.255],
      [0.065,4.047,11.489],
      [-3.268,-2.389,11.91],
      [-1.644,-3.232,14.642],
    ],
    faces: [
      [3,4,5],
      [3,0,7],
      [7,1,2],
      [7,6,3],
      [0,3,5],
      [6,7,2],
      [6,9,8],
      [8,3,6],
      [8,4,3],
      [4,8,10],
      [4,10,11],
      [11,5,4],
      [5,11,12],
      [12,0,5],
      [2,13,6],
      [9,6,13],
      [14,1,7],
      [7,15,14],
      [13,2,1],
      [1,14,13],
      [12,7,0],
      [7,12,15],
      [9,14,15],
      [14,9,13],
      [8,9,15],
      [11,10,8],
      [15,12,11],
      [11,8,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.292,2.428],[0.069,4.059]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.44,0.72],[4.52,6.45,0.58],[7.35,9.27,0.58],[10.17,12.09,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 12.73,
    sill: true,
    ledge: 3.96,
  },
];

await canalBuilding(survey, facades, {
  slug: "damstraat-40-amsterdam",
  name: "Damstraat 40 (Amsterdam)",
  description: "Damstraat 40 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_06-42-40_02256/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003189?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
