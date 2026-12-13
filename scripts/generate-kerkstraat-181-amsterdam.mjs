// Kerkstraat 181 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176081",
  origin: [121113.24,486280.38],
  groundHeight: 44.6,
  groundSamplePoints: [[-1.874,-7.824],[-0.662,-8.101],[-3.086,-7.548],[-2.107,-8.848]],
  groundNapM: 1.61,
  parts: [
  {
    vertices: [
      [0.85,-7.048,-0.55],
      [-3.996,-5.942,-0.55],
      [-1.169,6.339,-0.55],
      [1.249,5.788,-0.55],
      [1.586,7.249,-0.55],
      [4.017,6.695,-0.55],
      [-2.342,1.244,-0.55],
      [2.514,0.173,-0.55],
      [1.602,-3.787,-0.55],
      [-3.215,-2.55,-0.55],
      [-3.215,-2.55,19.31],
      [-3.996,-5.942,14.838],
      [1.586,7.249,14.785],
      [1.249,5.788,14.809],
      [4.017,6.695,14.753],
      [-1.169,6.339,14.841],
      [1.602,-3.787,19.186],
      [2.514,0.173,14.859],
      [2.514,0.173,16.471],
      [-2.342,1.244,16.709],
      [-2.342,1.244,14.924],
      [0.85,-7.048,14.887],
    ],
    faces: [
      [6,2,3],
      [3,4,5],
      [1,8,0],
      [8,1,9],
      [7,6,3],
      [3,5,7],
      [8,9,7],
      [6,7,9],
      [11,9,1],
      [9,11,10],
      [12,4,3],
      [3,13,12],
      [4,12,14],
      [14,5,4],
      [2,15,13],
      [13,3,2],
      [17,18,16],
      [8,7,17],
      [17,16,8],
      [20,6,9],
      [20,10,19],
      [10,20,9],
      [20,19,18],
      [18,17,20],
      [11,1,0],
      [0,21,11],
      [8,16,21],
      [21,0,8],
      [5,14,7],
      [17,7,14],
      [15,2,6],
      [6,20,15],
      [10,16,18],
      [18,19,10],
      [21,16,10],
      [10,11,21],
      [14,12,13],
      [20,17,13],
      [13,15,20],
      [14,13,17],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.997,-5.955],[0.85,-7.061]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,2.93,0.541],[4.12,6.04,0.541],[7.05,8.97,0.541],[9.98,11.9,0.541],[12.91,14.83,0.541]],
    depth: 0.41,
    arch: 0,
    crown: 15.47,
    sill: false,
    ledge: 3.45,
  },
];

await canalBuilding(survey, facades, {
  slug: "kerkstraat-181-amsterdam",
  name: "Kerkstraat 181 (Amsterdam)",
  description: "Kerkstraat 181 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_06-21-55_00347/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003990?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
