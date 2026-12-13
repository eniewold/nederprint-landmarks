// Lijnbaansstraat 2 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012242759",
  origin: [120443.38,487006.34],
  groundHeight: 43.337,
  groundSamplePoints: [[2.552,-5.447],[3.646,-4.877],[1.458,-6.018],[3.037,-6.378]],
  groundNapM: 0.347,
  parts: [
  {
    vertices: [
      [-4.139,3.268,-0.55],
      [0.31,5.257,-0.55],
      [4.116,-3.122,-0.55],
      [-0.259,-5.403,-0.55],
      [-1.767,-2.033,-0.55],
      [2.218,1.055,-0.55],
      [-4.139,3.268,7.087],
      [-1.767,-2.033,6.115],
      [-1.767,-2.033,7.252],
      [0.542,0.779,6.128],
      [0.542,0.779,7.176],
      [-0.259,-5.403,6.047],
      [0.31,5.257,7.041],
      [4.116,-3.122,6.028],
      [2.218,1.055,6.112],
      [2.218,1.055,7.172],
    ],
    faces: [
      [5,0,1],
      [4,2,3],
      [0,5,4],
      [2,4,5],
      [7,0,4],
      [7,8,6],
      [0,7,6],
      [9,10,7],
      [8,7,10],
      [11,4,3],
      [4,11,7],
      [0,6,12],
      [12,1,0],
      [13,3,2],
      [3,13,11],
      [15,9,14],
      [9,15,10],
      [1,12,14],
      [14,5,1],
      [15,14,12],
      [5,14,13],
      [13,2,5],
      [6,8,10],
      [15,12,10],
      [6,10,12],
      [7,11,13],
      [14,9,13],
      [7,13,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.26,-5.391],[4.115,-3.109]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.73,0.536],[3.92,5.36,0.536]],
    depth: 0.41,
    arch: 0,
    crown: 6.0,
    sill: false,
    ledge: 3.25,
  },
];

await canalBuilding(survey, facades, {
  slug: "lijnbaansstraat-2-12242759-amsterdam",
  name: "Lijnbaansstraat 2 (Amsterdam)",
  description: "Lijnbaansstraat 2 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004181?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
