// Spaarpotsteeg 2 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175347",
  origin: [121302.89,487216.11],
  groundHeight: 43.814,
  groundSamplePoints: [[0.147,4.21],[1.348,4.195],[-1.053,4.224],[0.16,5.26]],
  groundNapM: 0.824,
  parts: [
  {
    vertices: [
      [-2.273,2.878,-0.55],
      [2.53,2.819,-0.55],
      [2.251,-2.924,-0.55],
      [-2.549,-2.812,-0.55],
      [-0.263,-2.866,-0.55],
      [0.222,2.847,-0.55],
      [0.222,2.847,11.136],
      [-2.273,2.878,7.263],
      [2.53,2.819,7.975],
      [-2.549,-2.812,7.683],
      [-0.263,-2.866,11.236],
      [2.251,-2.924,7.791],
    ],
    faces: [
      [0,4,3],
      [4,0,5],
      [5,1,2],
      [4,5,2],
      [0,7,5],
      [6,5,7],
      [5,6,8],
      [8,1,5],
      [7,0,3],
      [3,9,7],
      [9,3,4],
      [4,10,9],
      [1,8,11],
      [11,2,1],
      [11,4,2],
      [4,11,10],
      [9,6,7],
      [6,9,10],
      [11,8,10],
      [6,10,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.532,2.831],[-2.27,2.889]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,4.6,0.521],[5.68,7.98,0.521]],
    depth: 0.41,
    arch: 0.35,
    crown: 8.62,
    sill: true,
    ledge: 5.12,
    top: {"center":2.4,"width":3.72,"peak":11.1,"eave":8.47,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "spaarpotsteeg-2-amsterdam",
  name: "Spaarpotsteeg 2 (Amsterdam)",
  description: "Spaarpotsteeg 2 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004984?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
