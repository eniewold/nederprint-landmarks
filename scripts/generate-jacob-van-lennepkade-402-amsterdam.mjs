// Jacob van Lennepkade 402 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012160497",
  origin: [119042.56,486175.03],
  groundHeight: 43.905,
  groundSamplePoints: [[2.71,-6.843],[1.718,-7.224],[3.702,-6.461],[3.087,-7.823]],
  groundNapM: 0.915,
  parts: [
  {
    vertices: [
      [0.243,-6.352,-0.55],
      [-4.363,5.649,-0.55],
      [-2.377,6.411,-0.55],
      [-1.733,4.732,-0.55],
      [0.249,5.493,-0.55],
      [4.21,-4.829,-0.55],
      [-3.82,4.235,-0.55],
      [-1.733,4.732,15.206],
      [-1.733,4.732,12.597],
      [-3.82,4.235,12.514],
      [-3.82,4.235,15.182],
      [-2.377,6.411,12.479],
      [-4.363,5.649,12.415],
      [0.243,-6.352,15.51],
      [4.21,-4.829,15.542],
      [0.249,5.493,15.222],
    ],
    faces: [
      [2,6,1],
      [6,2,3],
      [3,4,5],
      [3,0,6],
      [0,3,5],
      [9,10,8],
      [7,8,10],
      [2,11,3],
      [8,3,11],
      [1,12,2],
      [11,2,12],
      [12,1,6],
      [6,9,12],
      [13,0,5],
      [5,14,13],
      [4,15,5],
      [14,5,15],
      [8,7,15],
      [4,3,8],
      [8,15,4],
      [9,6,0],
      [9,13,10],
      [13,9,0],
      [8,11,9],
      [12,9,11],
      [14,15,7],
      [10,13,7],
      [14,7,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.242,-6.345],[4.209,-4.82]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.41,2.81,0.72],[4.15,6.07,0.65],[7.33,9.25,0.65],[10.26,12.18,0.65],[13.19,15.11,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 15.47,
    sill: false,
    ledge: 3.45,
  },
];

await canalBuilding(survey, facades, {
  slug: "jacob-van-lennepkade-402-amsterdam",
  name: "Jacob van Lennepkade 402",
  description: "De gevel aan de waterzijde is circa 4,25 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-31_07-49-05_01548/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
