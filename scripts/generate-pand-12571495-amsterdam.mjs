// Pand 12571495 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012571495",
  origin: [121772.56,486614.48],
  groundHeight: 43.53,
  groundSamplePoints: [[-6.229,1.615],[-6.63,0.433],[-5.828,2.796],[-7.224,1.952]],
  groundNapM: 0.54,
  parts: [
  {
    vertices: [
      [1.67,2.312,-0.55],
      [5.891,0.362,-0.55],
      [4.599,-3.302,-0.55],
      [1.903,-2.709,-0.55],
      [1.819,-3.046,-0.55],
      [-5.751,-1.194,-0.55],
      [-5.678,-1.039,-0.55],
      [-4.148,3.532,-0.55],
      [-4.81,1.554,-0.55],
      [5.264,-1.415,-0.55],
      [1.819,-3.046,8.303],
      [1.903,-2.709,8.428],
      [-5.751,-1.194,8.096],
      [4.599,-3.302,8.524],
      [5.264,-1.415,9.242],
      [5.891,0.362,8.149],
      [1.67,2.312,7.71],
      [-4.148,3.532,7.927],
      [-4.81,1.554,9.137],
      [-5.678,-1.039,8.157],
    ],
    faces: [
      [6,4,5],
      [8,7,0],
      [0,1,9],
      [9,2,3],
      [4,6,3],
      [3,8,0],
      [0,9,3],
      [8,3,6],
      [3,11,10],
      [10,4,3],
      [12,5,4],
      [4,10,12],
      [11,3,2],
      [2,13,11],
      [9,14,13],
      [13,2,9],
      [1,15,9],
      [14,9,15],
      [0,16,1],
      [15,1,16],
      [17,7,8],
      [8,18,17],
      [7,17,16],
      [16,0,7],
      [12,6,5],
      [6,12,19],
      [19,8,6],
      [8,19,18],
      [11,13,14],
      [12,10,19],
      [14,18,11],
      [11,19,10],
      [19,11,18],
      [16,17,18],
      [14,15,16],
      [16,18,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.149,3.543],[-5.753,-1.182]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,4.42,0.543],[5.5,7.6,0.543]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12571495-amsterdam",
  name: "Pand 12571495 (Amsterdam)",
  description: "Pand 12571495 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
