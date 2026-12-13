// Vinkenstraat 69–71 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176450",
  origin: [120910.31,488392.48],
  groundHeight: 43.788,
  groundSamplePoints: [[5.743,6.185],[7.406,4.613],[4.08,7.758],[6.464,6.948]],
  groundNapM: 0.798,
  parts: [
  {
    vertices: [
      [-1.456,-8.321,-0.55],
      [-8.166,-2.072,-0.55],
      [1.488,8.354,-0.55],
      [8.141,2.062,-0.55],
      [0.936,-5.733,-0.55],
      [-5.671,0.622,-0.55],
      [-1.873,-7.932,-0.55],
      [8.141,2.062,11.971],
      [1.488,8.354,11.976],
      [-5.671,0.622,3.493],
      [-8.166,-2.072,3.52],
      [-5.671,0.622,11.848],
      [-1.456,-8.321,2.538],
      [0.936,-5.733,9.398],
      [-1.873,-7.932,2.521],
      [0.936,-5.733,11.842],
      [0.441,-5.257,11.843],
      [0.441,-5.257,9.399],
      [0.441,-5.257,3.439],
      [-1.873,-7.932,3.465],
      [-1.557,-7.566,3.461],
    ],
    faces: [
      [5,3,4],
      [4,0,6],
      [6,1,5],
      [3,5,2],
      [4,6,5],
      [2,8,7],
      [7,3,2],
      [9,5,1],
      [1,10,9],
      [9,2,5],
      [9,11,8],
      [2,9,8],
      [4,13,12],
      [12,0,4],
      [14,6,0],
      [0,12,14],
      [3,7,13],
      [13,4,3],
      [15,13,7],
      [15,17,13],
      [17,15,16],
      [17,9,18],
      [17,16,11],
      [9,17,11],
      [14,20,19],
      [17,18,20],
      [14,1,6],
      [14,19,10],
      [1,14,10],
      [7,8,16],
      [16,15,7],
      [11,16,8],
      [12,20,14],
      [20,12,13],
      [20,13,17],
      [18,9,20],
      [10,19,20],
      [10,20,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[8.142,2.059],[1.489,8.349]],
    margin: 0.44,
    bays: 4,
    entrance: 0,
    storeys: [[0.53,2.8,0.546],[3.99,5.75,0.546],[6.76,8.52,0.546],[9.53,11.29,0.546]],
    depth: 0.41,
    arch: 0,
    crown: 11.93,
    sill: false,
    ledge: 3.32,
  },
];

await canalBuilding(survey, facades, {
  slug: "vinkenstraat-6971-amsterdam",
  name: "Vinkenstraat 69–71 (Amsterdam)",
  description: "Vinkenstraat 69–71 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 4 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_06-23-16_00221/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005294?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
