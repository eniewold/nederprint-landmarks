// Kalverstraat 101 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176766",
  origin: [121237.68,486995.43],
  groundHeight: 44.542,
  groundSamplePoints: [[-9.564,1.7],[-10.034,0.185],[-9.094,3.216],[-10.567,2.012]],
  groundNapM: 1.552,
  parts: [
  {
    vertices: [
      [7.857,-4.333,-0.55],
      [-9.217,-1.74,-0.55],
      [-7.405,4.245,-0.55],
      [-7.338,4.32,-0.55],
      [8.792,1.82,-0.55],
      [-7.644,-1.979,-0.55],
      [-7.945,2.461,-0.55],
      [-5.971,4.109,-0.55],
      [-7.644,-1.979,15.908],
      [7.857,-4.333,15.704],
      [-7.405,4.245,12.978],
      [-7.945,2.461,11.855],
      [-7.945,2.461,12.987],
      [-7.492,2.618,12.943],
      [-6.264,3.042,15.894],
      [-6.264,3.042,12.821],
      [-7.338,4.32,12.973],
      [-9.217,-1.74,11.554],
      [8.792,1.82,15.697],
      [-5.971,4.109,12.818],
      [-5.971,4.109,15.891],
    ],
    faces: [
      [6,5,1],
      [7,2,3],
      [0,7,4],
      [7,0,5],
      [2,7,6],
      [5,6,7],
      [9,5,0],
      [5,9,8],
      [11,2,6],
      [11,12,10],
      [2,11,10],
      [12,11,13],
      [15,13,14],
      [16,3,2],
      [2,10,16],
      [17,1,5],
      [5,8,17],
      [4,18,0],
      [9,0,18],
      [17,6,1],
      [6,17,11],
      [19,20,18],
      [4,7,19],
      [19,18,4],
      [20,19,15],
      [15,14,20],
      [3,16,19],
      [19,7,3],
      [13,17,8],
      [8,14,13],
      [17,13,11],
      [9,18,14],
      [14,8,9],
      [20,14,18],
      [13,15,10],
      [10,12,13],
      [19,16,15],
      [10,15,16],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-7.335,4.331],[-9.215,-1.73]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.5,0.656],[4.58,6.54,0.58],[7.44,9.41,0.58],[10.31,12.27,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 12.91,
    sill: true,
    ledge: 4.02,
    top: {"center":3.17,"width":5.27,"peak":15.9,"eave":12.76,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "kalverstraat-101-amsterdam",
  name: "Kalverstraat 101 (Amsterdam)",
  description: "Kalverstraat 101 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-30_05-16-46_01015/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003948?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
