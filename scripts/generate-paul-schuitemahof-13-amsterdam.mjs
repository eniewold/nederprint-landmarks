// Paul Schuitemahof 13 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012067303",
  origin: [128379.8,485652.63],
  groundHeight: 43.181,
  groundSamplePoints: [[-1.579,4.994],[-2.365,5.69]],
  groundNapM: 0.191,
  parts: [
  {
    vertices: [
      [5.946,1.984,-0.55],
      [-1.225,-6.129,-0.55],
      [-5.943,-1.987,-0.55],
      [1.226,6.125,-0.55],
      [-3.395,0.897,-0.55],
      [1.251,-3.329,-0.55],
      [1.226,6.125,13.061],
      [-3.395,0.897,10.183],
      [-3.395,0.897,13.066],
      [-0.513,0.197,10.183],
      [-0.513,0.197,13.107],
      [-5.943,-1.987,10.229],
      [-1.225,-6.129,10.268],
      [5.946,1.984,13.162],
      [-0.379,-1.006,13.122],
      [-0.379,-1.006,10.198],
      [1.251,-3.329,10.224],
      [1.251,-3.329,13.167],
    ],
    faces: [
      [5,2,4],
      [4,3,0],
      [2,5,1],
      [5,4,0],
      [7,3,4],
      [7,8,6],
      [3,7,6],
      [8,7,9],
      [9,10,8],
      [11,2,1],
      [1,12,11],
      [3,6,0],
      [13,0,6],
      [14,15,16],
      [16,17,14],
      [0,13,16],
      [16,5,0],
      [17,16,13],
      [7,4,2],
      [2,11,7],
      [10,9,15],
      [15,14,10],
      [5,16,1],
      [12,1,16],
      [6,8,10],
      [17,13,14],
      [10,14,13],
      [6,10,13],
      [7,11,15],
      [15,9,7],
      [12,16,15],
      [12,15,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.946,1.987],[1.225,6.128]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.08,0.72],[4.27,6.3,0.65],[7.31,9.35,0.65],[10.36,12.4,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 13.04,
    sill: false,
    ledge: 3.6,
  },
];

await canalBuilding(survey, facades, {
  slug: "paul-schuitemahof-13-amsterdam",
  name: "Paul Schuitemahof 13",
  description: "De gevel aan de waterzijde is circa 6,28 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/02/04/TMX7316010203-001992/pano_0001_000562/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
