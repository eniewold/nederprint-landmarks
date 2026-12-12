// Admiralengracht 27–29 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012107951",
  origin: [118916.05,486557.92],
  groundHeight: 43.534,
  groundSamplePoints: [[6.08,0.595],[6.397,-2.547],[5.763,3.737],[7.125,0.7]],
  groundNapM: 0.544,
  parts: [
  {
    vertices: [
      [-3.646,-3.941,-0.55],
      [-4.891,-4.066,-0.55],
      [-5.581,2.753,-0.55],
      [-4.337,2.879,-0.55],
      [-4.618,5.967,-0.55],
      [4.104,6.735,-0.55],
      [5.372,-5.833,-0.55],
      [-3.342,-6.725,-0.55],
      [-4.891,-4.066,14.395],
      [-3.646,-3.941,14.405],
      [-4.618,5.967,14.408],
      [-4.337,2.879,14.407],
      [4.104,6.735,14.479],
      [5.372,-5.833,14.477],
      [-5.581,2.753,14.397],
      [-3.342,-6.725,14.405],
    ],
    faces: [
      [3,1,2],
      [3,4,5],
      [0,6,7],
      [1,3,0],
      [6,3,5],
      [6,0,3],
      [8,1,0],
      [0,9,8],
      [11,4,3],
      [4,11,10],
      [4,10,5],
      [12,5,10],
      [5,12,13],
      [13,6,5],
      [2,14,3],
      [11,3,14],
      [8,2,1],
      [2,8,14],
      [15,7,6],
      [6,13,15],
      [7,9,0],
      [9,7,15],
      [14,8,11],
      [12,10,11],
      [15,13,9],
      [9,11,8],
      [12,11,13],
      [11,9,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.371,-5.824],[4.103,6.743]],
    margin: 0.24,
    bays: 6,
    entrance: 0,
    storeys: [[0.53,2.72,0.72],[3.91,5.63,0.65],[6.64,8.35,0.65],[9.36,11.07,0.65],[12.08,13.8,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 14.44,
    sill: false,
    ledge: 3.24,
  },
];

await canalBuilding(survey, facades, {
  slug: "admiralengracht-2729-amsterdam",
  name: "Admiralengracht 27–29",
  description: "De gevel aan de waterzijde is circa 12,63 m breed met een uitstekende daklijst. Het model heeft 6 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_09_26_10_36_44_00733/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
