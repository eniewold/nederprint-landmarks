// Conradstraat 158 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180817",
  origin: [123957.89,487185.95],
  groundHeight: 43.854,
  groundSamplePoints: [[-3.905,4.049],[-4.671,3.302],[-3.138,4.796],[-4.637,4.801]],
  groundNapM: 0.864,
  parts: [
  {
    vertices: [
      [-4.494,1.591,-0.55],
      [-1.479,4.61,-0.55],
      [-1.429,4.577,-0.55],
      [4.196,-1.11,-0.55],
      [2.763,-2.534,-0.55],
      [3.472,-3.24,-0.55],
      [1.872,-4.843,-0.55],
      [1.169,-4.133,-0.55],
      [-1.504,-1.431,-0.55],
      [1.553,1.562,-0.55],
      [2.763,-2.534,13.11],
      [2.763,-2.534,13.066],
      [4.196,-1.11,13.165],
      [-1.479,4.61,14.129],
      [-4.494,1.591,14.079],
      [-1.429,4.577,14.17],
      [-1.504,-1.431,17.005],
      [1.169,-4.133,13.038],
      [1.553,1.562,17.088],
      [1.872,-4.843,13.017],
      [3.472,-3.24,13.045],
    ],
    faces: [
      [7,5,6],
      [4,7,8],
      [2,0,1],
      [8,2,9],
      [9,3,4],
      [5,7,4],
      [0,2,8],
      [9,4,8],
      [11,4,3],
      [11,12,10],
      [12,11,3],
      [14,1,0],
      [1,14,13],
      [1,13,2],
      [15,2,13],
      [14,0,8],
      [8,16,14],
      [17,8,7],
      [8,17,16],
      [2,15,9],
      [18,9,15],
      [9,18,12],
      [12,3,9],
      [19,7,6],
      [7,19,17],
      [5,20,19],
      [19,6,5],
      [4,11,20],
      [20,5,4],
      [10,17,11],
      [14,16,15],
      [15,13,14],
      [18,15,16],
      [19,20,17],
      [11,17,20],
      [18,16,10],
      [10,12,18],
      [17,10,16],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.43,4.575],[-4.495,1.589]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.25,3.7,0.72],[4.78,7.09,0.58],[7.99,10.29,0.58],[11.19,13.5,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 14.42,
    sill: true,
    ledge: 4.5,
  },
];

await canalBuilding(survey, facades, {
  slug: "conradstraat-158-amsterdam",
  name: "Conradstraat 158 (Amsterdam)",
  description: "Conradstraat 158 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_08-46-57_01895/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003128?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
