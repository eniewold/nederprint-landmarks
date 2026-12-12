// Polygoongracht 30 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012101436",
  origin: [128764.5,485310.92],
  groundHeight: 43.217,
  groundSamplePoints: [[5.687,0.541],[-0.174,5.697]],
  groundNapM: 0.227,
  parts: [
  {
    vertices: [
      [-7.417,-4.578,-0.55],
      [1.155,5.181,-0.55],
      [3.591,7.927,-0.55],
      [7.423,4.555,-0.55],
      [4.994,1.81,-0.55],
      [-3.578,-7.95,-0.55],
      [-3.261,0.155,-0.55],
      [0.571,-3.226,-0.55],
      [7.423,4.555,11.404],
      [3.591,7.927,11.379],
      [4.994,1.81,11.406],
      [-3.578,-7.95,5.489],
      [0.571,-3.226,5.465],
      [1.155,5.181,11.382],
      [0.571,-3.226,11.41],
      [-7.417,-4.578,5.491],
      [-3.261,0.155,5.467],
      [-3.261,0.155,11.386],
    ],
    faces: [
      [4,6,1],
      [4,2,3],
      [0,7,5],
      [7,0,6],
      [2,4,1],
      [6,4,7],
      [2,9,3],
      [8,3,9],
      [3,8,4],
      [10,4,8],
      [7,12,5],
      [11,5,12],
      [9,2,1],
      [1,13,9],
      [4,10,12],
      [12,7,4],
      [14,12,10],
      [11,0,5],
      [0,11,15],
      [16,1,6],
      [16,17,13],
      [1,16,13],
      [16,6,0],
      [0,15,16],
      [17,16,12],
      [12,14,17],
      [9,13,10],
      [10,8,9],
      [17,14,10],
      [17,10,13],
      [15,11,12],
      [12,16,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[7.423,4.559],[3.592,7.931]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.65,0.72],[3.84,5.46,0.65],[6.47,8.08,0.65],[9.09,10.7,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 11.34,
    sill: false,
    ledge: 3.17,
  },
];

await canalBuilding(survey, facades, {
  slug: "polygoongracht-30-amsterdam",
  name: "Polygoongracht 30",
  description: "De gevel aan de waterzijde is circa 5,1 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/02/04/TMX7316010203-001992/pano_0001_000614/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
