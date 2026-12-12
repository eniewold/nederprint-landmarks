// Stettineiland 100 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012249600",
  origin: [120540.24,489776.41],
  groundHeight: 42.679,
  groundSamplePoints: [[5.359,-6.406],[4.439,-7.176],[6.28,-5.637]],
  groundNapM: -0.311,
  parts: [
  {
    vertices: [
      [5.66,-3.024,-0.55],
      [1.978,-6.101,-0.55],
      [-5.655,3.02,-0.55],
      [-1.975,6.1,-0.55],
      [-0.721,4.601,-0.55],
      [-4.225,1.312,-0.55],
      [2.819,0.371,-0.55],
      [-0.869,-2.698,-0.55],
      [-1.975,6.1,8.06],
      [-5.655,3.02,8.076],
      [-0.869,-2.698,14.874],
      [1.978,-6.101,10.857],
      [-0.721,4.601,8.007],
      [2.819,0.371,14.896],
      [-0.721,4.601,10.005],
      [5.66,-3.024,10.889],
      [-1.594,3.245,7.999],
      [-1.594,3.245,10.427],
      [-4.225,1.312,8.016],
      [-4.225,1.312,10.237],
    ],
    faces: [
      [6,0,1],
      [4,2,3],
      [7,6,1],
      [2,4,5],
      [5,6,7],
      [6,5,4],
      [2,9,8],
      [8,3,2],
      [11,7,1],
      [7,11,10],
      [3,8,12],
      [12,4,3],
      [12,14,13],
      [6,4,12],
      [12,13,6],
      [11,1,0],
      [0,15,11],
      [14,12,16],
      [16,17,14],
      [18,2,5],
      [2,18,9],
      [18,19,16],
      [17,16,19],
      [18,5,7],
      [18,10,19],
      [10,18,7],
      [6,13,15],
      [15,0,6],
      [8,9,16],
      [16,12,8],
      [18,16,9],
      [13,14,17],
      [19,10,17],
      [13,17,10],
      [10,11,13],
      [15,13,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.979,-6.105],[5.66,-3.026]],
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
  slug: "stettineiland-100-amsterdam",
  name: "Stettineiland 100",
  description: "De gevel aan de waterzijde is circa 4,8 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_09_29_07_20_07_00986/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
