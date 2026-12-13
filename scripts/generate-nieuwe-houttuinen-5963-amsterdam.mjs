// Nieuwe Houttuinen 59–63 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176713",
  origin: [120873.28,488565.31],
  groundHeight: 45.447,
  groundSamplePoints: [[4.126,4.455],[2.257,6.19],[5.995,2.72],[4.841,5.225]],
  groundNapM: 2.457,
  parts: [
  {
    vertices: [
      [-6.955,0.015,-0.55],
      [-0.53,6.939,-0.55],
      [6.946,-0.001,-0.55],
      [0.52,-6.923,-0.55],
      [2.125,4.473,-0.55],
      [5.923,0.948,-0.55],
      [-0.53,6.939,8.396],
      [-6.955,0.015,8.388],
      [5.923,0.948,8.468],
      [5.923,0.948,5.763],
      [4.713,-0.296,5.839],
      [4.713,-0.296,8.467],
      [6.946,-0.001,8.48],
      [1.018,2.603,8.428],
      [1.018,2.603,5.776],
      [2.125,4.473,5.675],
      [2.125,4.473,8.426],
      [0.52,-6.923,8.472],
    ],
    faces: [
      [0,1,4],
      [3,5,2],
      [4,3,0],
      [3,4,5],
      [7,1,0],
      [1,7,6],
      [8,9,10],
      [10,11,8],
      [9,8,12],
      [2,5,9],
      [9,12,2],
      [15,16,14],
      [13,14,16],
      [1,6,15],
      [15,4,1],
      [16,15,6],
      [7,0,3],
      [3,17,7],
      [2,12,17],
      [17,3,2],
      [4,15,5],
      [9,5,15],
      [14,13,10],
      [11,10,13],
      [12,8,11],
      [6,7,13],
      [13,16,6],
      [17,12,11],
      [17,13,7],
      [17,11,13],
      [9,15,14],
      [14,10,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[6.946,-0.004],[-0.53,6.935]],
    margin: 0.44,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.53,0.697],[3.72,5.15,0.65],[6.16,7.59,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 8.23,
    sill: false,
    ledge: 3.05,
  },
  {
    line: [[-6.955,0.012],[0.521,-6.927]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,2.57,0.697],[3.76,5.24,0.65],[6.25,7.72,0.65]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "nieuwe-houttuinen-5963-amsterdam",
  name: "Nieuwe Houttuinen 59–63 (Amsterdam)",
  description: "Nieuwe Houttuinen 59–63 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 3 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005454?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
