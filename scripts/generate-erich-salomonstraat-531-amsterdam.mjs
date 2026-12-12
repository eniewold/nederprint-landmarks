// Erich Salomonstraat 531 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012147663",
  origin: [128578.49,485477.72],
  groundHeight: 43.117,
  groundSamplePoints: [[-1.195,4.784],[-3.145,2.564]],
  groundNapM: 0.127,
  parts: [
  {
    vertices: [
      [-1.976,-6.334,-0.55],
      [-6.029,-2.771,-0.55],
      [1.769,6.11,-0.55],
      [3.248,4.812,-0.55],
      [3.693,5.319,-0.55],
      [5.459,3.764,-0.55],
      [5.015,3.26,-0.55],
      [5.825,2.549,-0.55],
      [0.683,-3.306,-0.55],
      [-3.373,0.254,-0.55],
      [5.459,3.764,9.862],
      [3.693,5.319,9.865],
      [3.248,4.812,9.863],
      [-6.029,-2.771,6.887],
      [-1.976,-6.334,6.881],
      [5.015,3.26,9.859],
      [-3.373,0.254,9.833],
      [-3.373,0.254,6.939],
      [0.683,-3.306,6.933],
      [0.683,-3.306,9.824],
      [5.825,2.549,9.857],
      [1.769,6.11,9.866],
    ],
    faces: [
      [8,0,1],
      [3,9,2],
      [3,4,5],
      [6,7,8],
      [9,8,1],
      [3,5,6],
      [3,8,9],
      [8,3,6],
      [4,11,10],
      [10,5,4],
      [12,4,3],
      [4,12,11],
      [14,1,0],
      [1,14,13],
      [5,10,15],
      [15,6,5],
      [19,17,18],
      [17,19,16],
      [6,15,20],
      [20,7,6],
      [2,21,12],
      [12,3,2],
      [17,2,9],
      [17,16,21],
      [2,17,21],
      [13,9,1],
      [9,13,17],
      [8,18,14],
      [14,0,8],
      [7,20,18],
      [18,8,7],
      [19,18,20],
      [17,13,18],
      [14,18,13],
      [21,16,12],
      [10,11,12],
      [19,20,15],
      [19,12,16],
      [15,10,12],
      [12,19,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.825,2.553],[1.769,6.114]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.06,0.72],[4.25,6.21,0.65],[7.22,9.18,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 9.82,
    sill: false,
    ledge: 3.58,
  },
];

await canalBuilding(survey, facades, {
  slug: "erich-salomonstraat-531-amsterdam",
  name: "Erich Salomonstraat 531",
  description: "De gevel aan de waterzijde is circa 5,4 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/02/04/TMX7316010203-001992/pano_0001_000589/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
