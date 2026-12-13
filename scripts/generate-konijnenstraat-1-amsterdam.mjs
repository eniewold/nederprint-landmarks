// Konijnenstraat 1 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173915",
  origin: [120568.47,487174.31],
  groundHeight: 43.441,
  groundSamplePoints: [[-3.709,-1.57],[-3.25,-2.641],[-4.168,-0.499],[-4.674,-1.984]],
  groundNapM: 0.451,
  parts: [
  {
    vertices: [
      [-1.549,-3.193,-0.55],
      [-3.387,1.09,-0.55],
      [1.581,3.169,-0.55],
      [3.379,-1.13,-0.55],
      [-3.097,0.416,-0.55],
      [1.747,2.772,-0.55],
      [-2.347,-1.334,-0.55],
      [2.577,0.787,-0.55],
      [-1.549,-3.193,9.528],
      [3.379,-1.13,9.476],
      [-3.097,0.416,11.107],
      [-2.347,-1.334,11.068],
      [2.577,0.787,12.089],
      [2.577,0.787,11.251],
      [-2.347,-1.334,12.072],
      [1.581,3.169,15.338],
      [-3.387,1.09,15.39],
      [-3.097,0.416,14.466],
      [1.747,2.772,11.296],
      [1.747,2.772,14.796],
    ],
    faces: [
      [5,1,2],
      [6,3,0],
      [7,4,5],
      [1,5,4],
      [3,6,7],
      [4,7,6],
      [9,0,3],
      [0,9,8],
      [11,4,6],
      [4,11,10],
      [11,14,13],
      [12,13,14],
      [1,16,15],
      [15,2,1],
      [10,1,4],
      [10,17,16],
      [1,10,16],
      [17,10,18],
      [18,19,17],
      [2,15,18],
      [18,5,2],
      [19,18,15],
      [13,12,9],
      [3,7,9],
      [13,9,7],
      [5,18,13],
      [13,7,5],
      [8,6,0],
      [11,8,14],
      [6,8,11],
      [17,15,16],
      [15,17,19],
      [10,11,13],
      [13,18,10],
      [12,8,9],
      [8,12,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.387,1.104],[-1.55,-3.18]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.9,0.72],[4.98,7.08,0.58],[7.98,10.08,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 10.72,
    sill: true,
    ledge: 4.42,
  },
];

await canalBuilding(survey, facades, {
  slug: "konijnenstraat-1-amsterdam",
  name: "Konijnenstraat 1 (Amsterdam)",
  description: "Konijnenstraat 1 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004030?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
