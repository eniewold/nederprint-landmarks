// Maarten Jansz. Kosterstraat 9 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182391",
  origin: [121924.88,485959.74],
  groundHeight: 43.335,
  groundSamplePoints: [[1.091,-3.661],[-0.108,-4.036],[2.289,-3.286],[1.404,-4.663]],
  groundNapM: 0.345,
  parts: [
  {
    vertices: [
      [-3.066,1.622,-0.55],
      [1.725,3.115,-0.55],
      [3.041,-1.562,-0.55],
      [3.084,-1.621,-0.55],
      [-1.71,-3.12,-0.55],
      [-2.551,-0.176,-0.55],
      [2.241,1.281,-0.55],
      [2.44,0.572,-0.55],
      [-2.317,-0.997,-0.55],
      [-3.066,1.622,9.557],
      [-2.551,-0.176,9.434],
      [-1.71,-3.12,7.224],
      [3.084,-1.621,7.095],
      [3.041,-1.562,7.203],
      [1.725,3.115,9.72],
      [-2.317,-0.997,10.654],
      [2.241,1.281,9.594],
      [2.44,0.572,10.647],
    ],
    faces: [
      [6,0,1],
      [5,6,7],
      [2,3,4],
      [7,8,5],
      [0,6,5],
      [8,2,4],
      [2,8,7],
      [10,0,5],
      [0,10,9],
      [12,4,3],
      [4,12,11],
      [2,13,12],
      [12,3,2],
      [0,9,1],
      [14,1,9],
      [10,5,8],
      [8,15,10],
      [1,14,16],
      [16,6,1],
      [11,8,4],
      [8,11,15],
      [6,16,7],
      [17,7,16],
      [7,17,13],
      [13,2,7],
      [14,9,16],
      [10,16,9],
      [17,15,11],
      [11,12,13],
      [13,17,11],
      [16,10,15],
      [15,17,16],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.709,-3.122],[3.085,-1.623]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,4.25,0.546],[5.33,7.26,0.546]],
    depth: 0.41,
    arch: 0.35,
    crown: 7.9,
    sill: true,
    ledge: 4.77,
  },
  {
    line: [[1.725,3.113],[-3.065,1.621]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.4,0.546],[4.48,6.24,0.546],[7.14,8.89,0.546]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "maarten-jansz-kosterstraat-9-amsterdam",
  name: "Maarten Jansz. Kosterstraat 9 (Amsterdam)",
  description: "Maarten Jansz. Kosterstraat 9 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_07-34-51_00120/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004233?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
