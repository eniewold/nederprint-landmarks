// Admiralengracht 247–253 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012067636",
  origin: [118811.69,487235.49],
  groundHeight: 43.497,
  groundSamplePoints: [[6.511,1.156],[5.895,4.602],[7.126,-2.289],[7.545,1.341]],
  groundNapM: 0.507,
  parts: [
  {
    vertices: [
      [6.413,-5.979,-0.55],
      [-3.964,-7.823,-0.55],
      [-6.412,5.96,-0.55],
      [3.952,7.803,-0.55],
      [-3.964,-7.823,12.759],
      [6.413,-5.979,12.909],
      [3.952,7.803,12.918],
      [-6.412,5.96,12.769],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [4,1,0],
      [0,5,4],
      [3,6,5],
      [5,0,3],
      [4,2,1],
      [2,4,7],
      [2,7,3],
      [6,3,7],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[6.413,-5.972],[3.951,7.81]],
    margin: 0.24,
    bays: 6,
    entrance: 0,
    storeys: [[0.31,2.81,0.72],[3.94,5.94,0.65],[6.95,8.94,0.65],[9.95,11.95,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 12.87,
    sill: false,
    ledge: 3.55,
  },
];

await canalBuilding(survey, facades, {
  slug: "admiralengracht-247253-amsterdam",
  name: "Admiralengracht 247–253",
  description: "De gevel aan de waterzijde is circa 14,0 m breed met een uitstekende daklijst. Het model heeft 6 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_09_26_09_12_44_00362/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
