// Keizersgracht 454 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174760",
  origin: [120732.69,486697.58],
  groundHeight: 43.972,
  groundSamplePoints: [[8.776,4.806],[9.54,3.432],[8.013,6.18],[9.694,5.316]],
  groundNapM: 0.982,
  parts: [
  {
    vertices: [
      [6.069,6.884,-0.55],
      [9.123,1.387,-0.55],
      [-5.976,-6.93,-0.55],
      [-9.117,-1.34,-0.55],
      [-8.488,-2.46,-0.55],
      [-7.626,-3.993,-0.55],
      [7.493,4.321,-0.55],
      [-5.976,-6.93,11.868],
      [9.123,1.387,11.884],
      [-8.392,-2.408,14.224],
      [-8.392,-2.408,7.08],
      [-7.314,-3.821,7.789],
      [-7.314,-3.821,16.901],
      [6.069,6.884,12.435],
      [-9.117,-1.34,12.267],
      [7.493,4.321,16.899],
      [-7.626,-3.993,16.901],
      [-7.626,-3.993,7.132],
      [-8.488,-2.46,6.88],
      [-8.488,-2.46,14.223],
    ],
    faces: [
      [0,4,3],
      [4,0,6],
      [6,1,2],
      [4,6,5],
      [6,2,5],
      [7,2,1],
      [1,8,7],
      [9,10,11],
      [11,12,9],
      [3,14,0],
      [13,0,14],
      [6,15,8],
      [8,1,6],
      [17,5,2],
      [17,7,16],
      [7,17,2],
      [17,16,11],
      [12,11,16],
      [0,13,6],
      [15,6,13],
      [18,3,4],
      [18,19,14],
      [3,18,14],
      [19,18,10],
      [10,9,19],
      [18,4,5],
      [5,17,18],
      [7,12,16],
      [15,7,8],
      [7,15,12],
      [13,14,9],
      [12,15,13],
      [19,9,14],
      [9,12,13],
      [10,17,11],
      [17,10,18],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[9.123,1.402],[6.069,6.899]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.58,0.72],[4.66,6.68,0.58],[7.58,9.6,0.58],[10.5,12.52,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 13.16,
    sill: true,
    ledge: 4.1,
    top: {"center":3.14,"width":5.21,"peak":16.77,"eave":13.01,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "keizersgracht-454-amsterdam",
  name: "Keizersgracht 454",
  description: "De gevel aan de waterzijde is circa 6,29 m breed met tuitgevel. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_04-42-37_00823/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
