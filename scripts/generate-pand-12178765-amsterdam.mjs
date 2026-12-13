// Pand 12178765 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178765",
  origin: [121621.75,486381.14],
  groundHeight: 43.79,
  groundSamplePoints: [[-1.325,4.408],[2.206,5.49],[-4.856,3.326],[-1.633,5.412]],
  groundNapM: 0.8,
  parts: [
  {
    vertices: [
      [-6.062,-5.306,-0.55],
      [-6.229,-4.808,-0.55],
      [-7.991,0.953,-0.55],
      [6.134,5.281,-0.55],
      [8.009,-0.891,-0.55],
      [-6.229,-4.808,3.369],
      [-6.062,-5.306,3.368],
      [8.009,-0.891,3.338],
      [-7.991,0.953,3.383],
      [6.134,5.281,3.353],
    ],
    faces: [
      [3,1,2],
      [1,3,4],
      [1,4,0],
      [6,1,0],
      [1,6,5],
      [7,0,4],
      [0,7,6],
      [5,2,1],
      [2,5,8],
      [2,8,9],
      [9,3,2],
      [3,9,7],
      [7,4,3],
      [5,6,7],
      [9,8,5],
      [5,7,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[6.133,5.281],[-7.992,0.953]],
    margin: 0.44,
    bays: 7,
    entrance: 3,
    storeys: [[0.53,2.68,0.526]],
    depth: 0.41,
    arch: 0.35,
    crown: 3.32,
    sill: true,
    ledge: null,
  },
  {
    line: [[8.008,-0.891],[6.133,5.281]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.66,0.663]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12178765-amsterdam",
  name: "Pand 12178765 (Amsterdam)",
  description: "Pand 12178765 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 7 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
