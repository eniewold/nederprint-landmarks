// De Rijpgracht 19 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012065855",
  origin: [119222.09,487827.07],
  groundHeight: 43.663,
  groundSamplePoints: [[-1.429,6.478],[-2.936,6.147],[0.079,6.81],[-1.654,7.504]],
  groundNapM: 0.673,
  parts: [
  {
    vertices: [
      [-4.154,4.49,-0.55],
      [1.876,5.814,-0.55],
      [4.143,-4.501,-0.55],
      [-1.886,-5.827,-0.55],
      [2.486,3.039,-0.55],
      [3.535,-1.732,-0.55],
      [-2.434,-3.335,-0.55],
      [-3.55,1.742,-0.55],
      [1.876,5.814,12.999],
      [-4.154,4.49,12.997],
      [-3.55,1.742,16.519],
      [2.486,3.039,16.557],
      [3.535,-1.732,13.771],
      [3.535,-1.732,12.348],
      [-1.886,-5.827,12.116],
      [4.143,-4.501,12.306],
      [-2.434,-3.335,12.154],
      [-2.434,-3.335,13.554],
      [1.501,-1.523,12.298],
      [1.501,-1.523,14.12],
      [2.334,-1.333,14.131],
      [2.334,-1.333,12.325],
    ],
    faces: [
      [7,1,4],
      [6,5,2],
      [2,3,6],
      [1,7,0],
      [7,4,5],
      [5,6,7],
      [0,9,1],
      [8,1,9],
      [9,0,7],
      [7,10,9],
      [1,8,4],
      [11,4,8],
      [4,11,13],
      [13,5,4],
      [12,13,11],
      [14,3,2],
      [2,15,14],
      [16,7,6],
      [16,17,10],
      [7,16,10],
      [17,16,18],
      [18,19,17],
      [12,21,13],
      [21,12,20],
      [14,6,3],
      [6,14,16],
      [19,18,21],
      [21,20,19],
      [5,13,15],
      [15,2,5],
      [8,9,10],
      [10,11,8],
      [10,17,19],
      [12,11,20],
      [10,19,11],
      [20,11,19],
      [16,14,18],
      [21,18,13],
      [15,13,18],
      [14,15,18],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.876,5.823],[-4.154,4.497]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.43,3.13,0.72],[4.13,6.31,0.65],[7.32,9.5,0.65],[10.51,12.69,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 13.61,
    sill: false,
    ledge: 3.74,
  },
];

await canalBuilding(survey, facades, {
  slug: "de-rijpgracht-19-amsterdam",
  name: "De Rijpgracht 19",
  description: "De gevel aan de waterzijde is circa 6,17 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_09_26_07_41_39_00754/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
