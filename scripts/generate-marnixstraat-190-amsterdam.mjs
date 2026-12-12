// Marnixstraat 190 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012170806",
  origin: [120168.2,487207.95],
  groundHeight: 44.341,
  groundSamplePoints: [[7.946,3.007],[7.444,4.185],[8.447,1.829],[8.912,3.418]],
  groundNapM: 1.351,
  parts: [
  {
    vertices: [
      [-8.689,-0.801,-0.55],
      [5.703,4.821,-0.55],
      [7.707,0.109,-0.55],
      [-3.678,-4.365,-0.55],
      [-4.547,-2.322,-0.55],
      [-7.511,-3.581,-0.55],
      [-7.591,-3.393,-0.55],
      [-7.719,-3.03,-0.55],
      [-5.68,0.374,-0.55],
      [-4.634,-2.359,-0.55],
      [-5.68,0.374,14.138],
      [-8.689,-0.801,14.181],
      [5.703,4.821,17.422],
      [-5.68,0.374,17.177],
      [-7.719,-3.03,14.156],
      [-7.591,-3.393,14.153],
      [-4.547,-2.322,17.178],
      [-3.678,-4.365,17.18],
      [7.707,0.109,17.425],
      [-4.634,-2.359,14.11],
      [-4.634,-2.359,17.177],
      [-7.511,-3.581,14.151],
    ],
    faces: [
      [7,0,8],
      [4,1,2],
      [2,3,4],
      [6,9,5],
      [9,6,7],
      [1,4,8],
      [8,9,7],
      [9,8,4],
      [0,11,10],
      [10,8,0],
      [10,13,12],
      [1,8,10],
      [10,12,1],
      [15,7,6],
      [7,15,14],
      [16,4,3],
      [3,17,16],
      [17,3,2],
      [2,18,17],
      [20,10,19],
      [10,20,13],
      [19,9,4],
      [19,16,20],
      [16,19,4],
      [1,12,2],
      [18,2,12],
      [19,5,9],
      [5,19,21],
      [14,0,7],
      [0,14,11],
      [21,6,5],
      [6,21,15],
      [16,17,18],
      [13,20,16],
      [18,12,16],
      [13,16,12],
      [10,11,14],
      [21,19,15],
      [14,15,19],
      [10,14,19],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[7.706,0.123],[5.701,4.834]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.84,0.72],[4.92,7.2,0.58],[8.1,10.38,0.58],[11.28,13.56,0.58],[14.46,16.74,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 17.38,
    sill: true,
    ledge: 4.36,
  },
];

await canalBuilding(survey, facades, {
  slug: "marnixstraat-190-amsterdam",
  name: "Marnixstraat 190",
  description: "De gevel aan de waterzijde is circa 5,12 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241216_0911_Track02_Sphere_00118/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
