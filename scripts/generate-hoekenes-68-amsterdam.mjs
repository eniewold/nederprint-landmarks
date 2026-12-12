// Hoekenes 68 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012092905",
  origin: [115122.75,485269.66],
  groundHeight: 42.575,
  groundSamplePoints: [[-1.952,-5.148],[0.66,-4.304]],
  groundNapM: -0.415,
  parts: [
  {
    vertices: [
      [-4.98,-4.72,-0.55],
      [-5.603,-2.779,-0.55],
      [-4.154,-2.318,-0.55],
      [-4.562,-1.041,-0.55],
      [-4.135,-0.904,-0.55],
      [-4.961,1.627,-0.55],
      [-4.625,1.73,-0.55],
      [4.059,4.647,-0.55],
      [4.906,2.028,-0.55],
      [4.432,1.872,-0.55],
      [5.469,-1.342,-0.55],
      [4.906,2.028,5.539],
      [4.059,4.647,5.541],
      [4.432,1.872,5.542],
      [-4.625,1.73,5.609],
      [-4.961,1.627,5.612],
      [-4.98,-4.72,5.62],
      [5.469,-1.342,5.539],
      [-4.135,-0.904,5.609],
      [-4.562,-1.041,5.612],
      [-4.154,-2.318,5.611],
      [-5.603,-2.779,5.622],
    ],
    faces: [
      [0,1,2],
      [2,3,4],
      [4,5,6],
      [9,7,8],
      [2,10,0],
      [7,9,6],
      [4,10,2],
      [6,9,4],
      [10,4,9],
      [7,12,11],
      [11,8,7],
      [11,9,8],
      [9,11,13],
      [6,14,12],
      [12,7,6],
      [5,15,14],
      [14,6,5],
      [17,0,10],
      [0,17,16],
      [3,19,18],
      [18,4,3],
      [18,5,4],
      [5,18,15],
      [20,3,2],
      [3,20,19],
      [1,21,20],
      [20,2,1],
      [9,13,17],
      [17,10,9],
      [16,1,0],
      [1,16,21],
      [18,19,20],
      [14,15,18],
      [11,12,13],
      [16,17,20],
      [20,21,16],
      [14,13,12],
      [20,17,18],
      [18,13,14],
      [13,18,17],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.971,1.672],[-4.98,-4.708]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.51,0.72],[3.7,4.93,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 5.57,
    sill: false,
    ledge: 3.03,
  },
];

await canalBuilding(survey, facades, {
  slug: "hoekenes-68-amsterdam",
  name: "Hoekenes 68",
  description: "De gevel aan de waterzijde is circa 6,38 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/15/TMX7316010203-001958/pano_0000_000297/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
