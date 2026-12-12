// Emmy Andriessestraat 382–408 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012142409",
  origin: [129269.44,484438.23],
  groundHeight: 44.841,
  groundSamplePoints: [[-33.547,10.541],[-34.239,9.751]],
  groundNapM: 1.851,
  parts: [
  {
    vertices: [
      [31.976,-20.198,-0.55],
      [31.857,-20.331,-0.55],
      [31.981,-20.44,-0.55],
      [31.817,-20.602,-0.55],
      [31.775,-20.562,-0.55],
      [24.925,-28.362,-0.55],
      [-24.015,14.66,-0.55],
      [-29.329,8.644,-0.55],
      [-33.766,12.53,-0.55],
      [-21.323,26.676,-0.55],
      [-21.323,26.676,9.776],
      [-33.766,12.53,9.586],
      [-29.329,8.644,9.582],
      [-24.015,14.66,9.663],
      [24.925,-28.362,9.617],
      [31.775,-20.562,9.722],
      [31.817,-20.602,9.722],
      [31.981,-20.44,9.724],
      [31.857,-20.331,9.725],
      [31.976,-20.198,9.726],
    ],
    faces: [
      [4,2,3],
      [1,5,6],
      [6,7,8],
      [6,0,1],
      [2,4,1],
      [6,8,9],
      [5,1,4],
      [0,6,9],
      [11,9,8],
      [9,11,10],
      [6,13,12],
      [12,7,6],
      [12,8,7],
      [8,12,11],
      [14,6,5],
      [6,14,13],
      [3,15,4],
      [15,3,16],
      [16,3,2],
      [2,17,16],
      [4,15,14],
      [14,5,4],
      [0,19,18],
      [18,1,0],
      [9,10,19],
      [19,0,9],
      [1,18,17],
      [17,2,1],
      [15,16,17],
      [13,14,18],
      [11,12,13],
      [18,19,13],
      [15,17,18],
      [10,11,13],
      [15,18,14],
      [10,13,19],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-21.324,26.674],[-33.767,12.528]],
    margin: 0.24,
    bays: 6,
    entrance: 3,
    storeys: [[0.53,2.98,0.72],[4.17,6.05,0.65],[7.06,8.94,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 9.58,
    sill: false,
    ledge: 3.5,
  },
];

await canalBuilding(survey, facades, {
  slug: "emmy-andriessestraat-382408-amsterdam",
  name: "Emmy Andriessestraat 382–408",
  description: "De gevel aan de waterzijde is circa 18,84 m breed met een uitstekende daklijst. Het model heeft 6 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/02/04/TMX7316010203-001992/pano_0001_000249/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
