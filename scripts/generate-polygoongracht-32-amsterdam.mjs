// Polygoongracht 32 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012068721",
  origin: [128768.34,485307.54],
  groundHeight: 43.194,
  groundSamplePoints: [[5.679,0.564],[-0.181,5.704]],
  groundNapM: 0.204,
  parts: [
  {
    vertices: [
      [-7.418,-4.57,-0.55],
      [1.154,5.19,-0.55],
      [3.583,7.935,-0.55],
      [7.41,4.581,-0.55],
      [-3.578,-7.941,-0.55],
      [-0.191,-4.081,-0.55],
      [-3.246,0.18,-0.55],
      [-0.191,-4.081,11.462],
      [-0.191,-4.081,5.488],
      [7.41,4.581,11.466],
      [-3.578,-7.941,5.456],
      [3.583,7.935,11.504],
      [1.154,5.19,11.502],
      [-3.246,0.18,5.497],
      [-3.246,0.18,11.5],
      [-2.058,-0.868,5.497],
      [-2.058,-0.868,11.488],
      [-7.418,-4.57,5.458],
    ],
    faces: [
      [1,2,3],
      [5,4,0],
      [5,1,3],
      [6,5,0],
      [1,5,6],
      [3,9,8],
      [8,5,3],
      [7,8,9],
      [5,8,10],
      [10,4,5],
      [12,2,1],
      [2,12,11],
      [2,11,9],
      [9,3,2],
      [13,1,6],
      [13,14,12],
      [1,13,12],
      [16,13,15],
      [13,16,14],
      [10,0,4],
      [0,10,17],
      [17,6,0],
      [6,17,13],
      [7,15,8],
      [15,7,16],
      [12,14,16],
      [9,11,12],
      [16,7,12],
      [9,12,7],
      [17,10,8],
      [15,13,17],
      [17,8,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[7.411,4.585],[3.583,7.939]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.68,0.72],[3.87,5.5,0.65],[6.51,8.15,0.65],[9.16,10.79,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 11.43,
    sill: false,
    ledge: 3.2,
  },
];

await canalBuilding(survey, facades, {
  slug: "polygoongracht-32-amsterdam",
  name: "Polygoongracht 32",
  description: "De gevel aan de waterzijde is circa 5,09 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/02/04/TMX7316010203-001992/pano_0001_000614/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
