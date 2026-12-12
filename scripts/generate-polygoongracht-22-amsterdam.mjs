// Polygoongracht 22 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012083544",
  origin: [128749.14,485324.41],
  groundHeight: 43.254,
  groundSamplePoints: [[5.691,0.547],[-0.18,5.701]],
  groundNapM: 0.264,
  parts: [
  {
    vertices: [
      [3.582,7.935,-0.55],
      [7.428,4.564,-0.55],
      [-3.575,-7.952,-0.55],
      [-7.414,-4.582,-0.55],
      [-0.061,-3.955,-0.55],
      [-3.793,-0.459,-0.55],
      [7.428,4.564,11.34],
      [3.582,7.935,11.347],
      [-3.793,-0.459,5.446],
      [-3.793,-0.459,11.365],
      [-7.414,-4.582,5.408],
      [-3.575,-7.952,5.385],
      [-0.061,-3.955,5.421],
      [-0.061,-3.955,11.359],
    ],
    faces: [
      [5,1,4],
      [4,2,3],
      [1,5,0],
      [5,4,3],
      [0,7,6],
      [6,1,0],
      [8,0,5],
      [8,9,7],
      [0,8,7],
      [10,5,3],
      [5,10,8],
      [11,3,2],
      [3,11,10],
      [4,12,11],
      [11,2,4],
      [13,8,12],
      [8,13,9],
      [1,6,12],
      [12,4,1],
      [13,12,6],
      [10,11,12],
      [12,8,10],
      [7,9,6],
      [13,6,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[7.428,4.567],[3.583,7.939]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.64,0.72],[3.83,5.44,0.65],[6.45,8.05,0.65],[9.06,10.66,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 11.3,
    sill: false,
    ledge: 3.16,
  },
];

await canalBuilding(survey, facades, {
  slug: "polygoongracht-22-amsterdam",
  name: "Polygoongracht 22",
  description: "De gevel aan de waterzijde is circa 5,11 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/02/04/TMX7316010203-001992/pano_0001_000612/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
