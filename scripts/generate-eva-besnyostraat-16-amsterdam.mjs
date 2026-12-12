// Eva Besnyöstraat 16 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012100322",
  origin: [128788.08,485043.2],
  groundHeight: 44.675,
  groundSamplePoints: [[4.261,4.847],[5.218,4.006],[3.303,5.689],[4.954,5.636]],
  groundNapM: 1.685,
  parts: [
  {
    vertices: [
      [1.454,5.512,-0.55],
      [5.285,2.146,-0.55],
      [-1.457,-5.528,-0.55],
      [-5.289,-2.162,-0.55],
      [-3.338,0.059,-0.55],
      [0.773,-2.989,-0.55],
      [1.454,5.512,9.211],
      [-3.338,0.059,6.146],
      [-3.338,0.059,9.096],
      [0.773,-2.989,6.141],
      [0.773,-2.989,9.087],
      [5.285,2.146,9.196],
      [-5.289,-2.162,6.232],
      [-1.457,-5.528,6.238],
    ],
    faces: [
      [5,0,1],
      [4,2,3],
      [0,5,4],
      [2,4,5],
      [7,0,4],
      [7,8,6],
      [0,7,6],
      [10,7,9],
      [7,10,8],
      [0,6,11],
      [11,1,0],
      [1,11,9],
      [9,5,1],
      [10,9,11],
      [7,4,3],
      [3,12,7],
      [12,3,2],
      [2,13,12],
      [5,9,2],
      [13,2,9],
      [6,8,10],
      [10,11,6],
      [7,12,13],
      [13,9,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.285,2.15],[1.454,5.516]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.84,0.72],[4.03,5.77,0.65],[6.78,8.52,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 9.16,
    sill: false,
    ledge: 3.36,
  },
];

await canalBuilding(survey, facades, {
  slug: "eva-besnyostraat-16-amsterdam",
  name: "Eva Besnyöstraat 16",
  description: "De gevel aan de waterzijde is circa 5,1 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-25_13-46-33_00009/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
