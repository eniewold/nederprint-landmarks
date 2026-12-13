// Zeedijk 127–129 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177940",
  origin: [121844.31,487386.83],
  groundHeight: 44.911,
  groundSamplePoints: [[-4.751,1.559],[-4.771,3.372],[-4.731,-0.253],[-5.801,1.547]],
  groundNapM: 1.921,
  parts: [
  {
    vertices: [
      [-3.39,5.289,-0.55],
      [3.991,1.534,-0.55],
      [2.523,-1.228,-0.55],
      [4.308,-2.153,-0.55],
      [2.786,-4.927,-0.55],
      [-3.361,-2.051,-0.55],
      [-3.361,1.449,-0.55],
      [-3.441,5.199,-0.55],
      [3.991,1.534,12.363],
      [-3.39,5.289,12.471],
      [-3.441,5.199,12.469],
      [-3.361,1.449,12.366],
      [-3.361,-2.051,12.271],
      [4.308,-2.153,12.263],
      [2.523,-1.228,12.289],
      [2.786,-4.927,12.188],
    ],
    faces: [
      [6,1,2],
      [2,3,4],
      [2,5,6],
      [6,7,0],
      [5,2,4],
      [1,6,0],
      [0,9,8],
      [8,1,0],
      [10,0,7],
      [0,10,9],
      [11,7,6],
      [7,11,10],
      [12,6,5],
      [6,12,11],
      [2,14,13],
      [13,3,2],
      [3,13,15],
      [15,4,3],
      [15,5,4],
      [5,15,12],
      [1,8,14],
      [14,2,1],
      [15,13,14],
      [11,12,14],
      [9,10,11],
      [14,8,11],
      [15,14,12],
      [9,11,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.441,5.199],[-3.361,-2.051]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.81,3.16,0.705],[4.02,5.86,0.65],[6.8,8.64,0.65],[9.58,11.42,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 12.26,
    sill: false,
    ledge: 3.4,
  },
  {
    line: [[2.524,-1.228],[3.991,1.534]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.89,0.72],[4.08,5.92,0.65],[6.93,8.78,0.65],[9.79,11.63,0.65]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "zeedijk-127129-amsterdam",
  name: "Zeedijk 127–129 (Amsterdam)",
  description: "Zeedijk 127–129 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_03-29-47_02872/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005558?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
