// Begijnhof 8 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175638",
  origin: [121168.69,486987.25],
  groundHeight: 43.05,
  groundSamplePoints: [[-5.635,0.666],[-5.487,1.549],[-5.782,-0.217],[-6.67,0.839]],
  groundNapM: 0.06,
  parts: [
  {
    vertices: [
      [-4.01,2.198,-0.55],
      [4.558,1.388,-0.55],
      [3.919,-2.287,-0.55],
      [-4.601,-1.332,-0.55],
      [-4.31,0.403,-0.55],
      [4.231,-0.492,-0.55],
      [-4.01,2.198,7.224],
      [-4.31,0.403,9.777],
      [4.558,1.388,7.117],
      [4.231,-0.492,9.792],
      [-4.601,-1.332,7.143],
      [3.919,-2.287,7.066],
    ],
    faces: [
      [5,0,1],
      [4,2,3],
      [0,5,4],
      [2,4,5],
      [6,0,4],
      [4,7,6],
      [0,6,8],
      [8,1,0],
      [1,8,5],
      [9,5,8],
      [10,4,3],
      [4,10,7],
      [11,3,2],
      [3,11,10],
      [5,9,11],
      [11,2,5],
      [6,7,9],
      [9,8,6],
      [11,9,7],
      [7,10,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.008,2.209],[-4.598,-1.322]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.43,0.72],[3.62,4.96,0.65],[5.97,7.3,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 7.94,
    sill: false,
    ledge: 2.95,
  },
  {
    line: [[3.921,-2.277],[4.561,1.398]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.66,0.72],[4.85,7.23,0.65]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "begijnhof-8-amsterdam",
  name: "Begijnhof 8 (Amsterdam)",
  description: "Begijnhof 8 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002499?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
