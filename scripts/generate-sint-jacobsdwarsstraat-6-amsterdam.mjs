// Sint Jacobsdwarsstraat 6 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012253841",
  origin: [121497.01,487730.98],
  groundHeight: 44.207,
  groundSamplePoints: [[4.23,-0.654],[4.41,0.305],[4.05,-1.613],[5.262,-0.848]],
  groundNapM: 1.217,
  parts: [
  {
    vertices: [
      [-2.304,2.426,-0.55],
      [-2.328,2.257,-0.55],
      [3.265,1.498,-0.55],
      [3.177,0.903,-0.55],
      [3.09,0.917,-0.55],
      [2.543,-2.338,-0.55],
      [-3.152,-1.565,-0.55],
      [-2.57,2.463,-0.55],
      [3.177,0.903,9.048],
      [3.265,1.498,9.038],
      [3.09,0.917,9.048],
      [-3.152,-1.565,9.106],
      [2.543,-2.338,9.105],
      [-2.304,2.426,9.037],
      [-2.57,2.463,9.037],
      [-2.328,2.257,9.04],
    ],
    faces: [
      [4,2,3],
      [1,5,6],
      [1,7,0],
      [2,4,1],
      [7,1,6],
      [5,1,4],
      [2,9,3],
      [8,3,9],
      [3,10,4],
      [10,3,8],
      [12,6,5],
      [6,12,11],
      [4,10,5],
      [12,5,10],
      [7,14,13],
      [13,0,7],
      [14,7,6],
      [6,11,14],
      [1,15,9],
      [9,2,1],
      [0,13,1],
      [15,1,13],
      [8,9,10],
      [11,12,15],
      [13,14,15],
      [15,10,9],
      [11,15,14],
      [10,15,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.543,-2.323],[3.264,1.513]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.18,0.72],[4.26,5.87,0.58],[6.77,8.37,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 9.01,
    sill: true,
    ledge: 3.7,
  },
];

await canalBuilding(survey, facades, {
  slug: "sint-jacobsdwarsstraat-6-amsterdam",
  name: "Sint Jacobsdwarsstraat 6 (Amsterdam)",
  description: "Sint Jacobsdwarsstraat 6 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005012?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
