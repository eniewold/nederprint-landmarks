// Willemsstraat 57 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172097",
  origin: [120787.33,488263.85],
  groundHeight: 43.139,
  groundSamplePoints: [[-1.18,4.897],[0.036,5.186],[-2.397,4.608],[-1.423,5.919]],
  groundNapM: 0.149,
  parts: [
  {
    vertices: [
      [3.305,-2.982,-0.55],
      [-1.553,-4.164,-0.55],
      [-3.301,3.018,-0.55],
      [1.564,4.173,-0.55],
      [3.017,-1.798,-0.55],
      [-1.794,-3.171,-0.55],
      [-0.819,3.607,-0.55],
      [1.564,4.173,8.532],
      [-0.819,3.607,12.687],
      [3.017,-1.798,8.484],
      [-1.794,-3.171,9.14],
      [-1.794,-3.171,8.133],
      [-1.553,-4.164,8.687],
      [-3.301,3.018,8.292],
      [3.305,-2.982,8.771],
      [3.017,-1.798,9.311],
      [2.557,-1.93,9.295],
      [0.69,-2.462,12.585],
      [0.69,-2.462,9.229],
      [-1.221,-3.007,9.161],
    ],
    faces: [
      [5,0,1],
      [5,2,6],
      [6,3,4],
      [0,5,4],
      [5,6,4],
      [6,8,7],
      [7,3,6],
      [3,7,9],
      [9,4,3],
      [11,5,1],
      [11,12,10],
      [12,11,1],
      [11,2,5],
      [2,11,13],
      [12,1,0],
      [0,14,12],
      [2,13,6],
      [8,6,13],
      [9,16,15],
      [17,18,16],
      [9,15,14],
      [0,4,9],
      [9,14,0],
      [10,19,11],
      [18,17,19],
      [7,8,16],
      [16,9,7],
      [17,16,8],
      [13,17,8],
      [19,13,11],
      [17,13,19],
      [14,15,16],
      [10,12,19],
      [18,19,12],
      [14,16,18],
      [14,18,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.564,4.161],[-3.301,3.006]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.25,2.63,0.544],[3.82,5.63,0.544],[6.7,8.52,0.544]],
    depth: 0.41,
    arch: 0,
    crown: 9.38,
    sill: false,
    ledge: 3.43,
    top: {"center":2.5,"width":3.92,"peak":13.56,"eave":9.23,"form":"hals","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "willemsstraat-57-amsterdam",
  name: "Willemsstraat 57 (Amsterdam)",
  description: "Willemsstraat 57 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_03-46-32_00246/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004915?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
