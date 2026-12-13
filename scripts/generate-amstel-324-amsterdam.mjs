// Amstel 324 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012183045",
  origin: [121976.54,486024.04],
  groundHeight: 43.762,
  groundSamplePoints: [[1.065,-3.685],[3.308,-3.011],[-1.178,-4.359],[1.367,-4.69]],
  groundNapM: 0.772,
  parts: [
  {
    vertices: [
      [-5.202,1.039,-0.55],
      [3.849,3.747,-0.55],
      [5.162,-1.042,-0.55],
      [2.132,-1.976,-0.55],
      [-3.81,-3.738,-0.55],
      [4.136,2.699,-0.55],
      [4.476,1.459,-0.55],
      [-4.486,-1.418,-0.55],
      [-4.836,-0.217,-0.55],
      [-4.486,-1.418,11.407],
      [-3.81,-3.738,8.231],
      [3.849,3.747,9.379],
      [-5.202,1.039,9.368],
      [2.132,-1.976,8.04],
      [5.162,-1.042,7.987],
      [4.476,1.459,11.393],
      [4.136,2.699,9.727],
      [-4.836,-0.217,9.788],
    ],
    faces: [
      [6,2,3],
      [3,4,7],
      [3,8,0],
      [0,1,5],
      [5,6,3],
      [8,3,7],
      [0,5,3],
      [10,7,4],
      [7,10,9],
      [0,12,1],
      [11,1,12],
      [13,4,3],
      [4,13,10],
      [14,3,2],
      [3,14,13],
      [6,15,14],
      [14,2,6],
      [1,11,5],
      [16,5,11],
      [12,0,8],
      [8,17,12],
      [17,8,7],
      [7,9,17],
      [5,16,6],
      [15,6,16],
      [11,12,16],
      [17,16,12],
      [13,9,10],
      [15,13,14],
      [9,13,15],
      [17,9,16],
      [15,16,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.81,-3.74],[5.163,-1.044]],
    margin: 0.44,
    bays: 4,
    entrance: 0,
    storeys: [[0.53,4.64,0.557],[5.72,8.04,0.557]],
    depth: 0.41,
    arch: 0.35,
    crown: 8.68,
    sill: true,
    ledge: 5.16,
  },
  {
    line: [[3.849,3.745],[-5.201,1.038]],
    margin: 0.44,
    bays: 4,
    entrance: -1,
    storeys: [[0.53,3.38,0.561],[4.46,6.21,0.561],[7.11,8.86,0.561]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "amstel-324-amsterdam",
  name: "Amstel 324 (Amsterdam)",
  description: "Amstel 324 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 4 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002701?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
