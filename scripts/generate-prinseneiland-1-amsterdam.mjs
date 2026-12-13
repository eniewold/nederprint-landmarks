// Prinseneiland 1 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176893",
  origin: [120990.11,488759.91],
  groundHeight: 44.385,
  groundSamplePoints: [[-0.355,-4.274],[1.676,-4.43],[-2.386,-4.119],[-0.435,-5.321]],
  groundNapM: 1.395,
  parts: [
  {
    vertices: [
      [-3.832,3.215,-0.55],
      [4.289,2.672,-0.55],
      [3.83,-2.985,-0.55],
      [3.696,-2.977,-0.55],
      [3.818,-3.132,-0.55],
      [3.81,-3.238,-0.55],
      [-4.314,-2.615,-0.55],
      [-4.061,0.45,-0.55],
      [3.882,2.699,-0.55],
      [3.882,2.699,13.268],
      [-3.832,3.215,14.055],
      [4.289,2.672,12.768],
      [-4.314,-2.615,12.526],
      [3.81,-3.238,12.543],
      [3.83,-2.985,12.668],
      [-4.061,0.45,16.09],
      [3.696,-2.977,12.834],
      [3.818,-3.132,12.666],
      [1.556,-0.271,15.766],
    ],
    faces: [
      [3,5,6],
      [8,7,0],
      [3,1,2],
      [5,3,4],
      [3,7,8],
      [1,3,8],
      [7,3,6],
      [0,10,9],
      [9,8,0],
      [8,9,11],
      [11,1,8],
      [12,6,5],
      [5,13,12],
      [1,11,14],
      [14,2,1],
      [10,0,7],
      [7,15,10],
      [12,7,6],
      [7,12,15],
      [14,3,2],
      [3,14,16],
      [3,16,17],
      [17,4,3],
      [4,17,13],
      [13,5,4],
      [9,18,11],
      [14,11,16],
      [16,11,18],
      [9,10,18],
      [15,18,10],
      [18,15,12],
      [16,13,17],
      [16,18,12],
      [13,16,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.313,-2.617],[3.81,-3.24]],
    margin: 0.44,
    bays: 3,
    entrance: 0,
    storeys: [[0.53,3.09,0.612],[4.28,6.34,0.612],[7.35,9.4,0.612],[10.41,12.46,0.612]],
    depth: 0.41,
    arch: 0,
    crown: 13.1,
    sill: false,
    ledge: 3.61,
  },
  {
    line: [[3.81,-3.24],[4.289,2.669]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.14,0.628],[4.33,6.43,0.628],[7.44,9.54,0.628],[10.55,12.65,0.628]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "prinseneiland-1-amsterdam",
  name: "Prinseneiland 1 (Amsterdam)",
  description: "Prinseneiland 1 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 3 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-17_11-17-15_00176/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004579?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
