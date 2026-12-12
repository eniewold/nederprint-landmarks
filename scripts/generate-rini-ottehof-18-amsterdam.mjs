// Rini Ottehof 18 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012245947",
  origin: [129319.83,484492.95],
  groundHeight: 44.554,
  groundSamplePoints: [[-5.722,5.024],[-6.613,4.008],[-4.83,6.04],[-6.511,5.717]],
  groundNapM: 1.564,
  parts: [
  {
    vertices: [
      [-6.489,2.102,-0.55],
      [-2.923,6.166,-0.55],
      [6.488,-2.115,-0.55],
      [2.928,-6.169,-0.55],
      [1.118,-4.578,-0.55],
      [4.558,-0.416,-0.55],
      [-6.489,2.102,6.004],
      [1.118,-4.578,3.023],
      [1.118,-4.578,6.029],
      [4.558,-0.416,2.983],
      [4.558,-0.416,6.007],
      [-2.923,6.166,5.982],
      [2.928,-6.169,3.167],
      [6.488,-2.115,3.137],
    ],
    faces: [
      [5,0,1],
      [4,2,3],
      [0,5,4],
      [2,4,5],
      [7,0,4],
      [7,8,6],
      [0,7,6],
      [9,10,7],
      [8,7,10],
      [11,1,0],
      [0,6,11],
      [1,11,9],
      [9,5,1],
      [10,9,11],
      [7,4,3],
      [3,12,7],
      [2,13,3],
      [12,3,13],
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
    line: [[-2.924,6.165],[-6.49,2.102]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.7,0.72],[3.89,5.31,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 5.95,
    sill: false,
    ledge: 3.22,
  },
];

await canalBuilding(survey, facades, {
  slug: "rini-ottehof-18-amsterdam",
  name: "Rini Ottehof 18",
  description: "De gevel aan de waterzijde is circa 5,41 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2020/09/10/TMX7316010203-001921/pano_0001_000160/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
