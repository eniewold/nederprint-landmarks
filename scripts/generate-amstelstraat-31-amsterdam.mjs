// Amstelstraat 31 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182679",
  origin: [121764.55,486600.07],
  groundHeight: 43.793,
  groundSamplePoints: [[-3.428,0.703],[-4.144,-1.351],[-2.713,2.756],[-4.42,1.048]],
  groundNapM: 0.803,
  parts: [
  {
    vertices: [
      [-3.583,-3.86,-0.55],
      [-3.559,-3.558,-0.55],
      [-0.722,4.354,-0.55],
      [3.621,3.601,-0.55],
      [0.82,-4.205,-0.55],
      [0.753,-4.2,-0.55],
      [1.604,3.951,-0.55],
      [-1.37,-4.013,-0.55],
      [0.82,-4.205,10.812],
      [3.621,3.601,11.061],
      [1.604,3.951,14.5],
      [-3.583,-3.86,10.783],
      [-1.37,-4.013,14.432],
      [0.753,-4.2,10.922],
      [-0.722,4.354,10.52],
      [-3.559,-3.558,10.641],
    ],
    faces: [
      [5,6,4],
      [6,3,4],
      [2,7,1],
      [7,0,1],
      [7,6,5],
      [6,7,2],
      [3,9,8],
      [8,4,3],
      [6,10,9],
      [9,3,6],
      [11,0,7],
      [7,12,11],
      [13,7,5],
      [7,13,12],
      [8,5,4],
      [5,8,13],
      [14,2,1],
      [1,15,14],
      [2,14,6],
      [10,6,14],
      [15,1,0],
      [0,11,15],
      [10,12,9],
      [8,9,13],
      [13,9,12],
      [15,11,12],
      [15,10,14],
      [10,15,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.584,-3.849],[0.819,-4.193]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,4.32,0.72],[5.4,7.87,0.58],[8.77,11.24,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 11.88,
    sill: true,
    ledge: 4.84,
    top: {"center":2.21,"width":3.34,"peak":14.27,"eave":11.73,"form":"tuit","depth":0.17},
  },
  {
    line: [[-0.723,4.366],[-3.584,-3.849]],
    margin: 0.44,
    bays: 4,
    entrance: -1,
    storeys: [[0.53,4.17,0.519],[5.25,7.57,0.519],[8.47,10.79,0.519]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "amstelstraat-31-amsterdam",
  name: "Amstelstraat 31 (Amsterdam)",
  description: "Amstelstraat 31 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241203_1333_Track01_Sphere_00260/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002704?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
