// Spui 13 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175739",
  origin: [121185.63,486872.99],
  groundHeight: 43.978,
  groundSamplePoints: [[-3.299,8.327],[-2.451,8.664],[-4.146,7.99],[-3.687,9.303]],
  groundNapM: 0.988,
  parts: [
  {
    vertices: [
      [4.529,-6.492,-0.55],
      [1.07,-7.664,-0.55],
      [-4.493,6.403,-0.55],
      [-1.104,7.751,-0.55],
      [3.378,-3.582,-0.55],
      [4.204,-5.671,-0.55],
      [0.66,-6.627,-0.55],
      [-0.104,-4.693,-0.55],
      [4.204,-5.671,13.53],
      [4.204,-5.671,10.914],
      [0.66,-6.627,10.926],
      [0.66,-6.627,13.291],
      [1.07,-7.664,14.086],
      [-0.104,-4.693,10.775],
      [-4.493,6.403,13.753],
      [-0.104,-4.693,13.246],
      [3.378,-3.582,10.751],
      [3.378,-3.582,13.113],
      [-1.104,7.751,13.631],
      [4.529,-6.492,14.159],
    ],
    faces: [
      [5,0,1],
      [4,6,7],
      [7,2,3],
      [6,4,5],
      [6,5,1],
      [4,7,3],
      [10,11,9],
      [8,9,11],
      [10,6,1],
      [10,12,11],
      [12,10,1],
      [13,7,6],
      [6,10,13],
      [13,2,7],
      [13,15,14],
      [2,13,14],
      [17,13,16],
      [13,17,15],
      [2,14,18],
      [18,3,2],
      [12,1,0],
      [0,19,12],
      [9,8,19],
      [0,5,9],
      [9,19,0],
      [3,18,16],
      [16,4,3],
      [17,16,18],
      [4,16,5],
      [9,5,16],
      [11,12,8],
      [19,8,12],
      [14,15,18],
      [17,18,15],
      [13,10,16],
      [9,16,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.105,7.747],[-4.494,6.399]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.72,0.72],[4.8,6.92,0.58],[7.82,9.95,0.58],[10.85,12.97,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 13.61,
    sill: true,
    ledge: 4.24,
  },
];

await canalBuilding(survey, facades, {
  slug: "spui-13-amsterdam",
  name: "Spui 13 (Amsterdam)",
  description: "Spui 13 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-30_05-16-46_00990/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005004?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
