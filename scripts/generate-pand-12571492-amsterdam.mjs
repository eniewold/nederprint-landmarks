// Pand 12571492 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012571492",
  origin: [121768.71,486599.53],
  groundHeight: 43.875,
  groundSamplePoints: [[-1.441,-5.156],[-2.444,-5.077],[-0.438,-5.234],[-1.523,-6.203]],
  groundNapM: 0.885,
  parts: [
  {
    vertices: [
      [0.672,-3.979,-0.55],
      [-3.34,-3.665,-0.55],
      [-0.539,4.141,-0.55],
      [3.297,3.476,-0.55],
      [0.68,-3.867,-0.55],
      [-0.957,2.977,-0.55],
      [0.179,4.017,-0.55],
      [1.638,3.764,-0.55],
      [-1.37,-3.819,-0.55],
      [0.68,-3.867,10.57],
      [3.297,3.476,11.124],
      [0.672,-3.979,10.511],
      [0.179,4.017,11.749],
      [0.179,4.017,11.404],
      [-0.539,4.141,11.834],
      [-0.957,2.977,11.796],
      [-0.957,2.977,10.196],
      [-0.387,2.626,11.364],
      [-0.387,2.626,11.711],
      [-3.34,-3.665,10.542],
      [-1.37,-3.819,13.895],
      [1.638,3.764,13.976],
    ],
    faces: [
      [6,5,2],
      [5,7,4],
      [7,3,4],
      [4,0,8],
      [5,8,1],
      [5,4,8],
      [7,5,6],
      [3,10,9],
      [9,4,3],
      [4,9,11],
      [11,0,4],
      [2,14,13],
      [13,6,2],
      [12,13,14],
      [15,16,17],
      [17,18,15],
      [16,2,5],
      [16,15,14],
      [2,16,14],
      [19,1,8],
      [8,20,19],
      [11,8,0],
      [8,11,20],
      [7,21,10],
      [10,3,7],
      [6,13,7],
      [21,7,13],
      [13,12,18],
      [18,17,13],
      [16,5,1],
      [1,19,16],
      [14,15,18],
      [18,12,14],
      [17,21,13],
      [17,16,19],
      [21,17,20],
      [17,19,20],
      [9,10,20],
      [20,11,9],
      [21,20,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.341,-3.653],[0.67,-3.967]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,4.23,0.72],[5.31,7.69,0.58],[8.59,10.97,0.58]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12571492-amsterdam",
  name: "Pand 12571492 (Amsterdam)",
  description: "Pand 12571492 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_03-28-47_02401/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
