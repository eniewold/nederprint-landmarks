// Baanbrugsteeg 2–4 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012171279",
  origin: [120792.69,488545.73],
  groundHeight: 43.801,
  groundSamplePoints: [[3.578,-5.605],[4.78,-4.324],[2.375,-6.885],[4.343,-6.324]],
  groundNapM: 0.811,
  parts: [
  {
    vertices: [
      [0.19,-7.237,-0.55],
      [-6.379,-1.084,-0.55],
      [-1.386,4.23,-0.55],
      [-0.947,3.847,-0.55],
      [4.731,-2.402,-0.55],
      [-1.386,4.23,6.578],
      [-6.379,-1.084,6.629],
      [-0.947,3.847,6.576],
      [4.731,-2.402,6.553],
      [0.19,-7.237,6.599],
    ],
    faces: [
      [3,1,2],
      [0,3,4],
      [3,0,1],
      [5,2,1],
      [1,6,5],
      [2,5,7],
      [7,3,2],
      [3,7,8],
      [8,4,3],
      [4,8,0],
      [9,0,8],
      [9,1,0],
      [1,9,6],
      [7,5,6],
      [9,8,7],
      [7,6,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.189,-7.241],[4.999,-2.12]],
    margin: 0.44,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.98,0.541],[4.17,5.88,0.541]],
    depth: 0.41,
    arch: 0,
    crown: 6.52,
    sill: false,
    ledge: 3.5,
  },
  {
    line: [[4.999,-2.12],[0.912,1.939]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.98,0.615],[4.17,5.88,0.615]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-1.386,4.227],[-6.379,-1.087]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,3.0,0.56],[4.19,5.91,0.56]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "baanbrugsteeg-24-amsterdam",
  name: "Baanbrugsteeg 2–4 (Amsterdam)",
  description: "Baanbrugsteeg 2–4 in Amsterdam. 3 uitgewerkte gevels. De eerste gevel heeft 3 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002771?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/","https://api.pdok.nl/kadaster/bgt/ogc/v1/collections/pand"],
});
