// Gordijnensteeg 2 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177945",
  origin: [121761.92,487358.67],
  groundHeight: 43.798,
  groundSamplePoints: [[4.207,-1.741],[4.657,-0.418],[3.757,-3.063],[5.201,-2.079]],
  groundNapM: 0.808,
  parts: [
  {
    vertices: [
      [2.029,-3.951,-0.55],
      [-4.06,-1.132,-0.55],
      [-1.73,3.908,-0.55],
      [3.83,1.338,-0.55],
      [-1.083,3.609,-0.55],
      [-3.342,-1.464,-0.55],
      [-1.083,3.609,13.615],
      [-1.083,3.609,2.903],
      [-1.73,3.908,13.111],
      [3.83,1.338,2.858],
      [-4.06,-1.132,12.491],
      [-3.342,-1.464,2.832],
      [-3.342,-1.464,13.051],
      [2.029,-3.951,2.783],
    ],
    faces: [
      [1,2,4],
      [5,3,0],
      [5,1,4],
      [3,5,4],
      [2,8,7],
      [7,4,2],
      [6,7,8],
      [4,7,9],
      [9,3,4],
      [11,1,5],
      [11,12,10],
      [1,11,10],
      [7,6,12],
      [12,11,7],
      [3,9,13],
      [13,0,3],
      [10,2,1],
      [2,10,8],
      [13,5,0],
      [5,13,11],
      [12,6,10],
      [8,10,6],
      [9,7,11],
      [11,13,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.029,-3.951],[3.829,1.339]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.12,0.601]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "gordijnensteeg-2-amsterdam",
  name: "Gordijnensteeg 2 (Amsterdam)",
  description: "Gordijnensteeg 2 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003724?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
