// Oudebrugsteeg 2 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178545",
  origin: [121673.17,487599.52],
  groundHeight: 45.051,
  groundSamplePoints: [[-2.44,-3.636],[-1.753,-4.091],[-3.128,-3.181],[-3.02,-4.511]],
  groundNapM: 2.061,
  parts: [
  {
    vertices: [
      [-0.319,-3.417,-0.55],
      [-3.069,-1.597,-0.55],
      [0.393,3.468,-0.55],
      [3.031,1.57,-0.55],
      [-1.583,-2.581,-0.55],
      [2.266,2.12,-0.55],
      [2.266,2.12,13.656],
      [0.393,3.468,10.373],
      [3.031,1.57,12.04],
      [-3.069,-1.597,11.074],
      [-1.583,-2.581,13.602],
      [-0.319,-3.417,11.011],
    ],
    faces: [
      [2,4,1],
      [4,2,5],
      [5,3,0],
      [4,5,0],
      [2,7,5],
      [6,5,7],
      [5,6,8],
      [8,3,5],
      [7,2,1],
      [1,9,7],
      [9,1,4],
      [4,10,9],
      [3,8,11],
      [11,0,3],
      [11,4,0],
      [4,11,10],
      [9,6,7],
      [6,9,10],
      [11,8,10],
      [6,10,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.07,-1.6],[-0.32,-3.42]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.81,3.48,0.72],[4.56,6.3,0.58],[7.2,8.95,0.58],[9.85,11.59,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 11.95,
    sill: true,
    ledge: 3.72,
    top: {"center":1.65,"width":2.22,"peak":15.72,"eave":11.8,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "oudebrugsteeg-2-amsterdam",
  name: "Oudebrugsteeg 2 (Amsterdam)",
  description: "Oudebrugsteeg 2 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_03-29-47_02749/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004769?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
