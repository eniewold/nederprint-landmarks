// Nieuwe Houttuinen 71–75 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176963",
  origin: [120858.32,488579.19],
  groundHeight: 45.432,
  groundSamplePoints: [[4.134,4.453],[2.265,6.188],[6.003,2.717],[4.848,5.222]],
  groundNapM: 2.442,
  parts: [
  {
    vertices: [
      [6.953,-0.003,-0.55],
      [0.529,-6.926,-0.55],
      [-6.949,0.014,-0.55],
      [-0.524,6.936,-0.55],
      [1.958,4.633,-0.55],
      [5.929,0.948,-0.55],
      [-0.524,6.936,8.454],
      [-6.949,0.014,8.449],
      [0.529,-6.926,8.398],
      [0.994,2.726,8.433],
      [0.994,2.726,5.746],
      [1.958,4.633,5.668],
      [1.958,4.633,8.437],
      [6.953,-0.003,8.404],
      [5.313,-0.686,8.406],
      [5.313,-0.686,5.775],
      [5.929,0.948,8.411],
      [5.929,0.948,5.712],
    ],
    faces: [
      [2,3,4],
      [1,5,0],
      [4,1,2],
      [1,4,5],
      [7,3,2],
      [3,7,6],
      [8,2,1],
      [2,8,7],
      [11,12,10],
      [9,10,12],
      [3,6,11],
      [11,4,3],
      [12,11,6],
      [0,13,8],
      [8,1,0],
      [10,9,15],
      [14,15,9],
      [16,17,15],
      [15,14,16],
      [4,11,5],
      [17,5,11],
      [17,16,13],
      [0,5,17],
      [17,13,0],
      [10,15,17],
      [17,11,10],
      [6,7,9],
      [9,12,6],
      [13,16,14],
      [8,9,7],
      [8,13,14],
      [14,9,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[6.954,-0.007],[-0.523,6.933]],
    margin: 0.44,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.57,0.697],[3.76,5.05,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 5.69,
    sill: false,
    ledge: 3.09,
  },
  {
    line: [[-6.948,0.01],[0.529,-6.929]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,2.58,0.697],[3.77,5.24,0.65],[6.25,7.73,0.65]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "nieuwe-houttuinen-7175-amsterdam",
  name: "Nieuwe Houttuinen 71–75 (Amsterdam)",
  description: "Nieuwe Houttuinen 71–75 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 3 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005454?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
