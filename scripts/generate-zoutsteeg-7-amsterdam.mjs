// Zoutsteeg 7 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179222",
  origin: [121396.03,487475.53],
  groundHeight: 44.533,
  groundSamplePoints: [[1.628,4.748],[0.808,4.928],[2.448,4.568],[1.853,5.774]],
  groundNapM: 1.543,
  parts: [
  {
    vertices: [
      [-0.3,3.774,-0.55],
      [2.98,3.056,-0.55],
      [0.235,-3.91,-0.55],
      [-2.953,-2.958,-0.55],
      [-0.453,-3.705,-0.55],
      [-1.986,-3.247,-0.55],
      [-0.545,3.153,-0.55],
      [1.414,3.399,-0.55],
      [1.414,3.399,13.623],
      [-0.3,3.774,10.751],
      [2.98,3.056,10.739],
      [0.235,-3.91,12.354],
      [-0.545,3.153,15.723],
      [-0.545,3.153,10.624],
      [-2.953,-2.958,14.112],
      [-1.986,-3.247,11.027],
      [-1.986,-3.247,14.154],
      [-0.453,-3.705,13.647],
      [-0.042,3.111,15.769],
      [-0.042,3.111,11.439],
    ],
    faces: [
      [6,4,5],
      [5,3,6],
      [6,0,7],
      [7,1,2],
      [7,4,6],
      [4,7,2],
      [0,9,7],
      [8,7,9],
      [7,8,10],
      [10,1,7],
      [1,10,2],
      [11,2,10],
      [13,6,3],
      [13,14,12],
      [14,13,3],
      [15,3,5],
      [15,16,14],
      [3,15,14],
      [13,0,6],
      [0,13,9],
      [15,5,4],
      [4,17,15],
      [11,4,2],
      [4,11,17],
      [13,12,19],
      [18,19,12],
      [19,18,16],
      [16,15,19],
      [19,9,13],
      [19,15,17],
      [9,19,8],
      [19,17,8],
      [12,14,16],
      [16,18,12],
      [11,10,17],
      [8,17,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.979,3.07],[-0.301,3.789]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,4.23,0.72],[5.31,7.7,0.58],[8.6,10.98,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 11.62,
    sill: true,
    ledge: 4.75,
    top: {"center":1.68,"width":2.28,"peak":14.01,"eave":11.47,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "zoutsteeg-7-amsterdam",
  name: "Zoutsteeg 7 (Amsterdam)",
  description: "Zoutsteeg 7 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005575?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
