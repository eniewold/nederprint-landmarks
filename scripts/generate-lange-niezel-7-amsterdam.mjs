// Lange Niezel 7 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178534",
  origin: [121716.44,487586.85],
  groundHeight: 44.435,
  groundSamplePoints: [[-2.723,-4.766],[-3.754,-4.147],[-1.692,-5.385],[-3.263,-5.666]],
  groundNapM: 1.445,
  parts: [
  {
    vertices: [
      [-0.051,-4.777,-0.55],
      [-4.09,-2.367,-0.55],
      [-0.078,4.789,-0.55],
      [4.116,2.44,-0.55],
      [0.035,-4.843,-0.55],
      [1.994,3.629,-0.55],
      [-1.897,-3.676,-0.55],
      [4.116,2.44,9.93],
      [1.994,3.629,13.718],
      [-4.09,-2.367,9.841],
      [-1.897,-3.676,13.667],
      [-0.051,-4.777,10.323],
      [0.035,-4.843,10.158],
      [-0.078,4.789,10.157],
    ],
    faces: [
      [0,3,4],
      [5,6,1],
      [1,2,5],
      [6,3,0],
      [3,6,5],
      [5,8,7],
      [7,3,5],
      [9,1,6],
      [6,10,9],
      [12,0,4],
      [0,12,11],
      [3,7,4],
      [12,4,7],
      [9,2,1],
      [2,9,13],
      [11,6,0],
      [6,11,10],
      [2,13,5],
      [8,5,13],
      [7,8,10],
      [11,12,7],
      [7,10,11],
      [8,13,9],
      [9,10,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.091,-2.371],[0.034,-4.846]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.97,0.522],[5.05,7.21,0.522],[8.11,10.26,0.522]],
    depth: 0.41,
    arch: 0,
    crown: 10.9,
    sill: true,
    ledge: 4.49,
    top: {"center":2.41,"width":3.73,"peak":15.56,"eave":10.75,"form":"hals","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "lange-niezel-7-amsterdam",
  name: "Lange Niezel 7 (Amsterdam)",
  description: "Lange Niezel 7 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-30_05-16-46_01802/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004171?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
