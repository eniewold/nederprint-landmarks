// Marnixstraat 218 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012170798",
  origin: [120186.76,487168.49],
  groundHeight: 44.357,
  groundSamplePoints: [[6.353,2.72],[6.907,1.418],[5.798,4.022],[7.319,3.131]],
  groundNapM: 1.367,
  parts: [
  {
    vertices: [
      [-6.221,0.393,-0.55],
      [4.004,4.781,-0.55],
      [6.221,-0.426,-0.55],
      [-4.003,-4.818,-0.55],
      [2.939,4.325,-0.55],
      [4.851,-1.014,-0.55],
      [4.004,4.781,15.503],
      [2.939,4.325,16.264],
      [2.939,4.325,17.227],
      [6.221,-0.426,13.698],
      [-6.221,0.393,16.244],
      [4.851,-1.014,16.27],
      [4.851,-1.014,15.92],
      [4.342,0.407,16.268],
      [-4.003,-4.818,16.251],
    ],
    faces: [
      [4,1,2],
      [0,5,3],
      [5,0,4],
      [5,4,2],
      [7,8,6],
      [1,4,6],
      [7,6,4],
      [1,6,9],
      [9,2,1],
      [0,10,4],
      [7,4,10],
      [12,13,11],
      [8,7,13],
      [10,0,3],
      [3,14,10],
      [9,5,2],
      [5,9,12],
      [12,3,5],
      [12,11,14],
      [3,12,14],
      [6,8,13],
      [12,9,13],
      [6,13,9],
      [7,10,13],
      [11,13,14],
      [10,14,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[6.219,-0.413],[4.002,4.795]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,2.8,0.72],[3.99,5.77,0.65],[6.78,8.57,0.65],[9.58,11.36,0.65],[12.37,14.16,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 14.8,
    sill: false,
    ledge: 3.32,
    top: {"center":2.83,"width":4.58,"peak":17.19,"eave":14.65,"form":"hals","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "marnixstraat-218-amsterdam",
  name: "Marnixstraat 218",
  description: "De gevel aan de waterzijde is circa 5,66 m breed met halsgevel. Het model heeft 2 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241216_0911_Track02_Sphere_00127/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
