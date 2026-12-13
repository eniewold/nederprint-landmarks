// Begijnhof 19 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175516",
  origin: [121138.98,486997.61],
  groundHeight: 43.111,
  groundSamplePoints: [[2.138,-4.461],[2.995,-4.052],[1.28,-4.87],[2.59,-5.409]],
  groundNapM: 0.121,
  parts: [
  {
    vertices: [
      [-3.268,2.379,-0.55],
      [0.137,4.071,-0.55],
      [3.27,-2.435,-0.55],
      [-0.16,-4.071,-0.55],
      [1.603,-3.23,-0.55],
      [-1.347,3.334,-0.55],
      [-1.347,3.334,14.03],
      [-3.268,2.379,10.769],
      [0.137,4.071,11.446],
      [3.27,-2.435,11.229],
      [-0.16,-4.071,11.136],
      [1.603,-3.23,14.107],
    ],
    faces: [
      [4,3,0],
      [2,5,1],
      [5,2,4],
      [5,4,0],
      [0,7,5],
      [6,5,7],
      [5,6,8],
      [8,1,5],
      [1,8,9],
      [9,2,1],
      [7,0,3],
      [3,10,7],
      [9,4,2],
      [4,9,11],
      [10,3,4],
      [4,11,10],
      [8,6,9],
      [11,9,6],
      [7,11,6],
      [11,7,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.158,-4.06],[3.272,-2.425]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,4.36,0.72],[5.44,7.95,0.58],[8.85,11.36,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 12.0,
    sill: true,
    ledge: 4.88,
    top: {"center":1.9,"width":2.72,"peak":14.39,"eave":11.85,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "begijnhof-19-amsterdam",
  name: "Begijnhof 19 (Amsterdam)",
  description: "Begijnhof 19 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002499?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
