// Pruimenstraat 84 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012119495",
  origin: [121885.34,491460.64],
  groundHeight: 44.399,
  groundSamplePoints: [[3.709,-1.035],[3.214,-2.801],[4.204,0.729],[4.72,-1.319]],
  groundNapM: 1.409,
  parts: [
  {
    vertices: [
      [3.399,2.874,-0.55],
      [1.42,-4.186,-0.55],
      [-3.386,-2.853,-0.55],
      [-1.427,4.212,-0.55],
      [1.42,-4.186,7.14],
      [3.399,2.874,7.178],
      [-1.427,4.212,7.144],
      [-3.386,-2.853,7.106],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [0,5,4],
      [4,1,0],
      [3,6,0],
      [5,0,6],
      [7,2,1],
      [1,4,7],
      [7,3,2],
      [3,7,6],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.419,-4.201],[3.399,2.859]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.28,0.72],[4.47,6.46,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 7.1,
    sill: false,
    ledge: 3.8,
  },
];

await canalBuilding(survey, facades, {
  slug: "pruimenstraat-84-amsterdam",
  name: "Pruimenstraat 84",
  description: "De gevel aan de waterzijde is circa 7,33 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-02_12-37-27_00131/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
