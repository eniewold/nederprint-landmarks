// Willemsstraat 4–10 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012249435",
  origin: [120855.66,488300.37],
  groundHeight: 43.154,
  groundSamplePoints: [[1.769,-4.546],[5.705,-3.588],[-2.166,-5.503],[2.017,-5.566]],
  groundNapM: 0.164,
  parts: [
  {
    vertices: [
      [-5.434,2.089,-0.55],
      [5.987,4.868,-0.55],
      [7.698,1.77,-0.55],
      [9.442,-1.227,-0.55],
      [9.321,-1.308,-0.55],
      [-6.421,-5.139,-0.55],
      [-8.378,2.977,-0.55],
      [-5.804,3.605,-0.55],
      [5.987,4.868,13.595],
      [-5.434,2.089,13.579],
      [7.698,1.77,13.632],
      [9.442,-1.227,13.669],
      [-5.804,3.605,13.563],
      [-8.378,2.977,13.559],
      [-6.421,-5.139,13.647],
      [9.321,-1.308,13.669],
    ],
    faces: [
      [0,1,2],
      [2,3,4],
      [0,6,7],
      [5,2,4],
      [6,0,5],
      [2,5,0],
      [0,9,1],
      [8,1,9],
      [1,8,2],
      [10,2,8],
      [2,10,3],
      [11,3,10],
      [7,12,0],
      [9,0,12],
      [6,13,7],
      [12,7,13],
      [13,6,5],
      [5,14,13],
      [14,5,4],
      [4,15,14],
      [15,4,3],
      [3,11,15],
      [12,13,9],
      [10,8,9],
      [15,11,10],
      [14,9,13],
      [15,10,14],
      [9,14,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-6.421,-5.149],[9.321,-1.319]],
    margin: 0.44,
    bays: 5,
    entrance: 2,
    storeys: [[0.53,3.22,0.693],[4.41,6.59,0.65],[7.6,9.78,0.65],[10.79,12.97,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 13.61,
    sill: false,
    ledge: 3.74,
  },
  {
    line: [[5.987,4.858],[-5.434,2.078]],
    margin: 0.44,
    bays: 4,
    entrance: -1,
    storeys: [[0.53,3.2,0.654],[4.39,6.56,0.65],[7.57,9.73,0.65],[10.74,12.91,0.65]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "willemsstraat-410-amsterdam",
  name: "Willemsstraat 4–10 (Amsterdam)",
  description: "Willemsstraat 4–10 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 5 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_03-46-32_00261/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004915?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
