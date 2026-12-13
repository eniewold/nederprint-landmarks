// Lindengracht 61 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176369",
  origin: [120876.84,488159.47],
  groundHeight: 43.391,
  groundSamplePoints: [[-1.889,7.557],[-3.27,7.193],[-0.508,7.922],[-2.157,8.573]],
  groundNapM: 0.401,
  parts: [
  {
    vertices: [
      [-4.307,5.535,-0.55],
      [1.216,6.992,-0.55],
      [4.311,-5.559,-0.55],
      [-1.234,-6.928,-0.55],
      [3.398,-1.857,-0.55],
      [1.553,-6.24,-0.55],
      [-1.667,-5.17,-0.55],
      [-2.096,-3.43,-0.55],
      [-4.307,5.535,15.276],
      [-2.096,-3.43,4.284],
      [-2.096,-3.43,15.239],
      [-0.329,-3.413,4.305],
      [-0.329,-3.413,15.243],
      [3.398,-1.857,15.261],
      [3.398,-1.857,4.267],
      [1.216,6.992,15.298],
      [-1.667,-5.17,11.07],
      [-1.667,-5.17,4.382],
      [-1.234,-6.928,10.923],
      [4.311,-5.559,4.476],
      [1.553,-6.24,4.479],
      [1.553,-6.24,10.9],
    ],
    faces: [
      [4,2,5],
      [5,3,6],
      [4,0,1],
      [7,4,5],
      [5,6,7],
      [0,4,7],
      [9,0,7],
      [9,10,8],
      [0,9,8],
      [10,9,11],
      [11,12,10],
      [1,15,14],
      [14,4,1],
      [13,14,15],
      [13,11,14],
      [11,13,12],
      [0,8,1],
      [15,1,8],
      [17,6,3],
      [17,18,16],
      [18,17,3],
      [4,14,2],
      [19,2,14],
      [19,5,2],
      [5,19,20],
      [20,3,5],
      [20,21,18],
      [3,20,18],
      [17,16,21],
      [21,20,17],
      [9,7,6],
      [6,17,9],
      [12,13,15],
      [8,10,12],
      [12,15,8],
      [16,18,21],
      [19,14,20],
      [17,20,11],
      [11,9,17],
      [11,20,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.217,6.981],[-4.306,5.523]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.88,0.611],[4.07,5.95,0.611],[6.96,8.83,0.611],[9.84,11.72,0.611],[12.73,14.6,0.611]],
    depth: 0.41,
    arch: 0,
    crown: 15.24,
    sill: false,
    ledge: 3.4,
  },
];

await canalBuilding(survey, facades, {
  slug: "lindengracht-61-amsterdam",
  name: "Lindengracht 61 (Amsterdam)",
  description: "Lindengracht 61 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004184?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
