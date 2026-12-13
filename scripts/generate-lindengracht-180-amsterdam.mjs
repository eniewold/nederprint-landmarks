// Lindengracht 180 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172511",
  origin: [120727.8,488165.3],
  groundHeight: 43.413,
  groundSamplePoints: [[1.47,-6.684],[0.117,-7.009],[2.824,-6.359],[1.715,-7.705]],
  groundNapM: 0.423,
  parts: [
  {
    vertices: [
      [3.862,-4.711,-0.55],
      [-1.55,-6.01,-0.55],
      [-3.888,4.257,-0.55],
      [-0.701,4.981,-0.55],
      [-0.95,6.076,-0.55],
      [1.29,6.587,-0.55],
      [-1.841,4.722,-0.55],
      [1.967,3.617,-0.55],
      [3.862,-4.711,15.959],
      [1.967,3.617,15.889],
      [-1.55,-6.01,15.891],
      [-0.95,6.076,13.373],
      [-0.701,4.981,15.231],
      [1.29,6.587,13.399],
      [1.967,3.617,18.439],
      [-1.841,4.722,15.831],
      [-1.841,4.722,15.218],
      [-3.888,4.257,15.805],
      [-1.103,4.508,15.842],
    ],
    faces: [
      [1,2,6],
      [3,4,5],
      [1,7,0],
      [7,6,3],
      [7,3,5],
      [6,7,1],
      [7,9,0],
      [8,0,9],
      [10,1,0],
      [0,8,10],
      [11,4,3],
      [3,12,11],
      [4,11,5],
      [13,5,11],
      [5,13,7],
      [9,7,13],
      [14,9,13],
      [2,17,16],
      [16,6,2],
      [15,16,17],
      [9,14,18],
      [15,18,16],
      [17,2,1],
      [1,10,17],
      [6,16,3],
      [12,3,16],
      [18,15,17],
      [8,9,10],
      [17,10,18],
      [18,10,9],
      [13,11,12],
      [18,14,12],
      [12,16,18],
      [13,12,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.551,-6.021],[3.862,-4.722]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.01,0.599],[4.2,6.2,0.599],[7.21,9.21,0.599],[10.22,12.21,0.599],[13.22,15.22,0.599]],
    depth: 0.41,
    arch: 0,
    crown: 15.86,
    sill: false,
    ledge: 3.53,
  },
  {
    line: [[-0.702,4.97],[-3.888,4.245]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.99,0.72],[4.18,6.16,0.65],[7.17,9.16,0.65],[10.17,12.15,0.65],[13.16,15.14,0.65]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "lindengracht-180-amsterdam",
  name: "Lindengracht 180 (Amsterdam)",
  description: "Lindengracht 180 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_06-23-16_01230/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004184?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
