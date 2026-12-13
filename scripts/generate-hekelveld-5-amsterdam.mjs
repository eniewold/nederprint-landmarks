// Hekelveld 5 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180381",
  origin: [121517.49,487891.68],
  groundHeight: 43.93,
  groundSamplePoints: [[-3.794,-0.865],[-3.577,-1.927],[-4.01,0.196],[-4.823,-1.075]],
  groundNapM: 0.94,
  parts: [
  {
    vertices: [
      [-2.903,1.512,-0.55],
      [2.011,2.626,-0.55],
      [3.0,-1.394,-0.55],
      [-2.037,-2.733,-0.55],
      [2.585,-1.505,-0.55],
      [-2.286,-1.515,-0.55],
      [2.317,1.381,-0.55],
      [-2.691,0.47,-0.55],
      [2.011,2.626,7.42],
      [-2.903,1.512,7.809],
      [-2.691,0.47,9.952],
      [-2.286,-1.515,7.09],
      [-2.286,-1.515,14.031],
      [-2.037,-2.733,16.533],
      [2.317,1.381,9.997],
      [3.0,-1.394,5.967],
      [2.585,-1.505,5.914],
      [2.585,-1.505,15.809],
      [2.509,-0.965,14.71],
      [2.509,-0.965,6.686],
    ],
    faces: [
      [7,1,6],
      [6,2,4],
      [4,3,5],
      [1,7,0],
      [5,6,4],
      [6,5,7],
      [0,9,8],
      [8,1,0],
      [9,0,7],
      [7,10,9],
      [11,7,5],
      [7,11,10],
      [11,5,3],
      [11,13,12],
      [13,11,3],
      [1,8,6],
      [14,6,8],
      [6,14,15],
      [15,2,6],
      [16,3,4],
      [16,17,13],
      [3,16,13],
      [16,4,2],
      [2,15,16],
      [11,12,19],
      [18,19,12],
      [19,18,16],
      [17,16,18],
      [12,13,18],
      [17,18,13],
      [8,9,10],
      [10,14,8],
      [19,16,15],
      [14,10,11],
      [19,15,14],
      [14,11,19],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.904,1.527],[-2.038,-2.718]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.22,0.72],[4.3,5.94,0.58],[6.84,8.48,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 9.12,
    sill: true,
    ledge: 3.74,
  },
];

await canalBuilding(survey, facades, {
  slug: "hekelveld-5-amsterdam",
  name: "Hekelveld 5 (Amsterdam)",
  description: "Hekelveld 5 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003365?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
