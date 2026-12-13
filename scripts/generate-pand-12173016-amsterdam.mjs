// Pand 12173016 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173016",
  origin: [120755.62,488569.44],
  groundHeight: 44.213,
  groundSamplePoints: [[-0.909,2.702],[-1.675,3.42],[-1.117,2.481],[-1.883,3.199]],
  groundNapM: 1.223,
  parts: [
  {
    vertices: [
      [0.787,-2.596,-0.55],
      [-3.025,1.001,-0.55],
      [-1.683,2.184,-0.55],
      [-0.546,1.117,-0.55],
      [0.285,2.004,-0.55],
      [2.732,-0.307,-0.55],
      [-0.546,1.117,13.057],
      [-1.683,2.184,13.02],
      [0.285,2.004,13.107],
      [-3.025,1.001,12.943],
      [0.787,-2.596,13.067],
      [2.732,-0.307,13.187],
    ],
    faces: [
      [3,1,2],
      [3,4,5],
      [1,3,0],
      [3,5,0],
      [2,7,3],
      [6,3,7],
      [6,4,3],
      [4,6,8],
      [9,1,0],
      [0,10,9],
      [1,9,2],
      [7,2,9],
      [5,11,10],
      [10,0,5],
      [4,8,5],
      [11,5,8],
      [9,10,6],
      [6,7,9],
      [11,8,6],
      [11,6,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.025,1.001],[0.787,-2.596]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.51,0.569],[4.59,6.56,0.569],[7.46,9.44,0.569],[10.34,12.31,0.569]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12173016-amsterdam",
  name: "Pand 12173016 (Amsterdam)",
  description: "Pand 12173016 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
