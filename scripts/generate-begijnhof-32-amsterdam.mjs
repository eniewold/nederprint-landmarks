// Begijnhof 32 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175500",
  origin: [121113.41,486929.5],
  groundHeight: 43.227,
  groundSamplePoints: [[4.563,3.968],[5.572,4.258],[5.041,2.304],[5.518,0.64]],
  groundNapM: 0.237,
  parts: [
  {
    vertices: [
      [-3.702,1.705,-0.55],
      [2.786,5.25,-0.55],
      [4.695,-1.407,-0.55],
      [-4.21,-5.095,-0.55],
      [3.67,2.167,-0.55],
      [-3.93,-1.346,-0.55],
      [2.786,5.25,9.341],
      [-3.702,1.705,9.822],
      [3.67,2.167,13.615],
      [-3.93,-1.346,13.401],
      [-4.21,-5.095,8.875],
      [4.695,-1.407,8.591],
    ],
    faces: [
      [0,1,4],
      [5,2,3],
      [4,5,0],
      [5,4,2],
      [0,7,6],
      [6,1,0],
      [1,6,4],
      [8,4,6],
      [10,5,3],
      [5,10,9],
      [7,0,5],
      [5,9,7],
      [11,3,2],
      [3,11,10],
      [4,8,11],
      [11,2,4],
      [6,7,9],
      [9,8,6],
      [10,8,9],
      [8,10,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.698,-1.396],[2.788,5.26]],
    margin: 0.44,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.09,0.533],[4.28,6.28,0.533],[7.29,9.28,0.533]],
    depth: 0.41,
    arch: 0,
    crown: 9.92,
    sill: false,
    ledge: 3.61,
    top: {"center":3.46,"width":5.84,"peak":13.45,"eave":9.77,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "begijnhof-32-amsterdam",
  name: "Begijnhof 32 (Amsterdam)",
  description: "Begijnhof 32 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 3 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002499?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
