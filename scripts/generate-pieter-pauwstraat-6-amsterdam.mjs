// Pieter Pauwstraat 6 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177758",
  origin: [121615.69,485777.92],
  groundHeight: 44.244,
  groundSamplePoints: [[7.677,-0.623],[7.678,-2.045],[7.675,0.8],[8.727,-0.622]],
  groundNapM: 1.254,
  parts: [
  {
    vertices: [
      [6.329,-3.481,-0.55],
      [6.214,-3.479,-0.55],
      [-6.424,-2.163,-0.55],
      [-6.376,3.397,-0.55],
      [6.384,2.209,-0.55],
      [-4.906,-2.321,-0.55],
      [-4.793,3.249,-0.55],
      [6.214,-3.479,14.816],
      [6.329,-3.481,14.829],
      [6.384,2.209,14.811],
      [-4.906,-2.321,13.499],
      [-4.906,-2.321,10.932],
      [-6.424,-2.163,11.731],
      [-4.793,3.249,13.489],
      [-4.793,3.249,10.584],
      [-6.376,3.397,11.419],
    ],
    faces: [
      [2,6,5],
      [6,2,3],
      [1,4,0],
      [4,5,6],
      [5,4,1],
      [7,1,0],
      [0,8,7],
      [4,9,0],
      [8,0,9],
      [11,5,1],
      [11,7,10],
      [7,11,1],
      [11,2,5],
      [2,11,12],
      [13,14,11],
      [11,10,13],
      [15,3,2],
      [2,12,15],
      [3,15,14],
      [14,6,3],
      [14,13,9],
      [4,6,14],
      [14,9,4],
      [12,11,14],
      [14,15,12],
      [7,8,9],
      [13,10,9],
      [7,9,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[6.329,-3.469],[6.324,2.221]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.81,4.35,0.609],[5.2,7.58,0.58],[8.42,10.8,0.58],[11.48,13.86,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 14.74,
    sill: true,
    ledge: 4.59,
  },
  {
    line: [[-6.377,3.408],[-6.424,-2.152]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,4.13,0.598],[5.21,7.49,0.58],[8.39,10.67,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pieter-pauwstraat-6-amsterdam",
  name: "Pieter Pauwstraat 6 (Amsterdam)",
  description: "Pieter Pauwstraat 6 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_07-34-51_01154/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004381?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
