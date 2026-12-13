// Nieuwe Leliestraat 44–48 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012168763",
  origin: [120602.65,487652.39],
  groundHeight: 43.823,
  groundSamplePoints: [[-2.612,7.39],[0.097,8.348],[-5.321,6.433],[-2.962,8.38]],
  groundNapM: 0.833,
  parts: [
  {
    vertices: [
      [-7.578,4.21,-0.55],
      [3.258,8.038,-0.55],
      [7.582,-4.201,-0.55],
      [3.246,-5.733,-0.55],
      [0.453,-6.503,-0.55],
      [0.504,-6.702,-0.55],
      [-3.255,-8.029,-0.55],
      [3.258,8.038,11.422],
      [-7.578,4.21,11.411],
      [-3.255,-8.029,11.478],
      [0.504,-6.702,11.482],
      [0.453,-6.503,11.481],
      [7.582,-4.201,11.489],
      [3.246,-5.733,11.485],
    ],
    faces: [
      [3,1,2],
      [1,3,4],
      [4,5,6],
      [1,4,0],
      [4,6,0],
      [0,8,1],
      [7,1,8],
      [9,6,5],
      [5,10,9],
      [4,11,5],
      [10,5,11],
      [1,7,2],
      [12,2,7],
      [8,0,6],
      [6,9,8],
      [13,3,2],
      [2,12,13],
      [11,4,3],
      [3,13,11],
      [9,10,11],
      [7,8,11],
      [13,12,7],
      [9,11,8],
      [11,13,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.256,-8.036],[7.58,-4.208]],
    margin: 0.44,
    bays: 4,
    entrance: 2,
    storeys: [[0.64,2.78,0.646],[3.79,5.43,0.646],[6.62,8.26,0.646],[9.4,11.04,0.646]],
    depth: 0.41,
    arch: 0,
    crown: 11.44,
    sill: false,
    ledge: 3.2,
  },
  {
    line: [[3.256,8.032],[-7.58,4.203]],
    margin: 0.44,
    bays: 4,
    entrance: -1,
    storeys: [[0.53,2.66,0.646],[3.85,5.47,0.646],[6.48,8.1,0.646],[9.11,10.74,0.646]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "nieuwe-leliestraat-4448-amsterdam",
  name: "Nieuwe Leliestraat 44–48 (Amsterdam)",
  description: "Nieuwe Leliestraat 44–48 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 4 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_08-35-58_00057/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003912?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
