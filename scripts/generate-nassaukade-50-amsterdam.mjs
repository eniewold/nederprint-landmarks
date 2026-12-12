// Nassaukade 50 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012202804",
  origin: [120421.16,488335.14],
  groundHeight: 44.684,
  groundSamplePoints: [[2.313,-3.363],[-3.12,-1.69]],
  groundNapM: 1.694,
  parts: [
  {
    vertices: [
      [-2.912,1.089,-0.55],
      [-2.625,1.804,-0.55],
      [0.408,3.136,-0.55],
      [1.127,2.863,-0.55],
      [2.924,-1.045,-0.55],
      [2.624,-1.734,-0.55],
      [-0.875,-3.34,-0.55],
      [-0.879,2.571,-0.55],
      [1.327,-2.329,-0.55],
      [-0.875,-3.34,5.652],
      [1.327,-2.329,6.442],
      [-2.912,1.089,5.647],
      [0.408,3.136,5.843],
      [-0.879,2.571,6.45],
      [1.127,2.863,5.607],
      [2.624,-1.734,5.825],
      [2.924,-1.045,5.586],
      [-2.625,1.804,5.829],
    ],
    faces: [
      [7,2,3],
      [8,4,5],
      [8,6,0],
      [0,1,7],
      [8,3,4],
      [7,8,0],
      [3,8,7],
      [9,6,8],
      [8,10,9],
      [11,0,6],
      [6,9,11],
      [7,13,12],
      [12,2,7],
      [2,12,14],
      [14,3,2],
      [4,16,5],
      [15,5,16],
      [15,8,5],
      [8,15,10],
      [1,17,7],
      [13,7,17],
      [11,1,0],
      [1,11,17],
      [3,14,16],
      [16,4,3],
      [14,12,13],
      [15,16,10],
      [13,10,14],
      [16,14,10],
      [11,9,10],
      [13,17,11],
      [11,10,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.875,-3.341],[2.624,-1.734]],
    margin: 0.24,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.67,0.72],[3.86,5.25,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 5.89,
    sill: false,
    ledge: 3.19,
  },
  {
    line: [[0.408,3.135],[-2.624,1.804]],
    margin: 0.26,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.74,0.65],[3.93,5.39,0.65]],
    depth: 0.26,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "nassaukade-50-amsterdam",
  name: "Nassaukade 50",
  description: "De gevel aan de waterzijde is circa 3,85 m breed met een uitstekende daklijst. Het model heeft 1 vensteras en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/360geo/recording_2024-09-11_08-03-34_00334/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
