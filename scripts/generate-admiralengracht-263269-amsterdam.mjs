// Admiralengracht 263–269 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012146411",
  origin: [118806.78,487263.05],
  groundHeight: 43.466,
  groundSamplePoints: [[6.497,1.161],[5.882,4.607],[7.113,-2.285],[7.531,1.345]],
  groundNapM: 0.476,
  parts: [
  {
    vertices: [
      [-3.95,-7.814,-0.55],
      [-6.424,6.107,-0.55],
      [-6.317,6.126,-0.55],
      [-6.291,5.99,-0.55],
      [3.938,7.808,-0.55],
      [6.399,-5.975,-0.55],
      [-6.291,5.99,12.692],
      [-6.317,6.126,12.692],
      [3.938,7.808,12.865],
      [-6.424,6.107,12.69],
      [-3.95,-7.814,12.736],
      [6.399,-5.975,12.911],
    ],
    faces: [
      [3,1,2],
      [3,4,5],
      [1,3,0],
      [3,5,0],
      [2,7,6],
      [6,3,2],
      [3,6,4],
      [8,4,6],
      [9,1,0],
      [0,10,9],
      [1,9,2],
      [7,2,9],
      [10,0,5],
      [5,11,10],
      [4,8,5],
      [11,5,8],
      [9,10,6],
      [6,7,9],
      [11,8,6],
      [11,6,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[6.399,-5.968],[3.937,7.815]],
    margin: 0.24,
    bays: 6,
    entrance: 0,
    storeys: [[0.53,3.02,0.72],[4.21,6.2,0.65],[7.21,9.19,0.65],[10.2,12.19,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 12.83,
    sill: false,
    ledge: 3.54,
  },
];

await canalBuilding(survey, facades, {
  slug: "admiralengracht-263269-amsterdam",
  name: "Admiralengracht 263–269",
  description: "De gevel aan de waterzijde is circa 14,0 m breed met een uitstekende daklijst. Het model heeft 6 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_09_26_09_12_44_00368/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
