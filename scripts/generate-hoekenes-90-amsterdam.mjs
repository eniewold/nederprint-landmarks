// Hoekenes 90 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012116610",
  origin: [115154.23,485171.7],
  groundHeight: 42.554,
  groundSamplePoints: [[6.677,1.005],[7.676,1.328]],
  groundNapM: -0.436,
  parts: [
  {
    vertices: [
      [5.182,1.225,-0.55],
      [6.018,-1.362,-0.55],
      [-3.022,-4.323,-0.55],
      [-3.895,-1.645,-0.55],
      [-4.341,-1.791,-0.55],
      [-4.745,-0.514,-0.55],
      [-6.194,-0.975,-0.55],
      [-6.802,0.893,-0.55],
      [3.666,4.285,-0.55],
      [4.709,1.072,-0.55],
      [3.666,4.285,5.523],
      [-6.802,0.893,5.54],
      [-6.194,-0.975,5.543],
      [-4.745,-0.514,5.54],
      [-4.341,-1.791,5.542],
      [-3.895,-1.645,5.542],
      [-3.022,-4.323,5.546],
      [6.018,-1.362,5.531],
      [5.182,1.225,5.527],
      [4.709,1.072,5.528],
    ],
    faces: [
      [9,1,2],
      [3,4,5],
      [5,6,7],
      [3,8,9],
      [1,9,0],
      [8,5,7],
      [9,2,3],
      [8,3,5],
      [7,11,10],
      [10,8,7],
      [11,7,6],
      [6,12,11],
      [13,6,5],
      [6,13,12],
      [13,5,4],
      [4,14,13],
      [14,4,3],
      [3,15,14],
      [15,3,2],
      [2,16,15],
      [0,18,1],
      [17,1,18],
      [9,19,18],
      [18,0,9],
      [8,10,9],
      [19,9,10],
      [17,2,1],
      [2,17,16],
      [13,14,15],
      [11,12,13],
      [19,10,15],
      [17,18,19],
      [15,16,19],
      [11,13,10],
      [17,19,16],
      [13,15,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.912,1.48],[-3.033,-4.272]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.47,0.72],[3.66,4.86,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 5.5,
    sill: false,
    ledge: 2.99,
    step: 0.83,
  },
];

await canalBuilding(survey, facades, {
  slug: "hoekenes-90-amsterdam",
  name: "Hoekenes 90",
  description: "De gevel aan de waterzijde is circa 6,05 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/15/TMX7316010203-001958/pano_0000_000287/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
