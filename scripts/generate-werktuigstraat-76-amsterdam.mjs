// Werktuigstraat 76 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012249203",
  origin: [121842.18,491234.62],
  groundHeight: 44.182,
  groundSamplePoints: [[1.325,4.781],[0.313,5.062],[2.337,4.501],[1.605,5.793]],
  groundNapM: 1.192,
  parts: [
  {
    vertices: [
      [1.063,-4.028,-0.55],
      [-2.987,-2.907,-0.55],
      [-1.06,4.056,-0.55],
      [2.99,2.934,-0.55],
      [-2.987,-2.907,6.868],
      [1.063,-4.028,6.712],
      [2.99,2.934,6.912],
      [-1.06,4.056,7.069],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [5,1,0],
      [1,5,4],
      [3,6,5],
      [5,0,3],
      [4,2,1],
      [2,4,7],
      [2,7,6],
      [6,3,2],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.989,2.919],[-1.06,4.041]],
    margin: 0.24,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.17,0.72],[4.36,6.26,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 6.9,
    sill: false,
    ledge: 3.69,
  },
];

await canalBuilding(survey, facades, {
  slug: "werktuigstraat-76-amsterdam",
  name: "Werktuigstraat 76",
  description: "De gevel aan de waterzijde is circa 4,2 m breed met een uitstekende daklijst. Het model heeft 1 vensteras en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/360geo/recording_2024-10-03_11-26-22_02408/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
