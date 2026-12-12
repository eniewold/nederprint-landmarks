// Lobo-Braakensiekstraat 40 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012136174",
  origin: [116346.16,485369.15],
  groundHeight: 42.234,
  groundSamplePoints: [[-5.114,0.401],[-5.149,3.14],[-5.079,-2.338],[-6.164,0.388]],
  groundNapM: -0.756,
  parts: [
  {
    vertices: [
      [-3.693,-5.064,-0.55],
      [-3.833,5.893,-0.55],
      [0.018,5.94,-0.55],
      [0.044,3.94,-0.55],
      [4.114,3.997,-0.55],
      [4.229,-4.961,-0.55],
      [0.038,4.351,-0.55],
      [-3.823,5.058,-0.55],
      [0.044,3.94,5.929],
      [0.038,4.351,2.745],
      [0.038,4.351,5.927],
      [4.114,3.997,5.919],
      [-3.693,-5.064,6.002],
      [4.229,-4.961,5.981],
      [0.018,5.94,2.683],
      [-3.833,5.893,2.699],
      [-3.823,5.058,5.932],
      [-3.823,5.058,2.732],
      [-0.179,4.349,2.746],
      [-0.179,4.349,5.927],
    ],
    faces: [
      [3,4,5],
      [3,0,7],
      [7,1,2],
      [0,3,5],
      [7,2,6],
      [6,3,7],
      [9,10,8],
      [3,6,9],
      [9,8,3],
      [3,8,11],
      [11,4,3],
      [13,0,5],
      [0,13,12],
      [1,15,14],
      [14,2,1],
      [17,7,0],
      [17,12,16],
      [12,17,0],
      [4,11,5],
      [13,5,11],
      [15,1,7],
      [7,17,15],
      [18,19,10],
      [10,9,18],
      [2,14,6],
      [9,6,14],
      [17,16,18],
      [19,18,16],
      [8,10,19],
      [13,11,8],
      [16,12,8],
      [8,19,16],
      [13,8,12],
      [14,15,17],
      [18,9,14],
      [14,17,18],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.834,5.897],[-3.694,-5.06]],
    margin: 0.24,
    bays: 4,
    entrance: 2,
    storeys: [[0.53,2.67,0.72],[3.86,5.26,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 5.9,
    sill: false,
    ledge: 3.19,
  },
];

await canalBuilding(survey, facades, {
  slug: "lobo-braakensiekstraat-40-amsterdam",
  name: "Lobo-Braakensiekstraat 40",
  description: "De gevel aan de waterzijde is circa 10,96 m breed met een uitstekende daklijst. Het model heeft 4 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241104_1213_Track15_Sphere_00002/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
