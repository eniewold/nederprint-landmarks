// Leidsekruisstraat 26 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172335",
  origin: [120778.32,486302.81],
  groundHeight: 44.134,
  groundSamplePoints: [[4.804,-5.184],[4.191,-5.734],[5.418,-4.634],[4.103,-4.402]],
  groundNapM: 1.144,
  parts: [
  {
    vertices: [
      [1.976,-4.503,-0.55],
      [-4.862,3.213,-0.55],
      [-3.431,4.461,-0.55],
      [-1.557,2.394,-0.55],
      [-0.609,3.253,-0.55],
      [4.428,-2.303,-0.55],
      [-3.66,1.856,-0.55],
      [-1.598,2.438,-0.55],
      [3.324,-3.295,-0.55],
      [-1.598,2.438,3.816],
      [-3.431,4.461,3.811],
      [-0.609,3.253,8.021],
      [-1.557,2.394,10.373],
      [-1.598,2.438,10.375],
      [-4.862,3.213,4.008],
      [-3.66,1.856,4.014],
      [4.428,-2.303,7.759],
      [3.324,-3.295,10.487],
      [-3.66,1.856,7.245],
      [1.976,-4.503,7.283],
      [-1.683,2.415,3.824],
      [-1.683,2.415,10.521],
    ],
    faces: [
      [3,0,6],
      [6,1,2],
      [3,4,5],
      [0,3,8],
      [6,2,7],
      [8,3,5],
      [6,7,3],
      [2,10,7],
      [9,7,10],
      [3,12,11],
      [11,4,3],
      [9,13,12],
      [3,7,9],
      [9,12,3],
      [1,14,10],
      [10,2,1],
      [14,1,6],
      [6,15,14],
      [4,11,16],
      [16,5,4],
      [16,8,5],
      [8,16,17],
      [15,6,0],
      [15,19,18],
      [19,15,0],
      [20,21,13],
      [13,9,20],
      [15,18,20],
      [21,20,18],
      [19,0,8],
      [8,17,19],
      [10,14,15],
      [20,9,10],
      [10,15,20],
      [12,13,21],
      [16,11,12],
      [21,17,12],
      [16,12,17],
      [17,21,18],
      [18,19,17],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.975,-4.498],[4.428,-2.297]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,4.62,0.72],[5.7,8.02,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 8.66,
    sill: true,
    ledge: 5.14,
  },
];

await canalBuilding(survey, facades, {
  slug: "leidsekruisstraat-26-amsterdam",
  name: "Leidsekruisstraat 26 (Amsterdam)",
  description: "Leidsekruisstraat 26 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_05-25-22_01560/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004155?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
