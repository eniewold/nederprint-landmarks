// Pand 12180106 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180106",
  origin: [121165.77,488154.46],
  groundHeight: 44.68,
  groundSamplePoints: [[-3.276,2.155],[-2.312,3.24],[-4.24,1.07],[-4.061,2.853]],
  groundNapM: 1.69,
  parts: [
  {
    vertices: [
      [-0.338,3.421,-0.55],
      [4.249,0.852,-0.55],
      [0.25,-3.408,-0.55],
      [-4.194,-0.917,-0.55],
      [4.249,0.852,7.233],
      [-0.338,3.421,7.258],
      [0.25,-3.408,7.221],
      [-4.194,-0.917,7.245],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,4],
      [4,1,0],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
      [6,3,2],
      [3,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.339,3.428],[-4.195,-0.911]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.86,0.618],[4.94,6.57,0.58]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[0.25,-3.401],[4.247,0.859]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.84,0.621],[4.92,6.55,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12180106-amsterdam",
  name: "Pand 12180106 (Amsterdam)",
  description: "Pand 12180106 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
