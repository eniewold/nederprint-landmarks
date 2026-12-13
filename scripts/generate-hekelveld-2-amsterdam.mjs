// Hekelveld 2 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179058",
  origin: [121529.63,487889.17],
  groundHeight: 44.599,
  groundSamplePoints: [[1.476,-4.445],[0.329,-4.832],[2.624,-4.057],[1.812,-5.44]],
  groundNapM: 1.609,
  parts: [
  {
    vertices: [
      [-3.449,2.506,-0.55],
      [1.521,3.705,-0.55],
      [3.223,-2.015,-0.55],
      [3.108,-2.054,-0.55],
      [3.219,-2.446,-0.55],
      [-1.25,-3.955,-0.55],
      [-1.608,2.95,-0.55],
      [-0.786,-3.799,-0.55],
      [1.521,3.705,14.495],
      [-1.608,2.95,14.539],
      [-1.608,2.95,15.446],
      [-3.449,2.506,15.303],
      [-0.786,-3.799,15.296],
      [-0.786,-3.799,14.596],
      [3.223,-2.015,14.532],
      [-1.25,-3.955,15.259],
      [3.108,-2.054,14.534],
      [3.219,-2.446,14.536],
    ],
    faces: [
      [3,1,2],
      [3,4,7],
      [7,5,0],
      [1,3,6],
      [6,7,0],
      [7,6,3],
      [6,9,8],
      [8,1,6],
      [0,11,9],
      [9,6,0],
      [10,9,11],
      [9,10,12],
      [12,13,9],
      [1,8,2],
      [14,2,8],
      [15,0,5],
      [0,15,11],
      [14,3,2],
      [3,14,16],
      [13,5,7],
      [13,12,15],
      [5,13,15],
      [17,7,4],
      [7,17,13],
      [3,16,4],
      [17,4,16],
      [10,11,12],
      [15,12,11],
      [9,13,16],
      [14,8,16],
      [17,16,13],
      [9,16,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.25,-3.941],[3.339,-2.391]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,2.74,0.526],[3.93,5.65,0.526],[6.66,8.39,0.526],[9.4,11.13,0.526],[12.14,13.87,0.526]],
    depth: 0.41,
    arch: 0,
    crown: 14.51,
    sill: false,
    ledge: 3.26,
  },
];

await canalBuilding(survey, facades, {
  slug: "hekelveld-2-amsterdam",
  name: "Hekelveld 2 (Amsterdam)",
  description: "Hekelveld 2 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003365?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
