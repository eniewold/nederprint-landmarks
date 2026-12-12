// Annabellaweg 25 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012240746",
  origin: [121862.43,491037.14],
  groundHeight: 44.689,
  groundSamplePoints: [[-5.789,1.608],[-6.19,0.162],[-5.388,3.053],[-6.801,1.889]],
  groundNapM: 1.699,
  parts: [
  {
    vertices: [
      [3.679,-4.118,-0.55],
      [-5.29,-1.629,-0.55],
      [-3.685,4.152,-0.55],
      [5.283,1.662,-0.55],
      [-0.824,-2.869,-0.55],
      [-2.687,-2.351,-0.55],
      [-1.037,3.417,-0.55],
      [0.795,2.908,-0.55],
      [-2.687,-2.351,8.734],
      [-0.824,-2.869,9.87],
      [-3.685,4.152,8.551],
      [-5.29,-1.629,8.563],
      [3.679,-4.118,7.127],
      [5.283,1.662,7.108],
      [0.795,2.908,9.842],
      [-1.037,3.417,8.725],
    ],
    faces: [
      [6,5,2],
      [5,1,2],
      [4,7,0],
      [7,3,0],
      [5,6,4],
      [7,4,6],
      [8,5,4],
      [4,9,8],
      [10,2,1],
      [1,11,10],
      [11,1,5],
      [5,8,11],
      [3,13,0],
      [12,0,13],
      [7,14,13],
      [13,3,7],
      [6,15,7],
      [14,7,15],
      [2,10,6],
      [15,6,10],
      [12,4,0],
      [4,12,9],
      [11,8,10],
      [15,10,8],
      [15,8,9],
      [9,14,15],
      [12,13,14],
      [14,9,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.686,4.137],[-5.291,-1.644]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.64,0.72],[3.83,5.36,0.65],[6.37,7.91,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 8.55,
    sill: false,
    ledge: 3.16,
  },
];

await canalBuilding(survey, facades, {
  slug: "annabellaweg-25-amsterdam",
  name: "Annabellaweg 25",
  description: "De gevel aan de waterzijde is circa 6,0 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-15_12-05-19_01397/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
