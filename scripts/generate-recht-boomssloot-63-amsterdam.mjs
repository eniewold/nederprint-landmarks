// Recht Boomssloot 63 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012171477",
  origin: [122054.19,487282.83],
  groundHeight: 44.213,
  groundSamplePoints: [[-5.412,-5.486],[-6.47,-4.523],[-4.353,-6.449],[-6.118,-6.262]],
  groundNapM: 1.223,
  parts: [
  {
    vertices: [
      [2.165,6.039,-0.55],
      [2.508,6.429,-0.55],
      [6.619,2.688,-0.55],
      [0.399,-3.52,-0.55],
      [0.459,-3.582,-0.55],
      [-2.386,-6.414,-0.55],
      [-6.62,-2.562,-0.55],
      [-6.62,-2.562,16.125],
      [-2.386,-6.414,15.892],
      [0.459,-3.582,15.889],
      [0.399,-3.52,15.892],
      [6.619,2.688,15.886],
      [2.508,6.429,16.112],
      [2.165,6.039,16.111],
    ],
    faces: [
      [0,1,2],
      [3,4,5],
      [3,6,0],
      [0,2,3],
      [6,3,5],
      [8,6,5],
      [6,8,7],
      [3,10,9],
      [9,4,3],
      [9,5,4],
      [5,9,8],
      [11,3,2],
      [3,11,10],
      [13,1,0],
      [1,13,12],
      [1,12,11],
      [11,2,1],
      [6,7,13],
      [13,0,6],
      [11,12,13],
      [8,9,10],
      [13,7,10],
      [10,11,13],
      [8,10,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-6.62,-2.561],[-2.386,-6.413]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.46,0.72],[4.54,6.55,0.58],[7.45,9.45,0.58],[10.35,12.35,0.58],[13.25,15.26,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 15.9,
    sill: true,
    ledge: 3.98,
  },
];

await canalBuilding(survey, facades, {
  slug: "recht-boomssloot-63-amsterdam",
  name: "Recht Boomssloot 63",
  description: "De gevel aan de waterzijde is circa 5,72 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_04-36-25_00563/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
