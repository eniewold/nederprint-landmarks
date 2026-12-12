// Admiralengracht 231–237 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012125198",
  origin: [118816.6,487207.86],
  groundHeight: 43.842,
  groundSamplePoints: [[6.532,1.184],[7.152,-2.282],[5.913,4.649],[7.566,1.368]],
  groundNapM: 0.852,
  parts: [
  {
    vertices: [
      [-6.425,6.024,-0.55],
      [3.965,7.871,-0.55],
      [6.443,-5.992,-0.55],
      [-3.945,-7.938,-0.55],
      [3.965,7.871,12.901],
      [-6.425,6.024,12.732],
      [6.443,-5.992,12.887],
      [-3.945,-7.938,12.717],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,1],
      [4,1,5],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
      [7,3,2],
      [2,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[6.442,-5.985],[3.965,7.877]],
    margin: 0.24,
    bays: 4,
    entrance: 0,
    storeys: [[0.42,2.92,0.72],[3.94,5.93,0.65],[6.94,8.93,0.65],[9.94,11.93,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 12.85,
    sill: false,
    ledge: 3.55,
  },
];

await canalBuilding(survey, facades, {
  slug: "admiralengracht-231237-amsterdam",
  name: "Admiralengracht 231–237",
  description: "De gevel aan de waterzijde is circa 14,08 m breed met een uitstekende daklijst. Het model heeft 4 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_09_26_09_12_44_00356/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
