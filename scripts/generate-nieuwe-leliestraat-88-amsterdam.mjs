// Nieuwe Leliestraat 88 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012170035",
  origin: [120507.63,487616.4],
  groundHeight: 43.617,
  groundSamplePoints: [[2.095,-5.854],[3.12,-5.499],[1.069,-6.208],[2.438,-6.846]],
  groundNapM: 0.627,
  parts: [
  {
    vertices: [
      [-3.708,3.871,-0.55],
      [0.51,5.32,-0.55],
      [3.709,-3.879,-0.55],
      [-0.394,-5.296,-0.55],
      [-0.413,-5.238,-0.55],
      [-0.527,-5.278,-0.55],
      [1.71,-4.569,-0.55],
      [-1.678,4.568,-0.55],
      [-1.678,4.568,14.468],
      [-3.708,3.871,10.902],
      [0.51,5.32,10.589],
      [-0.527,-5.278,10.645],
      [-0.413,-5.238,10.844],
      [-0.394,-5.296,10.843],
      [1.71,-4.569,14.54],
      [3.709,-3.879,10.993],
    ],
    faces: [
      [6,3,4],
      [4,5,0],
      [6,1,2],
      [7,6,4],
      [4,0,7],
      [1,6,7],
      [0,9,7],
      [8,7,9],
      [7,8,10],
      [10,1,7],
      [11,0,5],
      [0,11,9],
      [11,5,4],
      [4,12,11],
      [13,4,3],
      [4,13,12],
      [13,3,6],
      [6,14,13],
      [1,10,2],
      [15,2,10],
      [15,6,2],
      [6,15,14],
      [14,8,9],
      [9,11,12],
      [12,13,14],
      [14,9,12],
      [10,8,15],
      [14,15,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.397,-5.286],[3.705,-3.869]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.77,0.72],[3.96,5.69,0.65],[6.7,8.43,0.65],[9.44,11.17,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 11.81,
    sill: false,
    ledge: 3.29,
    top: {"center":2.17,"width":3.26,"peak":14.49,"eave":11.66,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "nieuwe-leliestraat-88-amsterdam",
  name: "Nieuwe Leliestraat 88 (Amsterdam)",
  description: "Nieuwe Leliestraat 88 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_08-35-58_00078/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003912?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
