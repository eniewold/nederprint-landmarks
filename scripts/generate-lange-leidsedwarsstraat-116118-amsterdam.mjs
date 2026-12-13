// Lange Leidsedwarsstraat 116–118 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172380",
  origin: [120765.62,486329.63],
  groundHeight: 44.304,
  groundSamplePoints: [[7.685,6.554],[6.265,8.103],[9.106,5.005],[8.459,7.264]],
  groundNapM: 1.314,
  parts: [
  {
    vertices: [
      [3.85,8.733,-0.55],
      [9.532,2.538,-0.55],
      [-1.433,-7.09,-0.55],
      [-3.27,-5.128,-0.55],
      [-6.39,-7.905,-0.55],
      [-9.932,-3.496,-0.55],
      [-5.641,0.312,-0.55],
      [-3.614,-5.432,-0.55],
      [3.85,8.733,12.753],
      [-5.641,0.312,3.575],
      [-5.641,0.312,12.601],
      [-5.153,-0.981,3.584],
      [-5.153,-0.981,12.597],
      [-6.475,-3.46,12.568],
      [-6.475,-3.46,3.569],
      [-3.614,-5.432,3.612],
      [-3.614,-5.432,12.585],
      [-6.39,-7.905,3.577],
      [-3.27,-5.128,12.591],
      [-1.433,-7.09,12.597],
      [9.532,2.538,12.773],
      [-9.932,-3.496,3.521],
    ],
    faces: [
      [6,0,1],
      [1,2,3],
      [7,4,5],
      [3,6,1],
      [6,7,5],
      [7,6,3],
      [9,10,8],
      [0,6,9],
      [9,8,0],
      [10,9,11],
      [11,12,10],
      [13,14,15],
      [15,16,13],
      [17,4,7],
      [7,15,17],
      [18,3,2],
      [2,19,18],
      [19,2,1],
      [1,20,19],
      [0,8,1],
      [20,1,8],
      [21,5,4],
      [4,17,21],
      [15,7,3],
      [15,18,16],
      [18,15,3],
      [5,21,6],
      [9,6,21],
      [13,11,14],
      [11,13,12],
      [8,10,12],
      [19,20,18],
      [13,16,18],
      [8,12,20],
      [18,20,12],
      [13,18,12],
      [17,15,14],
      [11,9,14],
      [21,17,14],
      [21,14,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[9.531,2.544],[3.849,8.74]],
    margin: 0.44,
    bays: 3,
    entrance: 0,
    storeys: [[0.53,3.0,0.625],[4.19,6.14,0.625],[7.15,9.11,0.625],[10.12,12.07,0.625]],
    depth: 0.41,
    arch: 0,
    crown: 12.71,
    sill: false,
    ledge: 3.52,
  },
];

await canalBuilding(survey, facades, {
  slug: "lange-leidsedwarsstraat-116118-amsterdam",
  name: "Lange Leidsedwarsstraat 116–118 (Amsterdam)",
  description: "Lange Leidsedwarsstraat 116–118 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 3 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241211_0954_Track13_Sphere_00028/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004170?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
