// Begijnhof 18 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175517",
  origin: [121143.33,486999.89],
  groundHeight: 43.161,
  groundSamplePoints: [[2.2,-4.282],[0.871,-5.04],[3.528,-3.524],[2.72,-5.193]],
  groundNapM: 0.171,
  parts: [
  {
    vertices: [
      [-4.213,1.791,-0.55],
      [1.265,4.476,-0.55],
      [4.185,-1.603,-0.55],
      [-1.129,-4.636,-0.55],
      [-2.751,-1.254,-0.55],
      [2.711,1.465,-0.55],
      [-4.213,1.791,9.281],
      [-2.751,-1.254,14.222],
      [-1.129,-4.636,8.467],
      [1.265,4.476,9.236],
      [4.185,-1.603,8.898],
      [2.711,1.465,14.122],
    ],
    faces: [
      [5,0,1],
      [4,2,3],
      [0,5,4],
      [2,4,5],
      [6,0,4],
      [4,7,6],
      [8,4,3],
      [4,8,7],
      [0,6,9],
      [9,1,0],
      [8,3,2],
      [2,10,8],
      [1,9,5],
      [11,5,9],
      [5,11,10],
      [10,2,5],
      [6,7,9],
      [11,9,7],
      [8,11,7],
      [11,8,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.126,-4.625],[4.187,-1.593]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.9,0.641],[4.09,5.89,0.641],[6.9,8.69,0.641]],
    depth: 0.41,
    arch: 0,
    crown: 9.33,
    sill: false,
    ledge: 3.42,
  },
];

await canalBuilding(survey, facades, {
  slug: "begijnhof-18-amsterdam",
  name: "Begijnhof 18 (Amsterdam)",
  description: "Begijnhof 18 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002499?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
