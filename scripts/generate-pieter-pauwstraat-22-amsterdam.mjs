// Pieter Pauwstraat 22 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177754",
  origin: [121615.39,485732.84],
  groundHeight: 43.74,
  groundSamplePoints: [[-0.148,-4.154],[3.098,-4.483],[-3.394,-3.824],[-0.254,-5.198]],
  groundNapM: 0.75,
  parts: [
  {
    vertices: [
      [-6.502,-2.162,-0.55],
      [-6.456,3.446,-0.55],
      [6.481,2.158,-0.55],
      [6.481,-3.481,-0.55],
      [-6.456,3.446,13.541],
      [-6.502,-2.162,13.567],
      [6.481,2.158,14.909],
      [6.481,-3.481,14.94],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [4,1,0],
      [0,5,4],
      [1,4,2],
      [6,2,4],
      [5,0,3],
      [3,7,5],
      [2,6,3],
      [7,3,6],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[6.48,-3.47],[6.385,2.17]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.81,4.38,0.605],[4.9,7.31,0.58],[8.3,10.7,0.58],[11.51,13.92,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 14.84,
    sill: true,
    ledge: 4.62,
  },
  {
    line: [[-6.503,-2.151],[6.48,-3.47]],
    margin: 0.44,
    bays: 6,
    entrance: -1,
    storeys: [[0.53,3.77,0.537],[4.85,7.02,0.537],[7.92,10.08,0.537],[10.98,13.14,0.537]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-6.456,3.457],[-6.503,-2.151]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.71,0.602],[4.79,6.9,0.58],[7.8,9.91,0.58],[10.81,12.92,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pieter-pauwstraat-22-amsterdam",
  name: "Pieter Pauwstraat 22 (Amsterdam)",
  description: "Pieter Pauwstraat 22 in Amsterdam. 3 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_07-34-51_01144/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004381?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
