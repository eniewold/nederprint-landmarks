// Haringpakkerssteeg 11 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178402",
  origin: [121620.15,487788.16],
  groundHeight: 44.504,
  groundSamplePoints: [[2.412,5.091],[3.004,4.508],[1.819,5.674],[3.148,5.84]],
  groundNapM: 1.514,
  parts: [
  {
    vertices: [
      [-2.796,-3.668,-0.55],
      [-1.105,1.522,-0.55],
      [0.28,5.297,-0.55],
      [2.65,2.965,-0.55],
      [0.111,-4.677,-0.55],
      [0.807,4.78,-0.55],
      [0.609,-3.181,-0.55],
      [-2.329,-2.235,-0.55],
      [-0.352,3.576,-0.55],
      [-2.329,-2.235,10.918],
      [-2.796,-3.668,6.974],
      [-0.352,3.576,10.876],
      [-0.352,3.576,9.748],
      [-1.105,1.522,10.89],
      [0.28,5.297,9.663],
      [0.111,-4.677,6.884],
      [0.609,-3.181,11.012],
      [2.65,2.965,10.967],
      [0.308,3.588,10.894],
      [0.308,3.588,9.944],
      [0.807,4.78,10.888],
      [0.807,4.78,9.903],
    ],
    faces: [
      [1,3,6],
      [6,4,0],
      [6,7,1],
      [5,8,2],
      [3,8,5],
      [7,6,0],
      [3,1,8],
      [10,7,0],
      [7,10,9],
      [12,8,1],
      [12,13,11],
      [13,12,1],
      [14,2,8],
      [8,12,14],
      [13,1,7],
      [7,9,13],
      [15,0,4],
      [0,15,10],
      [3,17,6],
      [16,6,17],
      [12,11,19],
      [18,19,11],
      [20,21,19],
      [19,18,20],
      [2,14,5],
      [21,5,14],
      [21,20,17],
      [3,5,21],
      [21,17,3],
      [6,16,15],
      [15,4,6],
      [12,19,21],
      [21,14,12],
      [9,16,13],
      [11,13,18],
      [17,20,18],
      [16,17,13],
      [17,18,13],
      [15,16,9],
      [9,10,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.65,2.963],[0.28,5.295]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.07,0.72],[4.26,6.24,0.65],[7.25,9.22,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 9.86,
    sill: false,
    ledge: 3.59,
  },
];

await canalBuilding(survey, facades, {
  slug: "haringpakkerssteeg-11-amsterdam",
  name: "Haringpakkerssteeg 11 (Amsterdam)",
  description: "Haringpakkerssteeg 11 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003338?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
