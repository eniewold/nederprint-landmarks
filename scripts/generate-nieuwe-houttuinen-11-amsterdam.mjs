// Nieuwe Houttuinen 11 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176649",
  origin: [120944.11,488499.72],
  groundHeight: 45.433,
  groundSamplePoints: [[4.057,4.442],[3.121,5.311],[4.993,3.573],[4.772,5.212]],
  groundNapM: 2.443,
  parts: [
  {
    vertices: [
      [-1.181,-5.205,-0.55],
      [-5.041,-1.622,-0.55],
      [1.268,5.195,-0.55],
      [5.01,1.718,-0.55],
      [3.224,3.376,-0.55],
      [3.667,0.217,-0.55],
      [3.667,0.217,8.42],
      [3.667,0.217,5.819],
      [2.209,1.592,5.735],
      [2.209,1.592,8.418],
      [-1.181,-5.205,8.41],
      [1.268,5.195,8.417],
      [-5.041,-1.622,8.403],
      [5.01,1.718,5.765],
      [3.224,3.376,5.663],
      [3.224,3.376,8.42],
    ],
    faces: [
      [5,2,4],
      [4,3,5],
      [5,0,1],
      [2,5,1],
      [8,9,7],
      [6,7,9],
      [7,6,10],
      [0,5,7],
      [7,10,0],
      [12,2,1],
      [2,12,11],
      [4,14,3],
      [13,3,14],
      [14,15,8],
      [9,8,15],
      [12,1,0],
      [0,10,12],
      [3,13,5],
      [7,5,13],
      [2,11,14],
      [14,4,2],
      [15,14,11],
      [14,8,13],
      [7,13,8],
      [10,6,9],
      [11,12,9],
      [9,15,11],
      [10,9,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.01,1.715],[1.267,5.191]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.58,0.555],[3.77,5.08,0.555]],
    depth: 0.41,
    arch: 0,
    crown: 5.72,
    sill: false,
    ledge: 3.1,
    top: {"center":2.55,"width":4.03,"peak":8.42,"eave":5.57,"form":"tuit","depth":0.17},
  },
  {
    line: [[-5.04,-1.625],[-1.18,-5.208]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.58,0.571],[3.77,5.24,0.571],[6.25,7.73,0.571]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "nieuwe-houttuinen-11-amsterdam",
  name: "Nieuwe Houttuinen 11 (Amsterdam)",
  description: "Nieuwe Houttuinen 11 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005454?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
