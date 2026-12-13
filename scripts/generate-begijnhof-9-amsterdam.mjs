// Begijnhof 9 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175640",
  origin: [121169.35,486990.99],
  groundHeight: 43.152,
  groundSamplePoints: [[-5.812,0.468],[-5.926,-0.446],[-5.698,1.381],[-6.854,0.598]],
  groundNapM: 0.162,
  parts: [
  {
    vertices: [
      [-4.247,2.118,-0.55],
      [4.661,1.732,-0.55],
      [3.933,-2.358,-0.55],
      [-4.703,-1.537,-0.55],
      [4.52,0.946,-0.55],
      [3.745,1.772,-0.55],
      [4.52,0.946,7.712],
      [4.661,1.732,7.334],
      [4.52,0.946,9.462],
      [3.78,1.01,7.719],
      [3.78,1.01,9.469],
      [-4.703,-1.537,9.595],
      [3.933,-2.358,9.505],
      [3.745,1.772,9.462],
      [3.745,1.772,7.361],
      [-4.247,2.118,9.55],
    ],
    faces: [
      [5,2,3],
      [3,0,5],
      [5,1,4],
      [2,5,4],
      [1,7,4],
      [6,4,7],
      [9,10,8],
      [8,6,9],
      [12,3,2],
      [3,12,11],
      [0,15,14],
      [14,5,0],
      [13,14,15],
      [5,14,7],
      [7,1,5],
      [15,0,3],
      [3,11,15],
      [6,8,12],
      [2,4,6],
      [6,12,2],
      [14,13,9],
      [10,9,13],
      [6,7,14],
      [14,9,6],
      [12,8,10],
      [15,11,10],
      [10,13,15],
      [12,10,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.244,2.128],[-4.7,-1.527]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.96,0.72],[4.15,6.01,0.65],[7.02,8.88,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 9.52,
    sill: false,
    ledge: 3.48,
  },
  {
    line: [[3.935,-2.347],[4.663,1.743]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.92,0.72],[4.11,5.94,0.65],[6.95,8.77,0.65]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "begijnhof-9-amsterdam",
  name: "Begijnhof 9 (Amsterdam)",
  description: "Begijnhof 9 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002499?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
