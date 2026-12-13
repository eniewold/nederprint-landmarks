// Elandsstraat 102–106 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012168946",
  origin: [120433.04,487051.48],
  groundHeight: 43.476,
  groundSamplePoints: [[2.875,-5.689],[4.389,-4.96],[1.361,-6.418],[3.331,-6.635]],
  groundNapM: 0.486,
  parts: [
  {
    vertices: [
      [5.318,-3.027,-0.55],
      [-0.738,-5.942,-0.55],
      [-5.071,2.468,-0.55],
      [-2.945,3.453,-0.55],
      [-3.76,5.058,-0.55],
      [-1.872,5.933,-0.55],
      [-1.057,4.328,-0.55],
      [1.086,5.318,-0.55],
      [3.154,1.242,-0.55],
      [-2.937,-1.675,-0.55],
      [-1.057,4.328,7.37],
      [-1.872,5.933,5.789],
      [1.086,5.318,7.456],
      [-3.76,5.058,5.714],
      [-2.945,3.453,7.295],
      [-5.071,2.468,7.21],
      [-2.937,-1.675,11.298],
      [-0.738,-5.942,7.134],
      [5.318,-3.027,7.314],
      [3.154,1.242,11.467],
    ],
    faces: [
      [8,0,1],
      [3,9,2],
      [3,4,5],
      [6,7,8],
      [9,8,1],
      [3,5,6],
      [6,9,3],
      [9,6,8],
      [5,11,6],
      [10,6,11],
      [6,10,7],
      [12,7,10],
      [4,13,5],
      [11,5,13],
      [13,4,3],
      [3,14,13],
      [2,15,3],
      [14,3,15],
      [15,2,9],
      [9,16,15],
      [17,9,1],
      [9,17,16],
      [8,19,18],
      [18,0,8],
      [17,1,0],
      [0,18,17],
      [7,12,8],
      [19,8,12],
      [17,18,19],
      [19,16,17],
      [15,16,14],
      [11,13,14],
      [19,12,10],
      [14,16,10],
      [10,11,14],
      [19,10,16],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.738,-5.93],[5.317,-3.015]],
    margin: 0.44,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,4.09,0.517],[5.17,6.95,0.517]],
    depth: 0.41,
    arch: 0.35,
    crown: 7.59,
    sill: true,
    ledge: 4.61,
  },
];

await canalBuilding(survey, facades, {
  slug: "elandsstraat-102106-amsterdam",
  name: "Elandsstraat 102–106 (Amsterdam)",
  description: "Elandsstraat 102–106 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 3 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_10-31-52_00024/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002819?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
