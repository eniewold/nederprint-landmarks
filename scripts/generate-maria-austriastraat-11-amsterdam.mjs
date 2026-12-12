// Maria Austriastraat 11 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012163040",
  origin: [128151.88,485648.65],
  groundHeight: 43.785,
  groundSamplePoints: [[6.956,6.023],[-5.072,-7.688]],
  groundNapM: 0.795,
  parts: [
  {
    vertices: [
      [-3.239,-7.503,-0.55],
      [-7.006,-4.196,-0.55],
      [3.244,7.496,-0.55],
      [7.004,4.178,-0.55],
      [-1.246,-5.231,-0.55],
      [-6.373,-3.473,-0.55],
      [-1.885,-3.734,11.777],
      [-1.885,-3.734,8.854],
      [-1.246,-5.231,8.906],
      [-1.246,-5.231,11.805],
      [-3.239,-7.503,9.083],
      [-6.373,-3.473,8.988],
      [-7.006,-4.196,9.044],
      [3.244,7.496,11.781],
      [-6.373,-3.473,11.678],
      [-3.623,-2.355,11.727],
      [-3.623,-2.355,8.843],
      [7.004,4.178,11.893],
    ],
    faces: [
      [5,4,0],
      [0,1,5],
      [4,2,3],
      [2,4,5],
      [6,7,8],
      [8,9,6],
      [4,8,0],
      [10,0,8],
      [11,5,1],
      [1,12,11],
      [11,2,5],
      [11,14,13],
      [2,11,13],
      [15,16,7],
      [7,6,15],
      [2,13,3],
      [17,3,13],
      [12,1,0],
      [0,10,12],
      [3,17,8],
      [8,4,3],
      [9,8,17],
      [15,11,16],
      [11,15,14],
      [17,13,6],
      [6,9,17],
      [14,15,13],
      [15,6,13],
      [8,7,10],
      [12,10,11],
      [16,11,7],
      [7,11,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.239,-7.5],[7.003,4.181]],
    margin: 0.24,
    bays: 10,
    entrance: 5,
    storeys: [[0.53,2.79,0.72],[3.98,5.66,0.65],[6.67,8.36,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 9.0,
    sill: false,
    ledge: 3.31,
  },
];

await canalBuilding(survey, facades, {
  slug: "maria-austriastraat-11-amsterdam",
  name: "Maria Austriastraat 11",
  description: "De gevel aan de waterzijde is circa 15,54 m breed met een uitstekende daklijst. Het model heeft 10 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/02/04/TMX7316010203-001992/pano_0001_000531/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
