// Martelaarsgracht 24 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012165101",
  origin: [121551.9,487903.43],
  groundHeight: 45.319,
  groundSamplePoints: [[2.43,-5.984],[1.328,-6.399],[3.532,-5.569],[2.8,-6.967]],
  groundNapM: 2.329,
  parts: [
  {
    vertices: [
      [4.159,-3.897,-0.55],
      [-0.249,-5.557,-0.55],
      [-4.149,3.845,-0.55],
      [0.221,5.574,-0.55],
      [-0.249,-5.557,13.695],
      [4.159,-3.897,13.558],
      [0.221,5.574,13.613],
      [-4.149,3.845,13.75],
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
    line: [[-0.25,-5.55],[4.159,-3.891]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.81,3.48,0.509],[4.11,6.28,0.509],[7.29,9.45,0.509],[10.46,12.63,0.509]],
    depth: 0.41,
    arch: 0,
    crown: 13.55,
    sill: false,
    ledge: 3.72,
  },
];

await canalBuilding(survey, facades, {
  slug: "martelaarsgracht-24-amsterdam",
  name: "Martelaarsgracht 24 (Amsterdam)",
  description: "Martelaarsgracht 24 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_03-29-47_02442/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004277?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
