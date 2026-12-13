// Begijnhof 6 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175644",
  origin: [121167.66,486980.24],
  groundHeight: 43.101,
  groundSamplePoints: [[-5.614,0.899],[-5.737,0.032],[-5.491,1.767],[-6.654,1.047]],
  groundNapM: 0.111,
  parts: [
  {
    vertices: [
      [4.482,1.077,-0.55],
      [4.022,-2.475,-0.55],
      [-4.527,-1.037,-0.55],
      [-4.033,2.435,-0.55],
      [-4.287,0.653,-0.55],
      [4.264,-0.601,-0.55],
      [4.482,1.077,7.545],
      [-4.033,2.435,7.647],
      [-4.287,0.653,10.266],
      [-4.527,-1.037,7.974],
      [4.022,-2.475,7.466],
      [4.264,-0.601,10.006],
    ],
    faces: [
      [0,4,3],
      [4,0,5],
      [5,1,2],
      [4,5,2],
      [3,7,6],
      [6,0,3],
      [7,3,4],
      [4,8,7],
      [10,2,1],
      [2,10,9],
      [0,6,5],
      [11,5,6],
      [5,11,10],
      [10,1,5],
      [9,4,2],
      [4,9,8],
      [6,7,11],
      [8,11,7],
      [10,8,9],
      [8,10,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.031,2.445],[-4.524,-1.026]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.67,0.72],[3.86,5.42,0.65],[6.43,8.0,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 8.64,
    sill: false,
    ledge: 3.19,
  },
  {
    line: [[3.897,-2.451],[4.484,1.087]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.54,0.72],[3.73,5.16,0.65],[6.17,7.61,0.65]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "begijnhof-6-amsterdam",
  name: "Begijnhof 6 (Amsterdam)",
  description: "Begijnhof 6 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002499?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
