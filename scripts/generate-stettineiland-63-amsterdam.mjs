// Stettineiland 63 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012247618",
  origin: [120454.29,489733.03],
  groundHeight: 42.742,
  groundSamplePoints: [[-5.479,-0.928],[-2.885,-2.403]],
  groundNapM: -0.248,
  parts: [
  {
    vertices: [
      [-5.421,2.758,-0.55],
      [-1.726,5.834,-0.55],
      [5.41,-2.742,-0.55],
      [1.727,-5.83,-0.55],
      [0.0,-3.757,-0.55],
      [3.794,-0.798,-0.55],
      [-2.908,-0.263,-0.55],
      [0.79,2.811,-0.55],
      [-1.726,5.834,9.982],
      [-5.421,2.758,9.979],
      [-2.908,-0.263,13.57],
      [0.79,2.811,13.575],
      [3.794,-0.798,9.418],
      [3.794,-0.798,7.866],
      [0.0,-3.757,7.859],
      [1.727,-5.83,7.917],
      [5.41,-2.742,7.921],
      [0.0,-3.757,9.546],
      [1.764,-1.215,7.843],
      [1.764,-1.215,10.281],
    ],
    faces: [
      [5,2,3],
      [7,6,1],
      [6,0,1],
      [4,5,3],
      [6,7,4],
      [5,4,7],
      [0,9,1],
      [8,1,9],
      [9,0,6],
      [6,10,9],
      [1,8,7],
      [11,7,8],
      [7,11,13],
      [13,5,7],
      [12,13,11],
      [14,4,3],
      [3,15,14],
      [15,3,2],
      [2,16,15],
      [14,6,4],
      [14,17,10],
      [6,14,10],
      [18,19,17],
      [17,14,18],
      [12,18,13],
      [18,12,19],
      [5,13,2],
      [16,2,13],
      [9,10,8],
      [11,8,10],
      [10,17,19],
      [12,11,19],
      [10,19,11],
      [14,15,18],
      [13,18,16],
      [15,16,18],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.726,5.83],[-5.421,2.754]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.26,0.72],[4.45,6.61,0.65],[7.62,9.79,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 10.43,
    sill: false,
    ledge: 3.78,
  },
];

await canalBuilding(survey, facades, {
  slug: "stettineiland-63-amsterdam",
  name: "Stettineiland 63",
  description: "De gevel aan de waterzijde is circa 4,81 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2019/04/16/TMX7316010203-001129/pano_0001_001109/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
