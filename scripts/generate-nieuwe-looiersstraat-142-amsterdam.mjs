// Nieuwe Looiersstraat 142 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180062",
  origin: [121500.68,485942.02],
  groundHeight: 43.532,
  groundSamplePoints: [[0.829,4.102],[2.182,3.82],[-0.525,4.385],[1.043,5.13]],
  groundNapM: 0.542,
  parts: [
  {
    vertices: [
      [2.173,-3.305,-0.55],
      [-3.254,-2.24,-0.55],
      [-2.155,3.36,-0.55],
      [3.259,2.229,-0.55],
      [2.636,-0.948,-0.55],
      [-2.585,1.165,-0.55],
      [2.636,-0.948,10.076],
      [2.636,-0.948,11.221],
      [-0.538,0.336,10.675],
      [-2.585,1.165,10.322],
      [-2.585,1.165,11.061],
      [-3.254,-2.24,7.708],
      [-2.155,3.36,8.106],
      [3.259,2.229,8.013],
      [2.173,-3.305,7.755],
    ],
    faces: [
      [1,4,0],
      [4,1,5],
      [5,2,3],
      [4,5,3],
      [6,7,8],
      [10,8,9],
      [11,5,1],
      [9,11,10],
      [5,11,9],
      [12,2,5],
      [5,9,12],
      [2,12,13],
      [13,3,2],
      [3,13,4],
      [6,4,13],
      [7,6,13],
      [11,1,0],
      [0,14,11],
      [4,6,14],
      [14,0,4],
      [9,8,12],
      [13,12,8],
      [7,13,8],
      [10,11,8],
      [14,6,8],
      [14,8,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.26,2.216],[-2.154,3.346]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,4.56,0.596],[5.64,7.89,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 8.53,
    sill: true,
    ledge: 5.08,
  },
  {
    line: [[-3.253,-2.254],[2.174,-3.319]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,4.38,0.596],[5.46,7.54,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "nieuwe-looiersstraat-142-amsterdam",
  name: "Nieuwe Looiersstraat 142 (Amsterdam)",
  description: "Nieuwe Looiersstraat 142 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_05-25-22_00920/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003914?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
