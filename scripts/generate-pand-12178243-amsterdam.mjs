// Pand 12178243 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178243",
  origin: [121591.95,487727.31],
  groundHeight: 44.616,
  groundSamplePoints: [[-2.583,-4.71],[-2.974,-4.508],[-2.192,-4.913],[-3.066,-5.643]],
  groundNapM: 1.626,
  parts: [
  {
    vertices: [
      [1.198,3.927,-0.55],
      [2.733,3.069,-0.55],
      [-1.181,-3.932,-0.55],
      [-2.743,-3.122,-0.55],
      [0.491,2.662,-0.55],
      [1.362,3.836,-0.55],
      [1.963,1.691,-0.55],
      [1.362,3.836,10.184],
      [1.362,3.836,6.168],
      [0.631,2.569,6.181],
      [0.631,2.569,9.415],
      [0.631,2.569,10.191],
      [0.491,2.662,6.098],
      [0.491,2.662,9.429],
      [2.733,3.069,10.195],
      [-2.743,-3.122,9.495],
      [-1.181,-3.932,9.343],
      [1.198,3.927,6.076],
      [1.963,1.691,9.279],
      [1.963,1.691,10.203],
    ],
    faces: [
      [3,6,2],
      [6,3,4],
      [4,0,5],
      [6,5,1],
      [6,4,5],
      [10,8,9],
      [10,11,7],
      [8,10,7],
      [12,13,9],
      [10,9,13],
      [8,7,14],
      [1,5,8],
      [8,14,1],
      [12,4,3],
      [12,15,13],
      [15,12,3],
      [16,3,2],
      [3,16,15],
      [0,17,5],
      [8,5,17],
      [17,0,4],
      [4,12,17],
      [6,18,2],
      [16,2,18],
      [19,10,18],
      [10,19,11],
      [1,14,18],
      [18,6,1],
      [19,18,14],
      [9,8,12],
      [17,12,8],
      [15,16,18],
      [10,13,15],
      [15,18,10],
      [7,11,14],
      [19,14,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.198,3.943],[-2.744,-3.107]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,2.92,0.608],[4.11,5.94,0.608],[6.95,8.77,0.608]],
    depth: 0.16,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12178243-amsterdam",
  name: "Pand 12178243 (Amsterdam)",
  description: "Pand 12178243 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 3 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
