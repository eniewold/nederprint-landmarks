// Admiralengracht 297 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012145045",
  origin: [118788.82,487363.0],
  groundHeight: 43.489,
  groundSamplePoints: [[6.647,1.169],[6.343,2.892],[6.952,-0.554],[7.681,1.352]],
  groundNapM: 0.499,
  parts: [
  {
    vertices: [
      [5.928,-2.519,-0.55],
      [-4.706,-4.394,-0.55],
      [-5.921,2.5,-0.55],
      [4.71,4.372,-0.55],
      [1.449,3.798,-0.55],
      [2.724,-3.084,-0.55],
      [-1.241,-3.783,-0.55],
      [-1.613,3.259,-0.55],
      [4.71,4.372,12.999],
      [1.449,3.798,17.186],
      [-1.613,3.259,12.199],
      [-5.921,2.5,12.154],
      [-1.613,3.259,13.347],
      [-1.514,-2.007,12.195],
      [-1.514,-2.007,12.308],
      [5.928,-2.519,13.106],
      [-4.706,-4.394,12.16],
      [2.724,-3.084,17.22],
      [-1.241,-3.783,12.196],
      [-1.241,-3.783,12.249],
    ],
    faces: [
      [5,3,0],
      [6,1,2],
      [5,7,4],
      [3,5,4],
      [7,6,2],
      [6,7,5],
      [4,9,8],
      [8,3,4],
      [2,11,7],
      [10,7,11],
      [14,10,13],
      [10,14,12],
      [3,8,0],
      [15,0,8],
      [11,2,1],
      [1,16,11],
      [15,5,0],
      [5,15,17],
      [10,12,9],
      [4,7,10],
      [10,9,4],
      [16,1,6],
      [6,18,16],
      [19,13,18],
      [13,19,14],
      [18,6,5],
      [18,17,19],
      [17,18,5],
      [8,9,15],
      [17,15,9],
      [11,16,13],
      [13,10,11],
      [18,13,16],
      [12,17,9],
      [17,12,14],
      [17,14,19],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.927,-2.512],[4.709,4.38]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.23,0.72],[4.42,6.61,0.65],[7.62,9.81,0.65],[10.82,13.01,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 13.65,
    sill: false,
    ledge: 3.75,
    top: {"center":3.5,"width":5.92,"peak":17.33,"eave":13.5,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "admiralengracht-297-amsterdam",
  name: "Admiralengracht 297",
  description: "De gevel aan de waterzijde is circa 7,0 m breed met tuitgevel. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_09_26_09_12_44_00388/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
