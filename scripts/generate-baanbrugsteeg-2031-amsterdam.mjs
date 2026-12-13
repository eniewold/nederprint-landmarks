// Baanbrugsteeg 20–31 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172647",
  origin: [120787.6,488535.67],
  groundHeight: 43.826,
  groundSamplePoints: [[2.344,-2.288],[4.304,-0.196],[0.384,-4.381],[3.11,-3.006]],
  groundNapM: 0.836,
  parts: [
  {
    vertices: [
      [-5.264,-2.989,-0.55],
      [2.383,5.535,-0.55],
      [4.721,3.345,-0.55],
      [4.154,2.672,-0.55],
      [4.678,2.181,-0.55],
      [-2.561,-5.546,-0.55],
      [-1.899,-4.841,-0.55],
      [-4.545,-2.187,-0.55],
      [-5.264,-2.989,11.243],
      [-2.561,-5.546,11.073],
      [-4.545,-2.187,13.77],
      [-4.545,-2.187,11.268],
      [-1.899,-4.841,11.095],
      [-1.899,-4.841,13.798],
      [4.154,2.672,13.842],
      [4.721,3.345,13.846],
      [2.383,5.535,13.821],
      [4.678,2.181,13.847],
    ],
    faces: [
      [3,4,6],
      [6,5,0],
      [3,7,1],
      [1,2,3],
      [7,6,0],
      [6,7,3],
      [9,0,5],
      [0,9,8],
      [13,11,12],
      [11,13,10],
      [2,15,14],
      [14,3,2],
      [1,16,2],
      [15,2,16],
      [8,7,0],
      [7,8,11],
      [11,1,7],
      [11,10,16],
      [1,11,16],
      [3,14,4],
      [17,4,14],
      [6,12,9],
      [9,5,6],
      [4,17,12],
      [12,6,4],
      [13,12,17],
      [11,8,12],
      [9,12,8],
      [16,10,14],
      [14,15,16],
      [13,17,14],
      [13,14,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.265,-2.993],[-2.561,-5.55]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.59,0.72],[3.78,5.33,0.65],[6.34,7.89,0.65],[8.9,10.44,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 11.08,
    sill: false,
    ledge: 3.11,
  },
];

await canalBuilding(survey, facades, {
  slug: "baanbrugsteeg-2031-amsterdam",
  name: "Baanbrugsteeg 20–31 (Amsterdam)",
  description: "Baanbrugsteeg 20–31 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002771?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
