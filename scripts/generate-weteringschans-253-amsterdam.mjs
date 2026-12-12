// Weteringschans 253 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012171192",
  origin: [121535.86,485848.32],
  groundHeight: 43.317,
  groundSamplePoints: [[-0.613,10.447],[0.101,10.376],[-1.326,10.518]],
  groundNapM: 0.327,
  parts: [
  {
    vertices: [
      [-3.873,-7.89,-0.55],
      [-2.173,9.248,-0.55],
      [0.681,8.965,-0.55],
      [0.542,7.554,-0.55],
      [3.943,7.216,-0.55],
      [2.383,-8.518,-0.55],
      [3.733,5.093,-0.55],
      [0.638,7.544,-0.55],
      [0.542,7.554,16.696],
      [0.681,8.965,16.681],
      [0.638,7.544,16.694],
      [0.638,7.544,5.771],
      [-2.173,9.248,16.716],
      [-3.873,-7.89,16.897],
      [2.383,-8.518,16.819],
      [3.943,7.216,5.751],
      [3.733,5.093,16.676],
      [3.733,5.093,6.707],
      [0.93,5.102,6.843],
      [0.93,5.102,16.713],
    ],
    faces: [
      [6,5,0],
      [3,1,2],
      [7,4,6],
      [1,3,0],
      [3,7,6],
      [6,0,3],
      [2,9,3],
      [8,3,9],
      [3,8,11],
      [11,7,3],
      [10,11,8],
      [12,1,0],
      [0,13,12],
      [1,12,9],
      [9,2,1],
      [14,0,5],
      [0,14,13],
      [7,11,15],
      [15,4,7],
      [18,19,16],
      [16,17,18],
      [11,10,18],
      [19,18,10],
      [17,16,14],
      [5,6,17],
      [17,14,5],
      [4,15,6],
      [17,6,15],
      [8,12,19],
      [8,9,12],
      [19,10,8],
      [14,16,19],
      [13,19,12],
      [14,19,13],
      [11,18,15],
      [17,15,18],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.903,7.218],[-2.273,7.83]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.07,0.72],[4.15,5.32,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 5.96,
    sill: true,
    ledge: 3.59,
    step: 0.83,
  },
];

await canalBuilding(survey, facades, {
  slug: "weteringschans-253-amsterdam",
  name: "Weteringschans 253",
  description: "De gevel aan de waterzijde is circa 6,21 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/22/TMX7316010203-001974/pano_0000_001229/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
