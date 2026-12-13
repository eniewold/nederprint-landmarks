// Haarlemmerdijk 96 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176580",
  origin: [120932.06,488468.96],
  groundHeight: 45.316,
  groundSamplePoints: [[-5.362,-5.782],[-6.404,-4.843],[-4.321,-6.721],[-6.065,-6.562]],
  groundNapM: 2.326,
  parts: [
  {
    vertices: [
      [-6.542,-2.897,-0.55],
      [2.399,6.685,-0.55],
      [6.071,3.301,-0.55],
      [5.429,2.631,-0.55],
      [5.878,2.193,-0.55],
      [-2.376,-6.655,-0.55],
      [-5.989,-2.306,-0.55],
      [4.401,4.841,-0.55],
      [-2.046,-6.302,-0.55],
      [2.399,6.685,13.754],
      [-5.989,-2.306,13.832],
      [4.401,4.841,15.663],
      [5.878,2.193,13.714],
      [5.429,2.631,14.138],
      [6.071,3.301,14.127],
      [-5.989,-2.306,14.199],
      [-5.319,-2.786,14.405],
      [-6.542,-2.897,12.617],
      [-2.376,-6.655,12.797],
      [-2.046,-6.302,13.739],
      [-3.497,-3.571,15.712],
    ],
    faces: [
      [6,1,7],
      [7,2,3],
      [3,4,8],
      [8,5,0],
      [3,6,7],
      [6,3,8],
      [6,8,0],
      [9,1,6],
      [6,10,9],
      [1,9,7],
      [11,7,9],
      [3,13,12],
      [12,4,3],
      [2,14,3],
      [13,3,14],
      [7,11,14],
      [14,2,7],
      [15,16,10],
      [17,6,0],
      [10,17,15],
      [6,17,10],
      [17,0,5],
      [5,18,17],
      [8,19,18],
      [18,5,8],
      [4,12,8],
      [19,8,12],
      [9,10,16],
      [20,11,9],
      [9,16,20],
      [19,20,16],
      [16,15,17],
      [16,18,19],
      [18,16,17],
      [11,20,13],
      [13,14,11],
      [19,12,20],
      [13,20,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-6.541,-2.901],[-2.375,-6.658]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.73,0.603],[4.81,6.94,0.58],[7.84,9.97,0.58],[10.87,13.0,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 13.64,
    sill: true,
    ledge: 4.25,
    top: {"center":2.8,"width":4.53,"peak":16.49,"eave":13.49,"form":"hals","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "haarlemmerdijk-96-amsterdam",
  name: "Haarlemmerdijk 96 (Amsterdam)",
  description: "Haarlemmerdijk 96 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_06-23-16_00179/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003780?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
