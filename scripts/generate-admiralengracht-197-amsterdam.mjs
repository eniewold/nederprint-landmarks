// Admiralengracht 197 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012075270",
  origin: [118846.47,487045.51],
  groundHeight: 43.357,
  groundSamplePoints: [[5.852,1.051],[5.537,2.797],[6.168,-0.696],[6.886,1.237]],
  groundNapM: 0.367,
  parts: [
  {
    vertices: [
      [5.155,-2.689,-0.55],
      [-3.89,-4.313,-0.55],
      [-5.142,2.676,-0.55],
      [3.894,4.298,-0.55],
      [0.156,3.627,-0.55],
      [0.847,-3.463,-0.55],
      [3.894,4.298,15.322],
      [0.156,3.627,15.275],
      [5.155,-2.689,15.145],
      [-5.142,2.676,14.815],
      [-3.89,-4.313,14.409],
      [0.847,-3.463,15.09],
      [0.847,-3.463,15.308],
      [0.156,3.627,15.82],
    ],
    faces: [
      [5,2,4],
      [4,3,0],
      [2,5,1],
      [5,4,0],
      [4,7,3],
      [6,3,7],
      [3,6,8],
      [8,0,3],
      [10,2,1],
      [2,10,9],
      [10,1,5],
      [11,12,10],
      [10,5,11],
      [7,13,12],
      [12,11,7],
      [11,5,0],
      [0,8,11],
      [2,9,4],
      [7,4,9],
      [13,7,9],
      [6,7,8],
      [11,8,7],
      [10,12,9],
      [13,9,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.155,-2.683],[3.893,4.304]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.86,0.72],[4.05,5.9,0.65],[6.91,8.77,0.65],[9.78,11.63,0.65],[12.64,14.49,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 15.13,
    sill: false,
    ledge: 3.38,
  },
];

await canalBuilding(survey, facades, {
  slug: "admiralengracht-197-amsterdam",
  name: "Admiralengracht 197",
  description: "De gevel aan de waterzijde is circa 7,1 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_09_26_10_36_44_00150/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
