// Westerstraat 4 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176677",
  origin: [120874.64,488026.72],
  groundHeight: 43.417,
  groundSamplePoints: [[1.224,-4.195],[0.306,-4.465],[2.143,-3.925],[1.52,-5.202]],
  groundNapM: 0.427,
  parts: [
  {
    vertices: [
      [2.679,-2.348,-0.55],
      [-0.993,-3.427,-0.55],
      [-2.678,2.398,-0.55],
      [1.011,3.421,-0.55],
      [-0.769,2.927,-0.55],
      [0.95,-2.856,-0.55],
      [1.011,3.421,11.354],
      [-0.769,2.927,14.263],
      [-0.993,-3.427,11.182],
      [0.95,-2.856,14.194],
      [2.679,-2.348,11.355],
      [-2.678,2.398,11.318],
    ],
    faces: [
      [5,3,0],
      [4,1,2],
      [3,5,4],
      [1,4,5],
      [4,7,6],
      [6,3,4],
      [8,1,5],
      [5,9,8],
      [3,6,0],
      [10,0,6],
      [8,2,1],
      [2,8,11],
      [2,11,4],
      [7,4,11],
      [10,5,0],
      [5,10,9],
      [9,11,8],
      [11,9,7],
      [6,7,10],
      [9,10,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.993,-3.44],[2.68,-2.36]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.26,0.72],[4.34,6.12,0.58],[7.02,8.81,0.58],[9.71,11.5,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 12.14,
    sill: true,
    ledge: 3.78,
    top: {"center":1.91,"width":2.75,"peak":14.53,"eave":11.99,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "westerstraat-4-amsterdam",
  name: "Westerstraat 4 (Amsterdam)",
  description: "Westerstraat 4 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_07-31-54_00591/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004855?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
