// Polygoongracht 4 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012117493",
  origin: [128714.59,485354.75],
  groundHeight: 43.333,
  groundSamplePoints: [[5.687,0.55],[-0.174,5.697]],
  groundNapM: 0.343,
  parts: [
  {
    vertices: [
      [-7.418,-4.576,-0.55],
      [1.146,5.174,-0.55],
      [3.591,7.927,-0.55],
      [7.423,4.566,-0.55],
      [-3.578,-7.948,-0.55],
      [0.478,-3.333,-0.55],
      [-3.421,-0.024,-0.55],
      [0.478,-3.333,11.329],
      [0.478,-3.333,5.353],
      [7.423,4.566,11.319],
      [-3.578,-7.948,5.299],
      [3.591,7.927,11.35],
      [1.146,5.174,11.354],
      [-3.421,-0.024,5.383],
      [-3.421,-0.024,11.361],
      [-7.418,-4.576,5.33],
    ],
    faces: [
      [1,2,3],
      [6,4,0],
      [5,6,1],
      [1,3,5],
      [4,6,5],
      [3,9,8],
      [8,5,3],
      [7,8,9],
      [5,8,10],
      [10,4,5],
      [11,2,1],
      [1,12,11],
      [2,11,9],
      [9,3,2],
      [13,1,6],
      [13,14,12],
      [1,13,12],
      [7,13,8],
      [13,7,14],
      [10,0,4],
      [0,10,15],
      [15,6,0],
      [6,15,13],
      [11,12,9],
      [7,9,12],
      [14,7,12],
      [10,8,13],
      [13,15,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[7.423,4.57],[3.592,7.93]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.64,0.72],[3.83,5.43,0.65],[6.44,8.04,0.65],[9.05,10.65,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 11.29,
    sill: false,
    ledge: 3.16,
  },
];

await canalBuilding(survey, facades, {
  slug: "polygoongracht-4-amsterdam",
  name: "Polygoongracht 4",
  description: "De gevel aan de waterzijde is circa 5,1 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/02/04/TMX7316010203-001992/pano_0001_000607/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
