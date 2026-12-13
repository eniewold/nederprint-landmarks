// Begijnhof 34 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175498",
  origin: [121115.79,486917.92],
  groundHeight: 43.052,
  groundSamplePoints: [[1.299,-4.285],[-1.585,-5.425],[4.183,-3.145],[1.685,-5.261]],
  groundNapM: 0.062,
  parts: [
  {
    vertices: [
      [4.221,5.27,-0.55],
      [6.486,-0.646,-0.55],
      [6.538,-0.772,-0.55],
      [-4.967,-5.319,-0.55],
      [-6.05,0.944,-0.55],
      [5.384,2.28,-0.55],
      [-5.52,-2.124,-0.55],
      [4.221,5.27,8.065],
      [-6.05,0.944,8.002],
      [5.384,2.28,13.606],
      [-5.52,-2.124,13.24],
      [-4.967,-5.319,7.887],
      [6.538,-0.772,8.117],
      [6.486,-0.646,8.347],
    ],
    faces: [
      [4,0,5],
      [1,2,3],
      [5,6,4],
      [6,5,1],
      [6,1,3],
      [4,8,0],
      [7,0,8],
      [0,7,5],
      [9,5,7],
      [11,6,3],
      [6,11,10],
      [8,4,6],
      [6,10,8],
      [11,3,2],
      [2,12,11],
      [1,13,12],
      [12,2,1],
      [5,9,13],
      [13,1,5],
      [7,8,10],
      [10,9,7],
      [11,9,10],
      [13,11,12],
      [9,11,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.965,-5.309],[6.57,-0.75]],
    margin: 0.44,
    bays: 6,
    entrance: 0,
    storeys: [[0.53,4.69,0.511],[5.77,8.15,0.511]],
    depth: 0.41,
    arch: 0.35,
    crown: 8.79,
    sill: true,
    ledge: 5.21,
  },
  {
    line: [[6.57,-0.75],[4.224,5.28]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.16,0.664],[4.24,5.83,0.58],[6.73,8.32,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-6.048,0.954],[-4.965,-5.309]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.19,0.657],[4.27,5.88,0.58],[6.78,8.39,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "begijnhof-34-amsterdam",
  name: "Begijnhof 34 (Amsterdam)",
  description: "Begijnhof 34 in Amsterdam. 3 uitgewerkte gevels. De eerste gevel heeft 6 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002499?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
