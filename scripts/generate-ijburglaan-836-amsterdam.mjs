// IJburglaan 836 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012097141",
  origin: [128255.84,485328.71],
  groundHeight: 45.443,
  groundSamplePoints: [[-4.6,-5.257],[-3.58,-6.149],[-5.621,-4.366],[-5.291,-6.048]],
  groundNapM: 2.453,
  parts: [
  {
    vertices: [
      [1.709,6.012,-0.55],
      [5.744,2.473,-0.55],
      [-1.67,-6.027,-0.55],
      [-5.754,-2.462,-0.55],
      [1.355,-2.558,-0.55],
      [-4.758,-3.331,-0.55],
      [-3.092,0.561,-0.55],
      [1.355,-2.558,12.226],
      [1.355,-2.558,6.375],
      [5.744,2.473,12.278],
      [-2.422,0.091,12.232],
      [-2.422,0.091,9.342],
      [-2.422,0.091,6.291],
      [-4.758,-3.331,9.312],
      [-4.758,-3.331,6.332],
      [1.709,6.012,12.289],
      [-3.092,0.561,9.298],
      [-5.754,-2.462,9.243],
      [-1.67,-6.027,6.41],
      [-3.092,0.561,12.233],
    ],
    faces: [
      [4,2,5],
      [5,3,6],
      [4,0,1],
      [6,4,5],
      [0,4,6],
      [1,9,8],
      [8,4,1],
      [7,8,9],
      [11,12,8],
      [11,7,10],
      [7,11,8],
      [12,11,14],
      [13,14,11],
      [0,15,9],
      [9,1,0],
      [17,6,3],
      [6,17,16],
      [4,8,2],
      [18,2,8],
      [14,5,2],
      [2,18,14],
      [14,3,5],
      [14,13,17],
      [3,14,17],
      [16,0,6],
      [16,19,15],
      [0,16,15],
      [19,16,11],
      [11,10,19],
      [8,12,14],
      [14,18,8],
      [9,15,10],
      [10,7,9],
      [19,10,15],
      [17,13,11],
      [11,16,17],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.754,-2.458],[-1.671,-6.023]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.89,0.72],[4.08,5.7,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 6.34,
    sill: false,
    ledge: 3.41,
  },
];

await canalBuilding(survey, facades, {
  slug: "ijburglaan-836-amsterdam",
  name: "IJburglaan 836",
  description: "De gevel aan de waterzijde is circa 5,42 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/02/04/TMX7316010203-001992/pano_0001_000485/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
