// Hoekenes 74 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012092693",
  origin: [115130.79,485245.62],
  groundHeight: 42.331,
  groundSamplePoints: [[5.421,2.284],[6.421,2.605],[5.163,3.088],[6.162,3.409]],
  groundNapM: -0.659,
  parts: [
  {
    vertices: [
      [5.378,-1.253,-0.55],
      [5.464,-1.458,-0.55],
      [-3.332,-4.252,-0.55],
      [-4.216,-1.644,-0.55],
      [-4.64,-1.782,-0.55],
      [-5.655,1.372,-0.55],
      [3.36,4.269,-0.55],
      [4.394,1.054,-0.55],
      [4.868,1.206,-0.55],
      [5.631,-1.174,-0.55],
      [-4.216,-1.644,5.766],
      [3.36,4.269,5.764],
      [-5.655,1.372,5.774],
      [-4.64,-1.782,5.767],
      [4.394,1.054,5.756],
      [4.868,1.206,5.756],
      [-3.332,-4.252,5.76],
      [5.464,-1.458,5.75],
      [5.378,-1.253,5.751],
      [5.631,-1.174,5.75],
    ],
    faces: [
      [0,1,2],
      [3,4,5],
      [3,6,7],
      [0,8,9],
      [7,2,3],
      [6,3,5],
      [8,0,7],
      [2,7,0],
      [5,12,11],
      [11,6,5],
      [13,5,4],
      [5,13,12],
      [10,4,3],
      [4,10,13],
      [6,11,14],
      [14,7,6],
      [7,14,15],
      [15,8,7],
      [16,3,2],
      [3,16,10],
      [0,18,17],
      [17,1,0],
      [17,2,1],
      [2,17,16],
      [19,0,9],
      [0,19,18],
      [8,15,19],
      [19,9,8],
      [16,17,18],
      [12,13,10],
      [14,11,10],
      [19,15,18],
      [10,16,14],
      [12,10,11],
      [14,18,15],
      [18,14,16],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.269,1.472],[-3.344,-4.202]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.59,0.72],[3.78,5.08,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 5.72,
    sill: false,
    ledge: 3.11,
    step: 0.83,
  },
];

await canalBuilding(survey, facades, {
  slug: "hoekenes-74-amsterdam",
  name: "Hoekenes 74",
  description: "De gevel aan de waterzijde is circa 5,99 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/15/TMX7316010203-001958/pano_0000_000294/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
