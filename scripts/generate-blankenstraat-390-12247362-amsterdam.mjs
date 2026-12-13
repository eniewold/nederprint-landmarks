// Blankenstraat 390 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012247362",
  origin: [123985.9,487058.57],
  groundHeight: 44.097,
  groundSamplePoints: [[-6.313,6.388],[-7.075,5.635],[-5.551,7.141],[-7.051,7.135]],
  groundNapM: 1.107,
  parts: [
  {
    vertices: [
      [6.888,-3.928,-0.55],
      [3.832,-6.931,-0.55],
      [-6.888,3.923,-0.55],
      [-3.84,6.934,-0.55],
      [4.75,-1.763,-0.55],
      [4.121,-6.648,-0.55],
      [6.616,-4.196,-0.55],
      [2.188,-4.62,8.955],
      [2.188,-4.62,3.105],
      [3.992,-2.608,3.178],
      [3.992,-2.608,3.986],
      [3.992,-2.608,8.949],
      [3.832,-6.931,8.928],
      [4.121,-6.648,3.169],
      [4.121,-6.648,8.927],
      [-3.84,6.934,9.069],
      [-6.888,3.923,9.081],
      [4.75,-1.763,4.414],
      [4.75,-1.763,8.947],
      [6.616,-4.196,3.268],
      [6.616,-4.196,4.44],
      [6.888,-3.928,4.586],
    ],
    faces: [
      [2,3,4],
      [4,0,6],
      [4,5,1],
      [1,2,4],
      [5,4,6],
      [10,11,7],
      [8,9,10],
      [10,7,8],
      [13,1,5],
      [13,14,12],
      [1,13,12],
      [8,7,13],
      [14,13,7],
      [2,16,15],
      [15,3,2],
      [12,2,1],
      [2,12,16],
      [17,18,11],
      [11,10,17],
      [10,9,19],
      [19,20,10],
      [4,17,0],
      [21,0,17],
      [3,15,17],
      [17,4,3],
      [18,17,15],
      [13,5,6],
      [6,19,13],
      [19,6,0],
      [19,21,20],
      [21,19,0],
      [12,14,7],
      [18,15,11],
      [16,12,7],
      [16,11,15],
      [16,7,11],
      [9,8,13],
      [13,19,9],
      [17,10,20],
      [20,21,17],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.84,6.933],[-6.889,3.922]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.8,0.72],[3.99,5.68,0.65],[6.69,8.39,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 9.03,
    sill: false,
    ledge: 3.32,
  },
];

await canalBuilding(survey, facades, {
  slug: "blankenstraat-390-12247362-amsterdam",
  name: "Blankenstraat 390 (Amsterdam)",
  description: "Blankenstraat 390 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002951?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
