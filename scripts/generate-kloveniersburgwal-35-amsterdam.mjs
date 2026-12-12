// Kloveniersburgwal 35 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182510",
  origin: [121768.87,487128.29],
  groundHeight: 44.073,
  groundSamplePoints: [[-6.519,3.317],[-6.112,3.984],[-6.927,2.649],[-7.416,3.863]],
  groundNapM: 1.083,
  parts: [
  {
    vertices: [
      [4.697,-4.015,-0.55],
      [-6.18,1.28,-0.55],
      [-4.553,3.948,-0.55],
      [6.04,-1.203,-0.55],
      [4.079,-0.25,-0.55],
      [2.138,-2.769,-0.55],
      [-5.401,2.558,-0.55],
      [4.697,-4.015,3.396],
      [6.04,-1.203,3.427],
      [2.138,-2.769,3.383],
      [-6.18,1.28,10.422],
      [2.138,-2.769,10.332],
      [-4.553,3.948,8.326],
      [-5.401,2.558,11.011],
      [-5.401,2.558,11.042],
      [3.09,-1.533,10.935],
      [3.09,-1.533,11.221],
      [3.09,-1.533,3.4],
      [4.079,-0.25,3.417],
      [4.079,-0.25,8.568],
    ],
    faces: [
      [5,2,4],
      [4,3,0],
      [5,1,6],
      [5,4,0],
      [2,5,6],
      [3,8,7],
      [7,0,3],
      [9,5,0],
      [0,7,9],
      [9,1,5],
      [9,11,10],
      [1,9,10],
      [12,2,6],
      [13,14,12],
      [12,6,13],
      [14,13,15],
      [15,16,14],
      [18,19,17],
      [15,17,19],
      [16,15,19],
      [4,18,3],
      [8,3,18],
      [10,6,1],
      [6,10,13],
      [2,12,18],
      [18,4,2],
      [19,18,12],
      [17,15,11],
      [11,9,17],
      [13,10,11],
      [11,15,13],
      [14,16,12],
      [19,12,16],
      [8,18,17],
      [9,7,17],
      [8,17,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.553,3.948],[-6.181,1.279]],
    margin: 0.24,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.46,0.72],[4.54,6.34,0.58],[7.24,9.04,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 9.68,
    sill: true,
    ledge: 3.98,
  },
];

await canalBuilding(survey, facades, {
  slug: "kloveniersburgwal-35-amsterdam",
  name: "Kloveniersburgwal 35",
  description: "De gevel aan de waterzijde is circa 3,13 m breed met een uitstekende daklijst. Het model heeft 1 vensteras en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_03-29-47_03058/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
