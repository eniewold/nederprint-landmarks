// Marnixstraat 323 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012169786",
  origin: [120204.76,487358.43],
  groundHeight: 43.354,
  groundSamplePoints: [[7.729,-1.474],[8.069,0.311],[7.389,-3.26],[8.76,-1.671]],
  groundNapM: 0.364,
  parts: [
  {
    vertices: [
      [-5.73,4.773,-0.55],
      [7.083,2.337,-0.55],
      [5.724,-4.805,-0.55],
      [-7.089,-2.37,-0.55],
      [4.105,-4.498,-0.55],
      [-5.265,-2.716,-0.55],
      [-4.292,4.498,-0.55],
      [5.539,2.63,-0.55],
      [-7.089,-2.37,15.972],
      [-5.265,-2.716,20.107],
      [5.724,-4.805,16.336],
      [7.083,2.337,16.432],
      [-5.73,4.773,16.043],
      [5.539,2.63,20.003],
      [-4.292,4.498,19.304],
      [4.105,-4.498,20.079],
      [-4.292,4.498,20.033],
      [-5.076,-1.676,20.097],
    ],
    faces: [
      [3,6,5],
      [6,3,0],
      [7,1,2],
      [7,5,6],
      [4,7,2],
      [5,7,4],
      [8,3,5],
      [5,9,8],
      [1,11,10],
      [10,2,1],
      [8,0,3],
      [0,8,12],
      [7,13,11],
      [11,1,7],
      [0,12,6],
      [14,6,12],
      [10,4,2],
      [4,10,15],
      [16,14,17],
      [15,5,4],
      [5,15,9],
      [14,16,13],
      [7,6,14],
      [14,13,7],
      [11,13,15],
      [15,10,11],
      [8,14,12],
      [17,8,9],
      [14,8,17],
      [9,15,17],
      [13,16,17],
      [13,17,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.723,-4.793],[7.082,2.349]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.87,0.72],[4.95,7.26,0.58],[8.16,10.47,0.58],[11.37,13.67,0.58],[14.57,16.88,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 17.52,
    sill: true,
    ledge: 4.39,
  },
];

await canalBuilding(survey, facades, {
  slug: "marnixstraat-323-amsterdam",
  name: "Marnixstraat 323",
  description: "De gevel aan de waterzijde is circa 7,27 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/22/TMX7316010203-001974/pano_0000_000484/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
