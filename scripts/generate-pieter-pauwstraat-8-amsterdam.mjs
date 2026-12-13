// Pieter Pauwstraat 8 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177765",
  origin: [121615.54,485772.27],
  groundHeight: 44.198,
  groundSamplePoints: [[-7.648,0.623],[-7.661,-0.82],[-7.636,2.066],[-8.698,0.632]],
  groundNapM: 1.208,
  parts: [
  {
    vertices: [
      [6.349,-3.439,-0.55],
      [-6.322,-2.285,-0.55],
      [-6.274,3.487,-0.55],
      [6.364,2.171,-0.55],
      [3.766,2.441,-0.55],
      [4.147,-3.238,-0.55],
      [6.364,2.171,14.508],
      [3.766,2.441,14.768],
      [4.147,-3.238,15.024],
      [4.147,-3.238,14.706],
      [3.766,2.441,14.983],
      [-6.274,3.487,14.135],
      [-6.322,-2.285,14.139],
      [6.349,-3.439,14.486],
    ],
    faces: [
      [1,2,4],
      [5,3,0],
      [5,1,4],
      [3,5,4],
      [4,7,6],
      [6,3,4],
      [7,10,8],
      [8,9,7],
      [11,2,1],
      [1,12,11],
      [2,11,4],
      [7,4,11],
      [10,7,11],
      [3,6,13],
      [13,0,3],
      [13,5,0],
      [5,13,9],
      [12,1,5],
      [9,8,12],
      [12,5,9],
      [6,7,9],
      [9,13,6],
      [10,11,12],
      [12,8,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[6.349,-3.427],[6.364,2.182]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,4.0,0.602],[5.08,7.41,0.58],[8.31,10.64,0.58],[11.54,13.86,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 14.5,
    sill: true,
    ledge: 4.52,
  },
  {
    line: [[-6.274,3.498],[-6.323,-2.274]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.89,0.616],[4.97,7.21,0.58],[8.11,10.36,0.58],[11.26,13.5,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pieter-pauwstraat-8-amsterdam",
  name: "Pieter Pauwstraat 8 (Amsterdam)",
  description: "Pieter Pauwstraat 8 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_07-34-51_01151/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004381?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
