// Korte Keizersdwarsstraat 14 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182616",
  origin: [122009.72,487172.89],
  groundHeight: 44.98,
  groundSamplePoints: [[4.052,-3.934],[3.093,-4.686],[5.011,-3.182],[4.7,-4.761]],
  groundNapM: 1.99,
  parts: [
  {
    vertices: [
      [1.3,-4.375,-0.55],
      [-5.137,1.371,-0.55],
      [-1.299,4.378,-0.55],
      [4.303,-0.622,-0.55],
      [4.899,-1.191,-0.55],
      [5.137,-1.369,-0.55],
      [-4.664,1.742,-0.55],
      [1.497,-4.221,-0.55],
      [4.899,-1.191,8.489],
      [4.303,-0.622,8.482],
      [5.137,-1.369,8.491],
      [1.497,-4.221,12.948],
      [1.497,-4.221,8.462],
      [-4.664,1.742,8.398],
      [-4.664,1.742,13.103],
      [-1.299,4.378,8.425],
      [1.3,-4.375,12.91],
      [-5.137,1.371,13.011],
    ],
    faces: [
      [7,2,3],
      [7,3,4],
      [4,5,7],
      [6,0,1],
      [2,7,6],
      [0,6,7],
      [3,9,4],
      [8,4,9],
      [4,8,5],
      [10,5,8],
      [13,14,11],
      [11,12,13],
      [6,13,2],
      [15,2,13],
      [12,0,7],
      [12,11,16],
      [0,12,16],
      [2,15,3],
      [9,3,15],
      [16,1,0],
      [1,16,17],
      [1,17,13],
      [13,6,1],
      [14,13,17],
      [12,7,5],
      [5,10,12],
      [16,11,14],
      [14,17,16],
      [15,13,12],
      [8,9,12],
      [12,10,8],
      [15,12,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.301,-4.375],[5.138,-1.368]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.59,0.529],[3.78,5.28,0.529],[6.29,7.78,0.529]],
    depth: 0.41,
    arch: 0,
    crown: 8.42,
    sill: false,
    ledge: 3.11,
  },
  {
    line: [[-1.299,4.379],[-5.137,1.372]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.58,0.529],[3.77,5.25,0.529],[6.26,7.74,0.529]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "korte-keizersdwarsstraat-14-amsterdam",
  name: "Korte Keizersdwarsstraat 14 (Amsterdam)",
  description: "Korte Keizersdwarsstraat 14 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004073?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
