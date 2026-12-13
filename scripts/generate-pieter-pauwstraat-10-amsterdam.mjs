// Pieter Pauwstraat 10 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177757",
  origin: [121615.59,485766.61],
  groundHeight: 44.178,
  groundSamplePoints: [[7.689,-0.563],[7.669,0.844],[7.709,-1.971],[8.739,-0.548]],
  groundNapM: 1.188,
  parts: [
  {
    vertices: [
      [-6.419,-2.218,-0.55],
      [-6.372,3.375,-0.55],
      [6.405,2.22,-0.55],
      [6.38,-3.409,-0.55],
      [3.722,2.463,-0.55],
      [4.037,-3.191,-0.55],
      [-6.372,3.375,14.139],
      [-6.419,-2.218,14.126],
      [3.722,2.463,15.02],
      [3.722,2.463,14.78],
      [4.037,-3.191,15.039],
      [4.037,-3.191,14.729],
      [6.405,2.22,14.487],
      [6.38,-3.409,14.473],
    ],
    faces: [
      [0,1,4],
      [5,2,3],
      [4,5,0],
      [2,5,4],
      [7,1,0],
      [1,7,6],
      [1,6,4],
      [9,4,6],
      [8,9,6],
      [9,8,10],
      [10,11,9],
      [4,9,12],
      [12,2,4],
      [2,12,13],
      [13,3,2],
      [7,0,5],
      [11,10,7],
      [7,5,11],
      [13,5,3],
      [5,13,11],
      [8,6,7],
      [7,10,8],
      [12,9,11],
      [11,13,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[6.379,-3.398],[6.299,2.233]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,4.0,0.604],[5.08,7.41,0.58],[8.31,10.63,0.58],[11.53,13.86,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 14.5,
    sill: true,
    ledge: 4.52,
  },
  {
    line: [[-6.373,3.386],[-6.419,-2.206]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.89,0.601],[4.97,7.21,0.58],[8.11,10.35,0.58],[11.25,13.49,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pieter-pauwstraat-10-amsterdam",
  name: "Pieter Pauwstraat 10 (Amsterdam)",
  description: "Pieter Pauwstraat 10 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_07-34-51_01150/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004381?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
