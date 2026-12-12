// Geldersekade 74 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182364",
  origin: [121894.22,487525.27],
  groundHeight: 44.58,
  groundSamplePoints: [[5.075,-2.746],[4.818,-3.529],[5.331,-1.964],[6.072,-3.073]],
  groundNapM: 1.59,
  parts: [
  {
    vertices: [
      [-4.546,0.951,-0.55],
      [-3.031,3.776,-0.55],
      [4.303,-0.758,-0.55],
      [3.279,-3.888,-0.55],
      [-3.764,0.467,-0.55],
      [-2.3,3.325,-0.55],
      [3.862,-2.104,-0.55],
      [-4.546,0.951,4.074],
      [-3.764,0.467,4.101],
      [-3.176,1.614,11.613],
      [-3.176,1.614,4.073],
      [-3.764,0.467,9.965],
      [3.862,-2.104,11.639],
      [4.303,-0.758,9.654],
      [3.279,-3.888,9.276],
      [-3.031,3.776,4.006],
      [-2.3,3.325,4.031],
      [-2.3,3.325,8.882],
    ],
    faces: [
      [5,0,1],
      [4,5,2],
      [6,3,4],
      [0,5,4],
      [2,6,4],
      [7,0,4],
      [4,8,7],
      [11,10,8],
      [10,11,9],
      [2,13,6],
      [12,6,13],
      [8,4,3],
      [8,14,11],
      [14,8,3],
      [15,1,0],
      [0,7,15],
      [1,15,5],
      [16,5,15],
      [16,17,13],
      [2,5,16],
      [16,13,2],
      [6,12,14],
      [14,3,6],
      [17,16,10],
      [10,9,17],
      [7,8,10],
      [16,15,10],
      [7,10,15],
      [14,12,9],
      [9,11,14],
      [12,13,17],
      [17,9,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.279,-3.891],[4.304,-0.761]],
    margin: 0.24,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.18,0.72],[4.37,6.45,0.65],[7.46,9.54,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 10.18,
    sill: false,
    ledge: 3.7,
    top: {"center":1.65,"width":2.21,"peak":13.56,"eave":10.03,"form":"hals","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "geldersekade-74-amsterdam",
  name: "Geldersekade 74",
  description: "De gevel aan de waterzijde is circa 3,29 m breed met halsgevel. Het model heeft 1 vensteras en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20250108_1349_Track19_Sphere_00488/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
