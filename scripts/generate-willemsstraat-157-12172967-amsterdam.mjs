// Willemsstraat 157 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172967",
  origin: [120603.25,488198.57],
  groundHeight: 43.441,
  groundSamplePoints: [[-0.938,3.941],[0.423,4.263],[-2.298,3.618],[-1.18,4.962]],
  groundNapM: 0.451,
  parts: [
  {
    vertices: [
      [3.34,-1.971,-0.55],
      [-2.099,-3.262,-0.55],
      [-3.345,1.993,-0.55],
      [2.095,3.283,-0.55],
      [2.696,0.744,-0.55],
      [0.237,-2.708,-0.55],
      [-2.741,-0.555,-0.55],
      [3.34,-1.971,7.409],
      [3.34,-1.971,7.139],
      [2.696,0.744,11.607],
      [-2.741,-0.555,11.654],
      [-2.099,-3.262,7.471],
      [0.237,-2.708,6.684],
      [0.237,-2.708,7.444],
      [0.512,-1.035,6.791],
      [0.512,-1.035,9.789],
      [2.581,-0.314,10.102],
      [2.581,-0.314,7.104],
      [-3.345,1.993,8.079],
      [2.095,3.283,8.046],
    ],
    faces: [
      [2,3,4],
      [4,0,5],
      [5,1,6],
      [6,2,4],
      [4,5,6],
      [4,9,8],
      [8,0,4],
      [7,8,9],
      [11,6,1],
      [6,11,10],
      [12,1,5],
      [12,13,11],
      [1,12,11],
      [14,15,13],
      [13,12,14],
      [7,17,8],
      [17,7,16],
      [15,14,17],
      [17,16,15],
      [12,5,0],
      [0,8,12],
      [18,2,6],
      [6,10,18],
      [3,19,4],
      [9,4,19],
      [2,18,19],
      [19,3,2],
      [17,14,8],
      [12,8,14],
      [15,11,13],
      [16,7,9],
      [11,15,10],
      [15,16,9],
      [9,10,15],
      [10,9,19],
      [19,18,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.094,3.272],[-3.346,1.982]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,4.67,0.601],[5.75,8.11,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 8.75,
    sill: true,
    ledge: 5.19,
  },
];

await canalBuilding(survey, facades, {
  slug: "willemsstraat-157-12172967-amsterdam",
  name: "Willemsstraat 157 (Amsterdam)",
  description: "Willemsstraat 157 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004915?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
