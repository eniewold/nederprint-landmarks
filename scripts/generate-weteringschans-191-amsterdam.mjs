// Weteringschans 191 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178186",
  origin: [121363.96,485863.28],
  groundHeight: 43.639,
  groundSamplePoints: [[0.753,7.508],[2.038,7.379],[-0.531,7.638],[0.859,8.553]],
  groundNapM: 0.649,
  parts: [
  {
    vertices: [
      [1.941,-6.436,-0.55],
      [-3.194,-5.9,-0.55],
      [-1.95,6.427,-0.55],
      [3.188,5.909,-0.55],
      [2.331,-2.574,-0.55],
      [-2.817,-2.17,-0.55],
      [-2.289,3.071,-0.55],
      [2.849,2.559,-0.55],
      [3.188,5.909,12.103],
      [-1.95,6.427,12.043],
      [2.849,2.559,15.209],
      [-2.817,-2.17,15.088],
      [-3.194,-5.9,11.612],
      [1.941,-6.436,11.544],
      [2.331,-2.574,15.144],
      [-2.289,3.071,15.154],
    ],
    faces: [
      [5,0,1],
      [7,6,2],
      [2,3,7],
      [0,5,4],
      [4,6,7],
      [6,4,5],
      [2,9,3],
      [8,3,9],
      [3,8,7],
      [10,7,8],
      [12,5,1],
      [5,12,11],
      [13,1,0],
      [1,13,12],
      [7,10,14],
      [14,4,7],
      [9,2,6],
      [6,15,9],
      [11,6,5],
      [6,11,15],
      [4,14,13],
      [13,0,4],
      [10,8,9],
      [9,15,10],
      [10,15,14],
      [11,14,15],
      [11,12,13],
      [13,14,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.187,5.906],[-1.951,6.424]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,2.94,0.72],[4.13,6.04,0.65],[7.05,8.95,0.65],[9.96,11.87,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 12.51,
    sill: false,
    ledge: 3.46,
  },
];

await canalBuilding(survey, facades, {
  slug: "weteringschans-191-amsterdam",
  name: "Weteringschans 191",
  description: "De gevel aan de waterzijde is circa 5,16 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/22/TMX7316010203-001974/pano_0000_001246/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
