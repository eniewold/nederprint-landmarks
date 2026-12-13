// Korsjespoortsteeg 9 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179591",
  origin: [121232.84,487819.94],
  groundHeight: 43.67,
  groundSamplePoints: [[4.192,5.789],[3.66,6.202],[4.725,5.376],[4.836,6.618]],
  groundNapM: 0.68,
  parts: [
  {
    vertices: [
      [-2.256,-5.509,-0.55],
      [-4.472,-3.979,-0.55],
      [2.301,5.533,-0.55],
      [4.431,3.882,-0.55],
      [-0.669,-3.28,-0.55],
      [-3.136,-2.101,-0.55],
      [3.546,4.568,-0.55],
      [3.546,4.568,10.962],
      [2.301,5.533,8.691],
      [-1.714,-2.78,11.026],
      [-1.714,-2.78,3.686],
      [-0.669,-3.28,3.682],
      [-0.669,-3.28,9.114],
      [4.431,3.882,9.089],
      [-3.136,-2.101,3.691],
      [-4.472,-3.979,3.788],
      [-2.256,-5.509,3.798],
      [-3.136,-2.101,8.789],
    ],
    faces: [
      [5,0,1],
      [4,5,2],
      [6,3,4],
      [0,5,4],
      [2,6,4],
      [2,8,6],
      [7,6,8],
      [12,10,11],
      [10,12,9],
      [6,7,13],
      [13,3,6],
      [3,13,11],
      [11,4,3],
      [12,11,13],
      [14,5,1],
      [1,15,14],
      [15,1,0],
      [0,16,15],
      [17,14,10],
      [10,9,17],
      [14,2,5],
      [14,17,8],
      [2,14,8],
      [4,11,0],
      [16,0,11],
      [7,9,13],
      [12,13,9],
      [7,17,9],
      [17,7,8],
      [14,15,10],
      [11,10,16],
      [16,10,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.429,3.896],[2.3,5.549]],
    margin: 0.42,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.46,0.72],[4.54,6.33,0.58],[7.23,9.03,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "korsjespoortsteeg-9-amsterdam",
  name: "Korsjespoortsteeg 9 (Amsterdam)",
  description: "Korsjespoortsteeg 9 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004041?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
