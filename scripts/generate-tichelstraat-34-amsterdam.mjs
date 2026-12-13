// Tichelstraat 34 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173075",
  origin: [120520.17,487976.43],
  groundHeight: 43.452,
  groundSamplePoints: [[9.546,2.836],[9.182,3.826],[9.911,1.846],[10.531,3.199]],
  groundNapM: 0.462,
  parts: [
  {
    vertices: [
      [-3.338,-1.162,-0.55],
      [-0.712,-0.331,-0.55],
      [-1.231,1.673,-0.55],
      [7.549,4.351,-0.55],
      [9.008,0.389,-0.55],
      [-2.721,-3.186,-0.55],
      [-0.174,-2.41,-0.55],
      [8.231,2.501,-0.55],
      [-0.712,-0.331,12.697],
      [-0.712,-0.331,3.747],
      [-0.174,-2.41,3.998],
      [-0.174,-2.41,9.112],
      [7.549,4.351,9.671],
      [-1.231,1.673,9.584],
      [-3.338,-1.162,3.839],
      [-2.721,-3.186,4.084],
      [9.008,0.389,8.876],
      [8.231,2.501,12.634],
    ],
    faces: [
      [6,7,4],
      [0,6,5],
      [6,0,1],
      [1,2,3],
      [1,7,6],
      [7,1,3],
      [11,9,10],
      [9,11,8],
      [2,13,3],
      [12,3,13],
      [9,2,1],
      [9,8,13],
      [2,9,13],
      [14,0,5],
      [5,15,14],
      [7,17,16],
      [16,4,7],
      [0,14,9],
      [9,1,0],
      [10,5,6],
      [5,10,15],
      [10,6,4],
      [10,16,11],
      [16,10,4],
      [3,12,7],
      [17,7,12],
      [9,14,10],
      [15,10,14],
      [11,16,17],
      [17,8,11],
      [13,8,12],
      [17,12,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[9.009,0.389],[7.55,4.349]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.23,0.72],[4.42,6.56,0.65],[7.57,9.7,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 10.34,
    sill: false,
    ledge: 3.75,
    top: {"center":2.11,"width":3.14,"peak":12.73,"eave":10.19,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "tichelstraat-34-amsterdam",
  name: "Tichelstraat 34 (Amsterdam)",
  description: "Tichelstraat 34 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_07-31-54_00220/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005116?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/","https://api.pdok.nl/kadaster/bgt/ogc/v1/collections/pand"],
});
