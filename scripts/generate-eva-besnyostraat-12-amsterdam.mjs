// Eva Besnyöstraat 12 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012079388",
  origin: [128780.35,485049.98],
  groundHeight: 44.722,
  groundSamplePoints: [[4.268,4.852],[5.225,4.011],[3.31,5.694],[4.961,5.641]],
  groundNapM: 1.732,
  parts: [
  {
    vertices: [
      [1.461,5.518,-0.55],
      [5.291,2.152,-0.55],
      [-1.452,-5.525,-0.55],
      [-5.285,-2.162,-0.55],
      [-3.283,0.118,-0.55],
      [0.718,-3.055,-0.55],
      [1.461,5.518,9.073],
      [-3.283,0.118,6.09],
      [-3.283,0.118,9.02],
      [0.718,-3.055,6.146],
      [0.718,-3.055,9.013],
      [-5.285,-2.162,6.219],
      [5.291,2.152,9.065],
      [-1.452,-5.525,6.286],
    ],
    faces: [
      [5,0,1],
      [4,5,2],
      [2,3,4],
      [0,5,4],
      [7,0,4],
      [7,8,6],
      [0,7,6],
      [8,7,9],
      [9,10,8],
      [7,4,3],
      [3,11,7],
      [0,6,12],
      [12,1,0],
      [1,12,9],
      [9,5,1],
      [10,9,12],
      [11,3,2],
      [2,13,11],
      [5,9,2],
      [13,2,9],
      [6,8,10],
      [10,12,6],
      [7,11,13],
      [13,9,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.292,2.155],[1.461,5.521]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.81,3.07,0.72],[4.26,5.96,0.65],[6.97,8.66,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 9.02,
    sill: false,
    ledge: 3.31,
  },
];

await canalBuilding(survey, facades, {
  slug: "eva-besnyostraat-12-amsterdam",
  name: "Eva Besnyöstraat 12",
  description: "De gevel aan de waterzijde is circa 5,1 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-25_13-46-33_00011/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
