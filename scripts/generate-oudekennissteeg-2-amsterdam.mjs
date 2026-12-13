// Oudekennissteeg 2 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177701",
  origin: [121741.28,487435.11],
  groundHeight: 44.39,
  groundSamplePoints: [[1.831,4.111],[0.256,4.816],[3.406,3.406],[2.26,5.07]],
  groundNapM: 1.4,
  parts: [
  {
    vertices: [
      [1.864,-4.286,-0.55],
      [-4.43,-1.449,-0.55],
      [-1.83,4.264,-0.55],
      [4.43,1.472,-0.55],
      [3.357,-0.935,-0.55],
      [-2.825,2.151,-0.55],
      [4.43,1.472,7.092],
      [-1.83,4.264,7.487],
      [-2.825,2.151,10.832],
      [-4.43,-1.449,6.371],
      [1.864,-4.286,6.717],
      [3.357,-0.935,10.868],
    ],
    faces: [
      [5,3,4],
      [4,0,1],
      [3,5,2],
      [5,4,1],
      [2,7,6],
      [6,3,2],
      [7,2,5],
      [5,8,7],
      [9,5,1],
      [5,9,8],
      [9,1,0],
      [0,10,9],
      [4,11,10],
      [10,0,4],
      [3,6,4],
      [11,4,6],
      [10,11,8],
      [8,9,10],
      [7,8,11],
      [11,6,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.429,1.469],[-1.871,4.289]],
    margin: 0.44,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,4.23,0.532],[5.31,7.24,0.532]],
    depth: 0.41,
    arch: 0.35,
    crown: 7.88,
    sill: true,
    ledge: 4.75,
  },
];

await canalBuilding(survey, facades, {
  slug: "oudekennissteeg-2-amsterdam",
  name: "Oudekennissteeg 2 (Amsterdam)",
  description: "Oudekennissteeg 2 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 3 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004770?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
