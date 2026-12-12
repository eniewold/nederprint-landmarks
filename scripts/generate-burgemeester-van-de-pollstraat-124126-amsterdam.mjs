// Burgemeester Van de Pollstraat 124–126 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012105140",
  origin: [117324.1,487751.7],
  groundHeight: 43.539,
  groundSamplePoints: [[5.576,4.933],[4.112,5.319],[7.041,4.547],[5.844,5.948]],
  groundNapM: 0.549,
  parts: [
  {
    vertices: [
      [5.672,-6.574,-0.55],
      [-8.172,-2.911,-0.55],
      [-5.685,6.516,-0.55],
      [0.175,4.972,-0.55],
      [0.287,5.396,-0.55],
      [2.416,4.835,-0.55],
      [2.304,4.409,-0.55],
      [8.162,2.866,-0.55],
      [6.946,-1.743,-0.55],
      [-6.899,1.912,-0.55],
      [2.304,4.409,9.136],
      [2.416,4.835,8.897],
      [8.162,2.866,9.132],
      [0.287,5.396,8.898],
      [0.175,4.972,9.137],
      [-5.685,6.516,9.141],
      [6.946,-1.743,11.719],
      [-8.172,-2.911,9.029],
      [5.672,-6.574,9.018],
      [-6.899,1.912,11.726],
    ],
    faces: [
      [6,0,1],
      [9,2,3],
      [3,4,5],
      [6,7,8],
      [3,1,9],
      [6,3,5],
      [0,6,8],
      [1,3,6],
      [5,11,6],
      [10,6,11],
      [6,10,12],
      [12,7,6],
      [4,13,11],
      [11,5,4],
      [13,4,3],
      [3,14,13],
      [2,15,14],
      [14,3,2],
      [7,12,8],
      [16,8,12],
      [18,1,0],
      [1,18,17],
      [15,2,9],
      [9,19,15],
      [17,9,1],
      [9,17,19],
      [8,16,18],
      [18,0,8],
      [17,18,16],
      [16,19,17],
      [14,15,19],
      [11,13,14],
      [16,12,10],
      [14,19,10],
      [10,11,14],
      [16,10,19],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[8.123,2.867],[-5.646,6.495]],
    margin: 0.24,
    bays: 5,
    entrance: 2,
    storeys: [[0.53,2.92,0.72],[4.11,5.92,0.65],[6.93,8.75,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 9.39,
    sill: false,
    ledge: 3.44,
    step: 0.83,
  },
];

await canalBuilding(survey, facades, {
  slug: "burgemeester-van-de-pollstraat-124126-amsterdam",
  name: "Burgemeester Van de Pollstraat 124–126",
  description: "De gevel aan de waterzijde is circa 14,24 m breed met een uitstekende daklijst. Het model heeft 5 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-18_12-13-00_00919/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
