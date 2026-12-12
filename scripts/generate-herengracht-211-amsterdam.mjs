// Herengracht 211 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177523",
  origin: [120978.11,487408.91],
  groundHeight: 44.462,
  groundSamplePoints: [[-6.23,0.961],[-6.098,2.409],[-6.363,-0.488],[-7.276,1.056]],
  groundNapM: 1.472,
  parts: [
  {
    vertices: [
      [-5.151,-2.052,-0.55],
      [-4.61,3.648,-0.55],
      [-4.621,3.743,-0.55],
      [5.323,2.059,-0.55],
      [4.33,-3.792,-0.55],
      [-4.885,0.754,-0.55],
      [4.818,-0.912,-0.55],
      [-4.61,3.648,12.137],
      [-4.885,0.754,16.248],
      [-4.621,3.743,12.005],
      [5.323,2.059,12.116],
      [4.818,-0.912,16.387],
      [-5.151,-2.052,12.113],
      [4.33,-3.792,12.087],
    ],
    faces: [
      [1,2,3],
      [6,4,0],
      [3,5,1],
      [5,3,6],
      [5,6,0],
      [7,1,5],
      [5,8,7],
      [9,2,1],
      [1,7,9],
      [2,9,3],
      [10,3,9],
      [3,10,6],
      [11,6,10],
      [13,0,4],
      [0,13,12],
      [6,11,13],
      [13,4,6],
      [12,5,0],
      [5,12,8],
      [10,9,7],
      [8,11,7],
      [10,7,11],
      [8,12,13],
      [13,11,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.621,3.735],[-5.151,-2.06]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.81,3.77,0.72],[4.85,6.81,0.58],[7.71,9.67,0.58],[10.57,12.53,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 12.89,
    sill: true,
    ledge: 4.01,
    top: {"center":2.91,"width":4.74,"peak":16.07,"eave":12.74,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "herengracht-211-amsterdam",
  name: "Herengracht 211",
  description: "De gevel aan de waterzijde is circa 5,82 m breed met tuitgevel. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_03-46-32_00735/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
