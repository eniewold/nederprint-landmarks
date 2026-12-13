// Korte Reguliersdwarsstraat 10 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180077",
  origin: [121476.68,486580.24],
  groundHeight: 43.611,
  groundSamplePoints: [[5.622,-4.494],[6.985,-3.922],[4.259,-5.066],[6.028,-5.462]],
  groundNapM: 0.621,
  parts: [
  {
    vertices: [
      [7.825,-2.1,-0.55],
      [2.374,-4.387,-0.55],
      [-6.361,0.899,-0.55],
      [-4.202,5.231,-0.55],
      [5.091,-3.247,-0.55],
      [-5.372,2.883,-0.55],
      [7.825,-2.1,8.574],
      [-4.202,5.231,8.376],
      [-6.361,0.899,8.83],
      [2.374,-4.387,8.436],
      [-5.372,2.883,12.635],
      [5.091,-3.247,12.463],
    ],
    faces: [
      [5,1,2],
      [4,3,0],
      [3,1,5],
      [1,3,4],
      [3,7,0],
      [6,0,7],
      [9,2,1],
      [2,9,8],
      [7,3,5],
      [5,10,7],
      [6,4,0],
      [4,6,11],
      [8,5,2],
      [5,8,10],
      [9,1,4],
      [4,11,9],
      [9,10,8],
      [10,9,11],
      [6,7,11],
      [10,11,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.374,-4.393],[7.825,-2.105]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.0,0.626],[4.19,6.09,0.626],[7.1,9.0,0.626]],
    depth: 0.41,
    arch: 0,
    crown: 9.64,
    sill: false,
    ledge: 3.52,
  },
  {
    line: [[-4.202,5.225],[-6.361,0.893]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.03,0.525],[4.22,6.14,0.525],[7.15,9.08,0.525]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "korte-reguliersdwarsstraat-10-amsterdam",
  name: "Korte Reguliersdwarsstraat 10 (Amsterdam)",
  description: "Korte Reguliersdwarsstraat 10 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004088?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
