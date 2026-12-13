// Reguliersdwarsstraat 47–49 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175804",
  origin: [121208.95,486622.1],
  groundHeight: 43.776,
  groundSamplePoints: [[-0.878,-4.459],[-2.298,-4.161],[0.542,-4.758],[-1.094,-5.487]],
  groundNapM: 0.786,
  parts: [
  {
    vertices: [
      [-2.897,-1.947,-0.55],
      [-3.304,-1.791,-0.55],
      [-2.293,3.737,-0.55],
      [3.47,2.525,-0.55],
      [2.242,-3.729,-0.55],
      [-3.029,-2.621,-0.55],
      [-0.54,-3.144,-0.55],
      [0.601,3.128,-0.55],
      [2.242,-3.729,8.054],
      [3.47,2.525,7.864],
      [-2.897,-1.947,8.412],
      [-3.029,-2.621,8.406],
      [-3.304,-1.791,7.783],
      [0.601,3.128,12.08],
      [-2.293,3.737,7.737],
      [-0.54,-3.144,12.141],
    ],
    faces: [
      [6,5,0],
      [0,1,2],
      [6,3,4],
      [7,6,0],
      [0,2,7],
      [3,6,7],
      [3,9,4],
      [8,4,9],
      [11,0,5],
      [0,11,10],
      [12,1,0],
      [0,10,12],
      [7,13,9],
      [9,3,7],
      [14,2,1],
      [1,12,14],
      [8,6,4],
      [6,8,15],
      [2,14,7],
      [13,7,14],
      [11,5,6],
      [6,15,11],
      [9,13,15],
      [15,8,9],
      [10,15,13],
      [10,14,12],
      [15,10,11],
      [14,10,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.441,-2.541],[2.24,-3.735]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.7,0.618],[3.89,5.5,0.618],[6.51,8.11,0.618]],
    depth: 0.41,
    arch: 0,
    crown: 8.75,
    sill: false,
    ledge: 3.22,
    top: {"center":2.9,"width":4.73,"peak":12.09,"eave":8.6,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "reguliersdwarsstraat-4749-amsterdam",
  name: "Reguliersdwarsstraat 47–49 (Amsterdam)",
  description: "Reguliersdwarsstraat 47–49 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2022/04/25/TMX7316010203-002542/pano_0002_000046/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004628?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
