// Blankenstraat 390 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012247365",
  origin: [123985.24,487050.78],
  groundHeight: 44.177,
  groundSamplePoints: [[-3.666,-3.64],[-2.771,-4.546],[-4.562,-2.734],[-4.413,-4.378]],
  groundNapM: 1.187,
  parts: [
  {
    vertices: [
      [0.919,4.478,-0.55],
      [4.492,0.859,-0.55],
      [-0.833,-4.376,-0.55],
      [-0.779,-4.429,-0.55],
      [-0.835,-4.483,-0.55],
      [-0.915,-4.501,-0.55],
      [-4.497,-0.878,-0.55],
      [3.255,2.112,-0.55],
      [1.636,-1.949,-0.55],
      [-0.915,-4.501,8.953],
      [-0.835,-4.483,8.954],
      [-0.779,-4.429,8.955],
      [-4.497,-0.878,8.97],
      [-0.833,-4.376,8.955],
      [1.636,-1.949,8.991],
      [0.919,4.478,9.049],
      [1.571,0.722,9.48],
      [1.571,0.722,9.017],
      [1.636,-1.949,9.363],
      [4.492,0.859,9.397],
      [3.255,2.112,9.489],
      [3.255,2.112,9.039],
    ],
    faces: [
      [8,7,1],
      [6,8,2],
      [2,3,4],
      [2,5,6],
      [8,0,7],
      [5,2,4],
      [0,8,6],
      [9,5,4],
      [4,10,9],
      [10,4,3],
      [3,11,10],
      [9,6,5],
      [6,9,12],
      [13,2,8],
      [8,14,13],
      [2,13,11],
      [11,3,2],
      [6,12,0],
      [15,0,12],
      [18,17,14],
      [17,18,16],
      [14,8,1],
      [14,19,18],
      [19,14,1],
      [17,16,21],
      [20,21,16],
      [0,15,21],
      [21,7,0],
      [21,20,19],
      [1,7,21],
      [21,19,1],
      [13,14,12],
      [10,11,13],
      [12,9,13],
      [21,15,17],
      [10,13,9],
      [12,17,15],
      [17,12,14],
      [16,18,19],
      [19,20,16],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.498,-0.879],[-0.915,-4.502]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.76,0.554],[3.95,5.61,0.554],[6.62,8.28,0.554]],
    depth: 0.41,
    arch: 0,
    crown: 8.92,
    sill: false,
    ledge: 3.28,
  },
];

await canalBuilding(survey, facades, {
  slug: "blankenstraat-390-12247365-amsterdam",
  name: "Blankenstraat 390 (Amsterdam)",
  description: "Blankenstraat 390 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002951?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
