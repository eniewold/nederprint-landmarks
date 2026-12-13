// Elandsgracht 75 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012168952",
  origin: [120455.16,486931.06],
  groundHeight: 43.421,
  groundSamplePoints: [[-3.846,7.329],[-4.834,6.806],[-2.858,7.853],[-4.338,8.257]],
  groundNapM: 0.431,
  parts: [
  {
    vertices: [
      [-5.189,5.078,-0.55],
      [-1.238,7.171,-0.55],
      [5.192,-5.111,-0.55],
      [1.227,-7.184,-0.55],
      [-1.855,6.845,-0.55],
      [-0.883,6.495,-0.55],
      [2.008,0.971,-0.55],
      [-1.963,-1.089,-0.55],
      [-1.238,7.171,14.602],
      [-1.855,6.845,14.616],
      [-1.855,6.845,16.751],
      [-1.415,6.218,16.893],
      [-1.963,-1.089,18.068],
      [1.227,-7.184,16.597],
      [-0.883,6.495,16.892],
      [2.008,0.971,18.063],
      [5.192,-5.111,16.595],
      [-5.189,5.078,16.762],
    ],
    faces: [
      [4,1,5],
      [3,6,2],
      [6,3,7],
      [5,0,4],
      [7,5,6],
      [0,5,7],
      [4,9,8],
      [8,1,4],
      [10,11,9],
      [13,7,3],
      [7,13,12],
      [1,8,5],
      [14,5,8],
      [5,14,6],
      [15,6,14],
      [16,3,2],
      [3,16,13],
      [6,15,16],
      [16,2,6],
      [0,17,9],
      [9,4,0],
      [10,9,17],
      [17,0,7],
      [7,12,17],
      [8,9,11],
      [11,14,8],
      [10,17,11],
      [15,14,11],
      [12,11,17],
      [15,11,12],
      [13,16,15],
      [15,12,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.238,7.184],[-5.189,5.089]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.25,3.41,0.72],[4.49,6.66,0.58],[7.56,9.74,0.58],[10.64,12.81,0.58],[13.71,15.88,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 16.8,
    sill: true,
    ledge: 4.21,
  },
  {
    line: [[1.226,-7.173],[5.191,-5.099]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.66,0.72],[4.74,6.89,0.58],[7.79,9.93,0.58],[10.83,12.98,0.58],[13.88,16.03,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "elandsgracht-75-amsterdam",
  name: "Elandsgracht 75 (Amsterdam)",
  description: "Elandsgracht 75 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-30_05-16-46_00584/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002818?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
